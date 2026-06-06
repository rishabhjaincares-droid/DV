from pydantic import BaseModel, ConfigDict
from typing import Optional, List
from datetime import datetime
import uuid
from src.models.models import (
    EvidenceType, EvidenceStatus, IncidentState, TriggerSource, 
    DispatchChannel, DispatchStatus
)

class UserProfileBase(BaseModel):
    account_id: str
    is_hidden_mode_enabled: bool = False
    pins_configured_after_login: bool = False

class UserProfileCreate(UserProfileBase):
    safe_pin_hash: Optional[str] = None
    distress_pin_hash: Optional[str] = None
    emergency_contacts: Optional[str] = None

class UserProfileResponse(UserProfileBase):
    id: str
    created_at: datetime
    updated_at: datetime
    
    model_config = ConfigDict(from_attributes=True)

class UserPINSetup(BaseModel):
    safe_pin: str
    distress_pin: str

class EvidenceRecordBase(BaseModel):
    evidence_type: EvidenceType
    file_uri: str
    local_checksum: Optional[str] = None

class EvidenceRecordCreate(EvidenceRecordBase):
    pass

class EvidenceRecordResponse(EvidenceRecordBase):
    id: str
    user_id: str
    cloud_object_key: Optional[str] = None
    ai_summary: Optional[str] = None
    status: EvidenceStatus
    created_at: datetime
    uploaded_at: Optional[datetime] = None

    model_config = ConfigDict(from_attributes=True)

class IncidentSessionBase(BaseModel):
    trigger_source: TriggerSource
    threat_level: int = 0

class IncidentSessionCreate(IncidentSessionBase):
    pass

class IncidentSessionResponse(IncidentSessionBase):
    id: str
    user_id: str
    current_state: IncidentState
    started_at: datetime
    ended_at: Optional[datetime] = None

    model_config = ConfigDict(from_attributes=True)

class HeartbeatEventCreate(BaseModel):
    device_id: str
    battery_level: int
    network_status: str
    app_version: str

class HeartbeatEventResponse(HeartbeatEventCreate):
    id: str
    user_id: str
    timestamp: datetime

    model_config = ConfigDict(from_attributes=True)

class SyncJobBase(BaseModel):
    batch_id: str
    total_items: int = 0

class SyncJobCreate(SyncJobBase):
    pass

class SyncJobUpdate(BaseModel):
    uploaded_items: Optional[int] = None
    failed_items: Optional[int] = None
    completed_at: Optional[datetime] = None

class SyncJobResponse(SyncJobBase):
    id: str
    user_id: str
    uploaded_items: int
    failed_items: int
    started_at: datetime
    completed_at: Optional[datetime] = None

    model_config = ConfigDict(from_attributes=True)
