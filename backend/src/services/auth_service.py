from sqlmodel import Session, select
from ..models.user import User, UserCreate
from ..utils.jwt_utils import get_password_hash, verify_password
from typing import Optional
import uuid

class AuthService:
    def create_user(self, session: Session, user_create: UserCreate) -> User:
        """Create a new user with hashed password."""
        # Hash the password
        hashed_password = get_password_hash(user_create.password)

        # Create user object
        user = User(
            id=str(uuid.uuid4()),
            email=user_create.email,
            name=user_create.name,
            hashed_password=hashed_password
        )

        # Add to database
        session.add(user)
        session.commit()
        session.refresh(user)

        return user

    def authenticate_user(self, session: Session, email: str, password: str) -> Optional[User]:
        """Authenticate a user by email and password."""
        statement = select(User).where(User.email == email)
        user = session.exec(statement).first()

        if not user or not verify_password(password, user.hashed_password):
            return None

        return user

    def get_user_by_email(self, session: Session, email: str) -> Optional[User]:
        """Get a user by email."""
        statement = select(User).where(User.email == email)
        user = session.exec(statement).first()
        return user

    def get_user_by_id(self, session: Session, user_id: str) -> Optional[User]:
        """Get a user by ID."""
        statement = select(User).where(User.id == user_id)
        user = session.exec(statement).first()
        return user