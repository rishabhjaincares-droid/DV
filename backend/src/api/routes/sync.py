from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy.future import select
from src.db.database import get_db
from src.schemas.schemas import SyncJobCreate, SyncJobUpdate, SyncJobResponse
from src.models.models import SyncJob, UserProfile
from src.api.deps import get_current_user
import datetime

router = APIRouter()

@router.post("/", response_model=SyncJobResponse, status_code=status.HTTP_201_CREATED)
async def create_sync_job(
    job_in: SyncJobCreate,
    db: AsyncSession = Depends(get_db),
    current_user: UserProfile = Depends(get_current_user)
):
    """
    Log a new batch synchronization job.
    """
    job = SyncJob(
        **job_in.model_dump(),
        user_id=current_user.id
    )
    db.add(job)
    await db.commit()
    await db.refresh(job)
    return job

@router.put("/{job_id}", response_model=SyncJobResponse)
async def update_sync_job(
    job_id: str,
    job_in: SyncJobUpdate,
    db: AsyncSession = Depends(get_db),
    current_user: UserProfile = Depends(get_current_user)
):
    """
    Update the status of an existing sync job (e.g. uploaded_items, failed_items).
    """
    result = await db.execute(select(SyncJob).filter(SyncJob.id == job_id, SyncJob.user_id == current_user.id))
    job = result.scalars().first()
    
    if not job:
        raise HTTPException(status_code=404, detail="Sync job not found")
        
    update_data = job_in.model_dump(exclude_unset=True)
    for key, value in update_data.items():
        setattr(job, key, value)
        
    # If all items are accounted for, mark as completed if not explicitly provided
    if job.uploaded_items + job.failed_items >= job.total_items and not job.completed_at:
        job.completed_at = datetime.datetime.utcnow()

    await db.commit()
    await db.refresh(job)
    return job

@router.get("/", response_model=list[SyncJobResponse])
async def list_sync_jobs(
    db: AsyncSession = Depends(get_db),
    current_user: UserProfile = Depends(get_current_user)
):
    """
    List all sync jobs for the current user.
    """
    result = await db.execute(
        select(SyncJob)
        .filter(SyncJob.user_id == current_user.id)
        .order_by(SyncJob.started_at.desc())
    )
    return result.scalars().all()
