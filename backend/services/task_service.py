from typing import List, Optional
from sqlalchemy.ext.asyncio import AsyncSession
from backend.services.base_service import BaseService
from backend.models.task import Task, TaskCreate, TaskUpdate
from backend.schemas.task import TaskResponse


class TaskService(BaseService):
    """
    Service class for managing Task operations with proper user isolation.

    Inherits from BaseService to leverage common database operations
    with user_id validation for secure access control.
    """

    def __init__(self):
        """Initialize the TaskService with the Task model."""
        super().__init__(Task)

    async def create_task(self, db_session: AsyncSession, task_data: dict, user_id: str) -> TaskResponse:
        """
        Create a new task for the authenticated user.

        Args:
            db_session: Database session
            task_data: Task creation data
            user_id: ID of the authenticated user

        Returns:
            Created task as TaskResponse object
        """
        # Create the task using the base service
        task = await self.create(db_session, task_data, user_id)

        # Convert to response schema
        return TaskResponse.from_orm(task) if hasattr(TaskResponse, 'from_orm') else TaskResponse(
            id=task.id,
            title=task.title,
            description=task.description,
            completed=task.completed,
            user_id=task.user_id,
            created_at=task.created_at
        )

    async def get_user_tasks(self, db_session: AsyncSession, user_id: str) -> List[TaskResponse]:
        """
        Get all tasks for a specific user.

        Args:
            db_session: Database session
            user_id: ID of the authenticated user

        Returns:
            List of tasks belonging to the user as TaskResponse objects
        """
        # Get all tasks for the user using the base service
        tasks = await self.get_all_for_user(db_session, user_id)

        # Convert to response schema
        task_responses = []
        for task in tasks:
            if hasattr(TaskResponse, 'from_orm'):
                task_responses.append(TaskResponse.from_orm(task))
            else:
                task_responses.append(TaskResponse(
                    id=task.id,
                    title=task.title,
                    description=task.description,
                    completed=task.completed,
                    user_id=task.user_id,
                    created_at=task.created_at
                ))

        return task_responses

    async def get_task_by_id(self, db_session: AsyncSession, task_id: str, user_id: str) -> Optional[TaskResponse]:
        """
        Get a specific task by ID if it belongs to the user.

        Args:
            db_session: Database session
            task_id: ID of the task to retrieve
            user_id: ID of the authenticated user

        Returns:
            Task as TaskResponse object if found and owned by user, None otherwise
        """
        # Get the task using the base service
        task = await self.get_by_id_and_user(db_session, task_id, user_id)

        if task is None:
            return None

        # Convert to response schema
        if hasattr(TaskResponse, 'from_orm'):
            return TaskResponse.from_orm(task)
        else:
            return TaskResponse(
                id=task.id,
                title=task.title,
                description=task.description,
                completed=task.completed,
                user_id=task.user_id,
                created_at=task.created_at
            )

    async def update_task(self, db_session: AsyncSession, task_id: str, task_data: dict, user_id: str) -> TaskResponse:
        """
        Update a task if it belongs to the user.

        Args:
            db_session: Database session
            task_id: ID of the task to update
            task_data: Update data
            user_id: ID of the authenticated user

        Returns:
            Updated task as TaskResponse object
        """
        # Update the task using the base service
        updated_task = await self.update(db_session, task_id, task_data, user_id)

        # Convert to response schema
        if hasattr(TaskResponse, 'from_orm'):
            return TaskResponse.from_orm(updated_task)
        else:
            return TaskResponse(
                id=updated_task.id,
                title=updated_task.title,
                description=updated_task.description,
                completed=updated_task.completed,
                user_id=updated_task.user_id,
                created_at=updated_task.created_at
            )

    async def delete_task(self, db_session: AsyncSession, task_id: str, user_id: str) -> bool:
        """
        Delete a task if it belongs to the user.

        Args:
            db_session: Database session
            task_id: ID of the task to delete
            user_id: ID of the authenticated user

        Returns:
            True if deletion was successful, False otherwise
        """
        # Delete the task using the base service
        return await self.delete(db_session, task_id, user_id)