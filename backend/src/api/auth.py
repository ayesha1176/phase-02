from fastapi import APIRouter, Depends, HTTPException, status
from sqlmodel import Session
from typing import Dict, Any
from ..database import get_session
from ..models.user import UserCreate, User
from ..services.auth_service import AuthService
from ..utils.jwt_utils import create_access_token
from datetime import timedelta
import uuid

router = APIRouter()

@router.post("/register", status_code=status.HTTP_201_CREATED)
def register(user_create: UserCreate, session: Session = Depends(get_session)):
    """Register a new user account."""
    auth_service = AuthService()

    # Check if user already exists
    existing_user = auth_service.get_user_by_email(session, user_create.email)
    if existing_user:
        raise HTTPException(
            status_code=status.HTTP_409_CONFLICT,
            detail="Email already registered"
        )

    # Create new user
    user = auth_service.create_user(session, user_create)

    return {
        "success": True,
        "message": "User registered successfully",
        "user_id": user.id
    }


@router.post("/login")
def login(email: str, password: str, session: Session = Depends(get_session)):
    """Authenticate user and return JWT token."""
    auth_service = AuthService()

    # Authenticate user
    user = auth_service.authenticate_user(session, email, password)
    if not user:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid credentials"
        )

    # Create access token
    access_token_expires = timedelta(hours=1)  # 1 hour expiry
    access_token = create_access_token(
        data={"sub": user.id, "email": user.email},
        expires_delta=access_token_expires
    )

    return {
        "access_token": access_token,
        "token_type": "bearer",
        "expires_in": 3600  # 1 hour in seconds
    }


@router.post("/logout")
def logout():
    """Logout user (invalidate session)."""
    # In a stateless JWT system, the client typically just removes the token
    # This endpoint could be used for server-side token invalidation if needed
    return {"message": "Logged out successfully"}