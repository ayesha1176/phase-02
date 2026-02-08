from datetime import datetime, timedelta
from typing import Optional
from jose import JWTError, jwt
from fastapi import Depends, HTTPException, status
from fastapi.security import HTTPBearer, HTTPAuthorizationCredentials
from pydantic import BaseModel
import os
from ..config import settings


# Security scheme for API docs
security = HTTPBearer()


class TokenData(BaseModel):
    """Data contained in JWT token."""
    user_id: str
    exp: Optional[int] = None


def create_access_token(data: dict, expires_delta: Optional[timedelta] = None):
    """
    Create a new access token with the given data and expiration.

    Args:
        data: Dictionary containing the claims to include in the token
        expires_delta: Timedelta for token expiration (defaults to settings value)

    Returns:
        Encoded JWT token string
    """
    to_encode = data.copy()
    if expires_delta:
        expire = datetime.utcnow() + expires_delta
    else:
        expire = datetime.utcnow() + timedelta(minutes=settings.JWT_ACCESS_TOKEN_EXPIRE_MINUTES)

    to_encode.update({"exp": expire})
    encoded_jwt = jwt.encode(to_encode, settings.JWT_SECRET, algorithm=settings.JWT_ALGORITHM)
    return encoded_jwt


def verify_token(token: str) -> TokenData:
    """
    Verify a JWT token and return the decoded token data.

    Args:
        token: JWT token string

    Returns:
        TokenData object with user_id and expiration

    Raises:
        HTTPException with 401 status if token is invalid
    """
    credentials_exception = HTTPException(
        status_code=status.HTTP_401_UNAUTHORIZED,
        detail="Could not validate credentials",
        headers={"WWW-Authenticate": "Bearer"},
    )

    try:
        payload = jwt.decode(token, settings.JWT_SECRET, algorithms=[settings.JWT_ALGORITHM])
        user_id: str = payload.get("user_id")
        exp: int = payload.get("exp")

        if user_id is None:
            raise credentials_exception
        if exp and datetime.utcnow().timestamp() > exp:
            raise credentials_exception

        token_data = TokenData(user_id=user_id, exp=exp)
    except JWTError:
        raise credentials_exception

    return token_data


def get_current_user_id(credentials: HTTPAuthorizationCredentials = Depends(security)) -> str:
    """
    FastAPI dependency to get the current user ID from the JWT token.

    This function extracts the user_id from the JWT token in the Authorization header.
    It verifies the token and returns the user_id if valid.

    Returns:
        str: The user_id from the JWT token

    Raises:
        HTTPException: 401 if token is invalid or missing
    """
    token_data = verify_token(credentials.credentials)
    return token_data.user_id


def decode_token_for_user_id(token: str) -> str:
    """
    Decode a token and return the user_id without FastAPI dependency injection.

    Args:
        token: JWT token string

    Returns:
        str: The user_id from the token

    Raises:
        HTTPException: 401 if token is invalid
    """
    token_data = verify_token(token)
    return token_data.user_id