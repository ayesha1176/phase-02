from datetime import datetime, timedelta
from jose import JWTError, jwt
import os
from typing import Optional

SECRET_KEY = os.getenv("BETTER_AUTH_SECRET", "your-super-secret-jwt-key-here")
ALGORITHM = "HS256"

def is_token_expired(token: str) -> bool:
    """Check if a JWT token is expired."""
    try:
        payload = jwt.decode(token, SECRET_KEY, algorithms=[ALGORITHM])
        exp_timestamp = payload.get("exp")

        if exp_timestamp is None:
            return True

        # Convert to datetime and compare with current time
        expiration_time = datetime.utcfromtimestamp(exp_timestamp)
        current_time = datetime.utcnow()

        return current_time >= expiration_time
    except JWTError:
        return True

def refresh_access_token(data: dict, expires_delta: Optional[timedelta] = None):
    """Refresh an access token with a new expiration time."""
    from .jwt_utils import create_access_token
    return create_access_token(data, expires_delta)