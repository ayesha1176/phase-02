from typing import Optional
from pydantic_settings import BaseSettings
from pydantic import field_validator
import os


class Settings(BaseSettings):
    """
    Application settings loaded from environment variables.
    """
    DATABASE_URL: str
    JWT_SECRET: str
    JWT_ALGORITHM: str = "HS256"
    JWT_ACCESS_TOKEN_EXPIRE_MINUTES: int = 30
    ENVIRONMENT: str = "development"
    DEBUG: bool = True

    @field_validator('DATABASE_URL')
    def validate_database_url(cls, v):
        if not v:
            raise ValueError('DATABASE_URL must be provided')

        # Ensure the URL has the proper format for asyncpg
        if v.startswith('postgresql://') and 'postgresql+asyncpg://' not in v:
            # Convert to asyncpg format if needed
            v = v.replace('postgresql://', 'postgresql+asyncpg://')

        # Remove sslmode parameter since we configure SSL via connect_args
        if '?sslmode=' in v:
            # Remove sslmode parameter from query string
            import re
            v = re.sub(r'[?&]sslmode=[^&]*', '', v)
            # If we removed the first parameter (after ?), replace & with ?
            if '?' not in v and '&':
                # Find the original position of ? and reconstruct
                protocol_end = v.find('://') + 3
                path_start = v.find('/', protocol_end)
                if path_start == -1:
                    path_start = len(v)
                base_url = v[:path_start]
                params = v[path_start:]
                if '&=' in params:
                    params = params.replace('&', '?', 1)  # Replace first & with ?
                    v = base_url + params

        # Clean up any malformed URLs
        v = v.replace('?&', '?')  # Fix ?& to ?

        if not v.startswith('postgresql+asyncpg://'):
            raise ValueError('DATABASE_URL must start with postgresql+asyncpg:// for async connections')

        return v

    @field_validator('JWT_SECRET')
    def validate_jwt_secret(cls, v):
        if not v or len(v) < 16:
            raise ValueError('JWT_SECRET must be provided and at least 16 characters long')
        return v

    model_config = {
        "env_file": ".env",
        "env_file_encoding": 'utf-8'
    }


def get_settings():
    """
    Get application settings, validating required environment variables exist.
    Raises an exception if required variables are missing.
    """
    try:
        settings = Settings()
        return settings
    except Exception as e:
        print(f"Configuration error: {str(e)}")
        print("Please check your environment variables and .env file.")
        raise


# Global settings instance
settings = get_settings()