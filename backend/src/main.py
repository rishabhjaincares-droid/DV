from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from src.core.config import settings
from src.api.routes import heartbeats, incidents, evidence, users, sync, burn
from contextlib import asynccontextmanager
from src.db.database import engine
from src.models.models import Base

from src.services.scheduler import start_scheduler

@asynccontextmanager
async def lifespan(app: FastAPI):
    # Initialize Database
    async with engine.begin() as conn:
        await conn.run_sync(Base.metadata.create_all)
        
    # Start Background Scheduler
    scheduler = start_scheduler()
    
    yield
    
    # Shutdown Background Scheduler
    scheduler.shutdown()

app = FastAPI(
    title=settings.PROJECT_NAME,
    openapi_url=f"{settings.API_V1_STR}/openapi.json",
    lifespan=lifespan
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(users.router, prefix=settings.API_V1_STR + "/users", tags=["users"])
app.include_router(heartbeats.router, prefix=settings.API_V1_STR + "/heartbeats", tags=["heartbeats"])
app.include_router(incidents.router, prefix=settings.API_V1_STR + "/incidents", tags=["incidents"])
app.include_router(evidence.router, prefix=settings.API_V1_STR + "/evidence", tags=["evidence"])
app.include_router(sync.router, prefix=settings.API_V1_STR + "/sync", tags=["sync"])
app.include_router(burn.router, prefix=settings.API_V1_STR + "/burn", tags=["burn"])

@app.get("/")
async def root():
    return {"message": "Welcome to the DV Vault API"}
