from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.ext.asyncio import AsyncSession
from src.db.database import get_db
from src.models.models import UserProfile
from src.schemas.schemas import UserProfileCreate, UserProfileResponse, UserPINSetup
from src.core.security import get_password_hash
from src.api.deps import get_current_user
import uuid
import datetime

router = APIRouter()

@router.post("/", response_model=UserProfileResponse)
async def create_user(user_in: UserProfileCreate, db: AsyncSession = Depends(get_db)):
    from sqlalchemy.future import select
    result = await db.execute(select(UserProfile).filter(UserProfile.account_id == user_in.account_id))
    if result.scalars().first():
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="Account ID already registered")
        
    db_user = UserProfile(
        account_id=user_in.account_id,
        is_hidden_mode_enabled=user_in.is_hidden_mode_enabled,
        pins_configured_after_login=user_in.pins_configured_after_login,
        safe_pin_hash=get_password_hash(user_in.safe_pin_hash),
        distress_pin_hash=get_password_hash(user_in.distress_pin_hash),
        emergency_contacts=user_in.emergency_contacts
    )
    db.add(db_user)
    await db.commit()
    await db.refresh(db_user)
    return db_user

@router.get("/me", response_model=UserProfileResponse)
async def read_users_me(current_user: UserProfile = Depends(get_current_user)):
    return current_user

@router.put("/me/pins", response_model=UserProfileResponse)
async def setup_user_pins(
    pin_setup: UserPINSetup, 
    db: AsyncSession = Depends(get_db),
    current_user: UserProfile = Depends(get_current_user)
):
    current_user.safe_pin_hash = get_password_hash(pin_setup.safe_pin)
    current_user.distress_pin_hash = get_password_hash(pin_setup.distress_pin)
    current_user.pins_configured_after_login = True
    current_user.pins_configured_at = datetime.datetime.utcnow()
    
    db.add(current_user)
    await db.commit()
    await db.refresh(current_user)
    return current_user
