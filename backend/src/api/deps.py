from fastapi import Depends, HTTPException, status, Header
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy.future import select
from src.db.database import get_db
from src.models.models import UserProfile
from typing import Optional

async def get_current_user(x_user_id: Optional[str] = Header(None), db: AsyncSession = Depends(get_db)) -> UserProfile:
    # Dummy implementation for testing. Auto-create a user if none exists.
    if x_user_id:
        result = await db.execute(select(UserProfile).filter(UserProfile.id == x_user_id))
        user = result.scalars().first()
        if not user:
            raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="User not found")
        return user
        
    result = await db.execute(select(UserProfile).limit(1))
    user = result.scalars().first()
    if not user:
        user = UserProfile(account_id="dummy_test_account")
        db.add(user)
        await db.commit()
        await db.refresh(user)
    return user
