from pydantic import AnyUrl
from pydantic_settings import BaseSettings


class Settings(BaseSettings):
    DATABASE_URL: str
    JWT_SECRET_KEY: str
    ACCESS_TOKEN_EXPIRE_MINUTES: int = 60
    FRONTEND_CORS_ORIGINS: str = 'http://localhost:3000'

    model_config = {
        "env_file": ".env",
        "case_sensitive": True,
    }


settings = Settings()
