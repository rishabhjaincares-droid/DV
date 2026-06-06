import logging
from apscheduler.schedulers.asyncio import AsyncIOScheduler
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy.future import select
from datetime import datetime, timedelta
import json

from src.db.database import AsyncSessionLocal
from src.models.models import HeartbeatEvent, UserProfile, IncidentSession, IncidentState, TriggerSource
from src.services.twilio_client import dispatch_sos_alert

logger = logging.getLogger(__name__)

# How long without a heartbeat before we assume the Dead Man's Switch is triggered
HEARTBEAT_TIMEOUT_MINUTES = 60

async def check_dead_mans_switch():
    """
    Scans the database for users who have not sent a heartbeat in the expected time frame.
    If a missing heartbeat is detected and they don't already have an active SOS incident,
    an SOS is automatically triggered and Twilio dispatch is fired.
    """
    logger.info("Running Dead Man's Switch check...")
    
    cutoff_time = datetime.utcnow() - timedelta(minutes=HEARTBEAT_TIMEOUT_MINUTES)
    
    async with AsyncSessionLocal() as db:
        # Get all users who have a heartbeat older than the cutoff, 
        # or we could just get all users and check their latest heartbeat.
        # For simplicity, let's get users who have a heartbeat, but their LATEST is older than cutoff.
        
        result = await db.execute(select(UserProfile))
        users = result.scalars().all()
        
        for user in users:
            # Get their latest heartbeat
            hb_result = await db.execute(
                select(HeartbeatEvent)
                .filter(HeartbeatEvent.user_id == user.id)
                .order_by(HeartbeatEvent.timestamp.desc())
                .limit(1)
            )
            latest_hb = hb_result.scalars().first()
            
            if latest_hb and latest_hb.timestamp < cutoff_time:
                logger.warning(f"User {user.id} has not sent a heartbeat since {latest_hb.timestamp}. Triggering SOS!")
                
                # Check if an active incident already exists
                incident_result = await db.execute(
                    select(IncidentSession)
                    .filter(IncidentSession.user_id == user.id)
                    .filter(IncidentSession.current_state == IncidentState.ACTIVE_SOS)
                )
                active_incident = incident_result.scalars().first()
                
                if not active_incident:
                    # Create new incident
                    new_incident = IncidentSession(
                        user_id=user.id,
                        current_state=IncidentState.ACTIVE_SOS,
                        trigger_source=TriggerSource.heartbeat_failure,
                        threat_level=10
                    )
                    db.add(new_incident)
                    await db.commit()
                    await db.refresh(new_incident)
                    
                    logger.info(f"Created ACTIVE_SOS incident {new_incident.id} for user {user.id}")
                    
                    # Dispatch SOS via Twilio to all emergency contacts
                    if user.emergency_contacts:
                        try:
                            contacts = json.loads(user.emergency_contacts)
                            if isinstance(contacts, list):
                                for contact in contacts:
                                    message = f"URGENT: Dead Man's Switch triggered for {user.account_id}. Last known heartbeat at {latest_hb.timestamp}."
                                    dispatch_sos_alert(contact, message)
                        except json.JSONDecodeError:
                            logger.error(f"Failed to parse emergency_contacts for user {user.id}")

def start_scheduler():
    scheduler = AsyncIOScheduler()
    scheduler.add_job(check_dead_mans_switch, 'interval', minutes=5)
    scheduler.start()
    logger.info("Started Dead Man's Switch scheduler.")
    return scheduler
