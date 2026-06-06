from fastapi import APIRouter, Depends, HTTPException, status, BackgroundTasks
from pydantic import BaseModel
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy.future import select
from sqlalchemy import delete
from src.db.database import get_db, AsyncSessionLocal
from src.models.models import EvidenceRecord, UserProfile, IncidentSession, IncidentState, TriggerSource
from src.api.deps import get_current_user
from src.core.security import verify_password
from src.api.routes.incidents import trigger_sos_dispatch
import logging

logger = logging.getLogger(__name__)

router = APIRouter()

class BurnRequest(BaseModel):
    pin: str

@router.post("/")
async def execute_burn_protocol(
    request: BurnRequest,
    background_tasks: BackgroundTasks,
    db: AsyncSession = Depends(get_db),
    current_user: UserProfile = Depends(get_current_user)
):
    """
    Executes the Burn Protocol.
    Verifies the provided PIN against the distress PIN.
    If match: Wipes all evidence locally and triggers Level 10 SOS.
    """
    # Verify Distress PIN
    is_valid = False
    if current_user.distress_pin_hash:
        try:
            is_valid = verify_password(request.pin, current_user.distress_pin_hash)
        except Exception:
            # Fallback for old unhashed prototype records
            is_valid = (request.pin == current_user.distress_pin_hash)

    if not is_valid:
        # We don't want to reveal if it was the safe PIN or just wrong.
        # But if it is the distress PIN, it triggers.
        raise HTTPException(status_code=400, detail="Invalid PIN for Burn Protocol")
        
    logger.critical(f"BURN PROTOCOL INITIATED FOR USER {current_user.id}")
    
    # 1. Wipe all local evidence for this user
    await db.execute(delete(EvidenceRecord).where(EvidenceRecord.user_id == current_user.id))
    
    # 2. Trigger Level 10 SOS
    incident = IncidentSession(
        user_id=current_user.id,
        current_state=IncidentState.ACTIVE_SOS,
        trigger_source=TriggerSource.manual,
        threat_level=10
    )
    db.add(incident)
    await db.commit()
    await db.refresh(incident)
    
    background_tasks.add_task(
        trigger_sos_dispatch, 
        current_user.id, 
        current_user.account_id, 
        current_user.emergency_contacts, 
        incident.id
    )
    
    return {"status": "Burn Protocol Executed. Evidence wiped. SOS dispatched."}
