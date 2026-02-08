from abc import ABC, abstractmethod
from typing import Optional, List
from sqlmodel import select, Session, func
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy.exc import IntegrityError
from fastapi import HTTPException, status
from uuid import UUID


class BaseService(ABC):
    """
    Abstract base service class that provides common functionality for all services.

    This class implements common database operations and user_id validation
    to ensure proper data isolation between users.
    """

    def __init__(self, model_class):
        """
        Initialize the base service with a model class.

        Args:
            model_class: The SQLModel class this service manages
        """
        self.model_class = model_class

    async def create(self, db_session: AsyncSession, obj_data: dict, user_id: str):
        """
        Create a new instance of the model with user_id validation.

        Args:
            db_session: Database session
            obj_data: Dictionary of data to create the object
            user_id: ID of the authenticated user

        Returns:
            Created object instance
        """
        # Ensure user_id is properly associated
        obj_data['user_id'] = user_id

        # Create instance of the model
        db_obj = self.model_class(**obj_data)

        try:
            db_session.add(db_obj)
            await db_session.commit()
            await db_session.refresh(db_obj)
            return db_obj
        except IntegrityError as e:
            await db_session.rollback()
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail=f"Integrity error occurred: {str(e)}"
            )

    async def get_by_id_and_user(self, db_session: AsyncSession, obj_id: str, user_id: str):
        """
        Get an instance by ID and user_id to ensure proper access control.

        Args:
            db_session: Database session
            obj_id: ID of the object to retrieve
            user_id: ID of the authenticated user

        Returns:
            Object instance if found and owned by user, None otherwise
        """
        statement = select(self.model_class).where(
            self.model_class.id == obj_id,
            self.model_class.user_id == user_id
        )
        result = await db_session.exec(statement)
        return result.first()

    async def get_all_for_user(self, db_session: AsyncSession, user_id: str, skip: int = 0, limit: int = 100):
        """
        Get all instances for a specific user.

        Args:
            db_session: Database session
            user_id: ID of the authenticated user
            skip: Number of records to skip (for pagination)
            limit: Maximum number of records to return

        Returns:
            List of objects owned by the user
        """
        statement = select(self.model_class).where(
            self.model_class.user_id == user_id
        ).offset(skip).limit(limit)
        result = await db_session.exec(statement)
        return result.all()

    async def update(self, db_session: AsyncSession, obj_id: str, obj_data: dict, user_id: str):
        """
        Update an instance with user_id validation.

        Args:
            db_session: Database session
            obj_id: ID of the object to update
            obj_data: Dictionary of data to update
            user_id: ID of the authenticated user

        Returns:
            Updated object instance
        """
        # Get the object to ensure it exists and is owned by the user
        db_obj = await self.get_by_id_and_user(db_session, obj_id, user_id)
        if not db_obj:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail=f"{self.model_class.__name__} not found or not owned by user"
            )

        # Update the object with provided data
        for key, value in obj_data.items():
            setattr(db_obj, key, value)

        try:
            await db_session.commit()
            await db_session.refresh(db_obj)
            return db_obj
        except IntegrityError as e:
            await db_session.rollback()
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail=f"Integrity error occurred: {str(e)}"
            )

    async def delete(self, db_session: AsyncSession, obj_id: str, user_id: str):
        """
        Delete an instance with user_id validation.

        Args:
            db_session: Database session
            obj_id: ID of the object to delete
            user_id: ID of the authenticated user

        Returns:
            True if deletion was successful, False otherwise
        """
        # Get the object to ensure it exists and is owned by the user
        db_obj = await self.get_by_id_and_user(db_session, obj_id, user_id)
        if not db_obj:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail=f"{self.model_class.__name__} not found or not owned by user"
            )

        try:
            await db_session.delete(db_obj)
            await db_session.commit()
            return True
        except IntegrityError as e:
            await db_session.rollback()
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail=f"Integrity error occurred: {str(e)}"
            )

    async def exists_for_user(self, db_session: AsyncSession, obj_id: str, user_id: str) -> bool:
        """
        Check if an object exists and is owned by the user.

        Args:
            db_session: Database session
            obj_id: ID of the object to check
            user_id: ID of the authenticated user

        Returns:
            True if object exists and is owned by user, False otherwise
        """
        obj = await self.get_by_id_and_user(db_session, obj_id, user_id)
        return obj is not None