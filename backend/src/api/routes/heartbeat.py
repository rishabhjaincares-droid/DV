from fastapi import APIRouter, Depends, status
from sqlalchemy.ext.asyncio import AsyncSession
from src.db.database import get_db
from src.models.models import HeartbeatEvent, UserProfile
from src.api.deps import get_current_user

router = APIRouter()

@router.post("/", status_code=status.HTTP_201_CREATED)
async def log_heartbeat(
    db: AsyncSession = Depends(get_db),
    current_user: UserProfile = Depends(get_current_user)
):
    """
    Log a heartbeat event for the current user. 
    Used by the Dead Man's Switch to ensure the app is still active.
    """
    heartbeat = HeartbeatEvent(user_id=current_user.id)
    db.add(heartbeat)
    await db.commit()
    return {"status": "ok"}
