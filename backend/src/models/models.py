from sqlalchemy import Column, String, Boolean, DateTime, Integer, Enum as SQLEnum, ForeignKey
from sqlalchemy.dialects.postgresql import UUID, JSONB
from sqlalchemy.orm import relationship
import uuid
import datetime
import enum
from src.db.database import Base

class EvidenceType(enum.Enum):
    audio = "audio"
    photo = "photo"
    note = "note"

class EvidenceStatus(enum.Enum):
    pending = "pending"
    uploaded = "uploaded"
    failed = "failed"
    deleted = "deleted"

class IncidentState(enum.Enum):
    DORMANT = "DORMANT"
    GATHERING_EVIDENCE = "GATHERING_EVIDENCE"
    VERIFYING = "VERIFYING"
    ACTIVE_SOS = "ACTIVE_SOS"

class TriggerSource(enum.Enum):
    pin = "pin"
    distress_pin = "distress_pin"
    hardware_button = "hardware_button"
    heartbeat_failure = "heartbeat_failure"
    manual = "manual"

class DispatchChannel(enum.Enum):
    sms = "sms"
    email = "email"
    push = "push"

class DispatchStatus(enum.Enum):
    queued = "queued"
    sent = "sent"
    failed = "failed"

class UserProfile(Base):
    __tablename__ = "dv_user_profiles"

    id = Column(String(36), primary_key=True, default=lambda: str(uuid.uuid4()))
    account_id = Column(String(36), unique=True, nullable=False)
    safe_pin_hash = Column(String)
    distress_pin_hash = Column(String)
    emergency_contacts = Column(String) # Will store JSON string for SQLite compatibility
    is_hidden_mode_enabled = Column(Boolean, default=False)
    pins_configured_after_login = Column(Boolean, default=False)
    pins_configured_at = Column(DateTime)
    created_at = Column(DateTime, default=datetime.datetime.utcnow)
    updated_at = Column(DateTime, default=datetime.datetime.utcnow, onupdate=datetime.datetime.utcnow)

    evidence_records = relationship("EvidenceRecord", back_populates="user")
    incidents = relationship("IncidentSession", back_populates="user")
    sync_jobs = relationship("SyncJob", back_populates="user")
    heartbeats = relationship("HeartbeatEvent", back_populates="user")

class EvidenceRecord(Base):
    __tablename__ = "dv_evidence_records"

    id = Column(String(36), primary_key=True, default=lambda: str(uuid.uuid4()))
    user_id = Column(String(36), ForeignKey("dv_user_profiles.id"))
    evidence_type = Column(SQLEnum(EvidenceType))
    file_uri = Column(String)
    local_checksum = Column(String)
    cloud_object_key = Column(String)
    ai_summary = Column(String)
    status = Column(SQLEnum(EvidenceStatus), default=EvidenceStatus.pending)
    created_at = Column(DateTime, default=datetime.datetime.utcnow)
    uploaded_at = Column(DateTime)

    user = relationship("UserProfile", back_populates="evidence_records")

class IncidentSession(Base):
    __tablename__ = "dv_incident_sessions"

    id = Column(String(36), primary_key=True, default=lambda: str(uuid.uuid4()))
    user_id = Column(String(36), ForeignKey("dv_user_profiles.id"))
    current_state = Column(SQLEnum(IncidentState), default=IncidentState.DORMANT)
    trigger_source = Column(SQLEnum(TriggerSource))
    threat_level = Column(Integer, default=0)
    started_at = Column(DateTime, default=datetime.datetime.utcnow)
    ended_at = Column(DateTime)

    user = relationship("UserProfile", back_populates="incidents")
    alerts = relationship("AlertDispatch", back_populates="incident")

class AlertDispatch(Base):
    __tablename__ = "dv_alert_dispatches"

    id = Column(String(36), primary_key=True, default=lambda: str(uuid.uuid4()))
    incident_id = Column(String(36), ForeignKey("dv_incident_sessions.id"))
    contact_id = Column(String(36))
    channel = Column(SQLEnum(DispatchChannel))
    status = Column(SQLEnum(DispatchStatus), default=DispatchStatus.queued)
    sent_at = Column(DateTime)
    response_code = Column(String)

    incident = relationship("IncidentSession", back_populates="alerts")

class SyncJob(Base):
    __tablename__ = "dv_sync_jobs"

    id = Column(String(36), primary_key=True, default=lambda: str(uuid.uuid4()))
    user_id = Column(String(36), ForeignKey("dv_user_profiles.id"))
    batch_id = Column(String(36))
    total_items = Column(Integer, default=0)
    uploaded_items = Column(Integer, default=0)
    failed_items = Column(Integer, default=0)
    started_at = Column(DateTime, default=datetime.datetime.utcnow)
    completed_at = Column(DateTime)

    user = relationship("UserProfile", back_populates="sync_jobs")

class HeartbeatEvent(Base):
    __tablename__ = "dv_heartbeat_events"

    id = Column(String(36), primary_key=True, default=lambda: str(uuid.uuid4()))
    user_id = Column(String(36), ForeignKey("dv_user_profiles.id"))
    device_id = Column(String)
    timestamp = Column(DateTime, default=datetime.datetime.utcnow)
    battery_level = Column(Integer)
    network_status = Column(String)
    app_version = Column(String)

    user = relationship("UserProfile", back_populates="heartbeats")
