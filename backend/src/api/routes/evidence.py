from fastapi import APIRouter, Depends, HTTPException, status, BackgroundTasks
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy.future import select
from typing import List
from src.db.database import get_db, AsyncSessionLocal
from src.schemas.schemas import EvidenceRecordCreate, EvidenceRecordResponse
from src.models.models import EvidenceRecord, UserProfile, EvidenceType
from src.api.deps import get_current_user
from src.services.gemini_client import generate_evidence_summary
import logging
import asyncio

logger = logging.getLogger(__name__)

router = APIRouter()

async def process_audio_evidence(evidence_id: str, file_uri: str):
    """Background task to summarize audio using Gemini."""
    logger.info(f"Starting Gemini processing for evidence {evidence_id}")
    summary = await generate_evidence_summary(file_uri)
    logger.info(f"Gemini Summary for {evidence_id}: {summary}")
    
    # Save this summary back to the database
    async with AsyncSessionLocal() as session:
        result = await session.execute(select(EvidenceRecord).filter(EvidenceRecord.id == evidence_id))
        evidence = result.scalars().first()
        if evidence:
            evidence.ai_summary = summary
            await session.commit()

@router.post("/", response_model=EvidenceRecordResponse, status_code=status.HTTP_201_CREATED)
async def log_evidence(
    evidence_in: EvidenceRecordCreate,
    background_tasks: BackgroundTasks,
    db: AsyncSession = Depends(get_db),
    current_user: UserProfile = Depends(get_current_user)
):
    """
    Log a new evidence record. The actual file upload will happen directly to 
    cloud storage (e.g., Firebase) via the mobile app, but this endpoint registers
    the metadata in our database.
    """
    evidence = EvidenceRecord(
        **evidence_in.model_dump(),
        user_id=current_user.id
    )
    db.add(evidence)
    await db.commit()
    await db.refresh(evidence)
    
    if evidence.evidence_type == EvidenceType.audio:
        background_tasks.add_task(process_audio_evidence, evidence.id, evidence.file_uri)
        
    return evidence

@router.post("/{evidence_id}/upload_url")
async def get_upload_url(
    evidence_id: str,
    db: AsyncSession = Depends(get_db),
    current_user: UserProfile = Depends(get_current_user)
):
    """
    Generate a signed URL for secure cloud upload.
    In a real implementation, this would call the cloud provider's SDK.
    """
    # Mocking a signed URL return
    return {"upload_url": f"https://mock-storage-bucket.com/upload/{evidence_id}?signature=dummy"}

@router.get("/", response_model=List[EvidenceRecordResponse])
async def list_evidence(
    db: AsyncSession = Depends(get_db),
    current_user: UserProfile = Depends(get_current_user)
):
    """
    List all evidence records for the current user.
    """
    result = await db.execute(
        select(EvidenceRecord)
        .filter(EvidenceRecord.user_id == current_user.id)
        .order_by(EvidenceRecord.created_at.desc())
    )
    return result.scalars().all()
