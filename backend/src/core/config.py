from pydantic_settings import BaseSettings

class Settings(BaseSettings):
    PROJECT_NAME: str = "DV Vault API"
    API_V1_STR: str = "/api/v1"
    
    # We will use SQLite for local development by default
    DATABASE_URL: str = "sqlite+aiosqlite:///./dv_vault.db"
    
    # Twilio Integration (Fallback to None if missing)
    TWILIO_ACCOUNT_SID: str | None = None
    TWILIO_AUTH_TOKEN: str | None = None
    TWILIO_FROM_NUMBER: str | None = None
    
    # Gemini Integration
    GEMINI_API_KEY: str | None = None

    class Config:
        case_sensitive = True
        env_file = ".env"

settings = Settings()
