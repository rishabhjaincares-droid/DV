from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.ext.asyncio import AsyncSession
from typing import List
from src.db.database import get_db
from src.schemas.schemas import HeartbeatEventCreate, HeartbeatEventResponse
from src.models.models import HeartbeatEvent, UserProfile
from src.api.deps import get_current_user

router = APIRouter()

@router.post("/", response_model=HeartbeatEventResponse, status_code=status.HTTP_201_CREATED)
async def create_heartbeat(
    heartbeat_in: HeartbeatEventCreate,
    db: AsyncSession = Depends(get_db),
    current_user: UserProfile = Depends(get_current_user)
):
    """
    Receive a heartbeat from the mobile app to ensure the device is still active.
    Missing heartbeats could trigger an emergency escalation.
    """
    heartbeat = HeartbeatEvent(
        **heartbeat_in.model_dump(),
        user_id=current_user.id
    )
    db.add(heartbeat)
    await db.commit()
    await db.refresh(heartbeat)
    return heartbeat
