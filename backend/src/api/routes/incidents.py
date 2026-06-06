from fastapi import APIRouter, Depends, HTTPException, status, BackgroundTasks
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy.future import select
from typing import List
from src.db.database import get_db, AsyncSessionLocal
from src.schemas.schemas import IncidentSessionCreate, IncidentSessionResponse
from src.models.models import (
    IncidentSession, UserProfile, IncidentState, 
    AlertDispatch, DispatchChannel, DispatchStatus
)
from src.api.deps import get_current_user
from src.services.twilio_client import dispatch_sos_alert
import datetime
import json
import logging

logger = logging.getLogger(__name__)

router = APIRouter()

async def trigger_sos_dispatch(user_id: str, account_id: str, emergency_contacts: str, incident_id: str):
    """Background task to dispatch SOS via Twilio and record to DB."""
    contacts = []
    if emergency_contacts:
        try:
            contacts = json.loads(emergency_contacts)
        except json.JSONDecodeError:
            logger.error(f"Failed to parse emergency_contacts for user {user_id}")
            
    if not contacts or not isinstance(contacts, list) or len(contacts) == 0:
        contacts = ["+918800318905"] # User's actual number for testing
        
    async with AsyncSessionLocal() as session:
        for contact in contacts:
            message = f"URGENT SOS: Distress signal triggered for {account_id}. Please check the emergency dashboard."
            try:
                dispatch_sos_alert(contact, message)
                status_val = DispatchStatus.sent
            except Exception as e:
                logger.error(f"Failed to dispatch to {contact}: {e}")
                status_val = DispatchStatus.failed
                
            alert = AlertDispatch(
                incident_id=incident_id,
                contact_id=contact,
                channel=DispatchChannel.sms,
                status=status_val,
                sent_at=datetime.datetime.utcnow()
            )
            session.add(alert)
        await session.commit()

@router.post("/", response_model=IncidentSessionResponse, status_code=status.HTTP_201_CREATED)
async def create_incident(
    incident_in: IncidentSessionCreate,
    background_tasks: BackgroundTasks,
    db: AsyncSession = Depends(get_db),
    current_user: UserProfile = Depends(get_current_user)
):
    """
    Start a new incident session (e.g., when GATHERING_EVIDENCE or ACTIVE_SOS starts).
    """
    new_state = IncidentState.GATHERING_EVIDENCE if incident_in.trigger_source.value == 'pin' else IncidentState.ACTIVE_SOS
    
    # Create the incident
    incident = IncidentSession(
        **incident_in.model_dump(),
        user_id=current_user.id,
        current_state=new_state
    )
    db.add(incident)
    await db.commit()
    await db.refresh(incident)
    
    if new_state == IncidentState.ACTIVE_SOS:
        background_tasks.add_task(
            trigger_sos_dispatch, 
            current_user.id, 
            current_user.account_id, 
            current_user.emergency_contacts, 
            incident.id
        )
        
    return incident

@router.put("/{incident_id}/state", response_model=IncidentSessionResponse)
async def update_incident_state(
    incident_id: str,
    new_state: IncidentState,
    background_tasks: BackgroundTasks,
    db: AsyncSession = Depends(get_db),
    current_user: UserProfile = Depends(get_current_user)
):
    """
    Update the state of an incident (e.g., from VERIFYING to ACTIVE_SOS).
    """
    result = await db.execute(select(IncidentSession).filter(IncidentSession.id == incident_id, IncidentSession.user_id == current_user.id))
    incident = result.scalars().first()
    
    if not incident:
        raise HTTPException(status_code=404, detail="Incident not found")
        
    old_state = incident.current_state
    incident.current_state = new_state
    
    if new_state == IncidentState.ACTIVE_SOS and old_state != IncidentState.ACTIVE_SOS:
        # Trigger silent SOS actions here (e.g. Twilio SMS, recording flag)
        incident.threat_level = max(incident.threat_level, 5) # Elevate threat level
        background_tasks.add_task(
            trigger_sos_dispatch, 
            current_user.id, 
            current_user.account_id, 
            current_user.emergency_contacts, 
            incident.id
        )
    
    # If ending an incident
    if new_state == IncidentState.DORMANT and old_state != IncidentState.DORMANT:
        incident.ended_at = datetime.datetime.utcnow()

    await db.commit()
    await db.refresh(incident)
    return incident

@router.post("/{incident_id}/burn", response_model=IncidentSessionResponse)
async def trigger_burn_protocol(
    incident_id: str,
    background_tasks: BackgroundTasks,
    db: AsyncSession = Depends(get_db),
    current_user: UserProfile = Depends(get_current_user)
):
    """
    Burn Protocol endpoint. Forces threat level to 10 and triggers SOS dispatch.
    """
    result = await db.execute(select(IncidentSession).filter(IncidentSession.id == incident_id, IncidentSession.user_id == current_user.id))
    incident = result.scalars().first()
    
    if not incident:
        raise HTTPException(status_code=404, detail="Incident not found")
        
    old_state = incident.current_state
    incident.current_state = IncidentState.ACTIVE_SOS
    incident.threat_level = 10
    
    if old_state != IncidentState.ACTIVE_SOS:
        background_tasks.add_task(
            trigger_sos_dispatch, 
            current_user.id, 
            current_user.account_id, 
            current_user.emergency_contacts, 
            incident.id
        )

    await db.commit()
    await db.refresh(incident)
    return incident
