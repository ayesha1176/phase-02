from fastapi import APIRouter, Depends, HTTPException, status
from typing import List
from sqlalchemy.ext.asyncio import AsyncSession
from backend.database import get_session
from backend.auth.jwt_handler import get_current_user_id
from backend.services.task_service import TaskService
from backend.schemas.task import TaskCreate, TaskUpdate, TaskResponse, TaskListResponse
from backend.models.task import Task


router = APIRouter()


@router.post("/", response_model=TaskResponse, status_code=status.HTTP_201_CREATED)
async def create_task(
    task_create: TaskCreate,
    user_id: str = Depends(get_current_user_id),
    db_session: AsyncSession = Depends(get_session)
):
    """
    Create a new task associated with the authenticated user.

    Args:
        task_create: Task creation data
        user_id: ID of the authenticated user (extracted from JWT)
        db_session: Database session

    Returns:
        Created task with ID and timestamps
    """
    task_service = TaskService()

    # Create the task with the authenticated user's ID
    task_data = task_create.dict(exclude_unset=True)
    task = await task_service.create_task(db_session, task_data, user_id)

    return task


@router.get("/", response_model=TaskListResponse)
async def get_tasks(
    user_id: str = Depends(get_current_user_id),
    db_session: AsyncSession = Depends(get_session)
):
    """
    Get all tasks for the authenticated user.

    Args:
        user_id: ID of the authenticated user (extracted from JWT)
        db_session: Database session

    Returns:
        List of tasks belonging to the user
    """
    task_service = TaskService()

    # Get all tasks for the authenticated user
    tasks = await task_service.get_user_tasks(db_session, user_id)

    return TaskListResponse(tasks=tasks, total_count=len(tasks))


@router.get("/{task_id}", response_model=TaskResponse)
async def get_task(
    task_id: str,
    user_id: str = Depends(get_current_user_id),
    db_session: AsyncSession = Depends(get_session)
):
    """
    Get a specific task by ID if it belongs to the authenticated user.

    Args:
        task_id: ID of the task to retrieve
        user_id: ID of the authenticated user (extracted from JWT)
        db_session: Database session

    Returns:
        Task details if it belongs to the user
    """
    task_service = TaskService()

    # Get the specific task for the authenticated user
    task = await task_service.get_task_by_id(db_session, task_id, user_id)

    if not task:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Task not found or not owned by user"
        )

    return task


@router.put("/{task_id}", response_model=TaskResponse)
async def update_task(
    task_id: str,
    task_update: TaskUpdate,
    user_id: str = Depends(get_current_user_id),
    db_session: AsyncSession = Depends(get_session)
):
    """
    Update a task if it belongs to the authenticated user.

    Args:
        task_id: ID of the task to update
        task_update: Task update data
        user_id: ID of the authenticated user (extracted from JWT)
        db_session: Database session

    Returns:
        Updated task
    """
    task_service = TaskService()

    # Check if the task exists and belongs to the user
    task = await task_service.get_task_by_id(db_session, task_id, user_id)

    if not task:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Task not found or not owned by user"
        )

    # Update the task
    update_data = task_update.dict(exclude_unset=True)
    updated_task = await task_service.update_task(db_session, task_id, update_data, user_id)

    return updated_task


@router.delete("/{task_id}", status_code=status.HTTP_204_NO_CONTENT)
async def delete_task(
    task_id: str,
    user_id: str = Depends(get_current_user_id),
    db_session: AsyncSession = Depends(get_session)
):
    """
    Delete a task if it belongs to the authenticated user.

    Args:
        task_id: ID of the task to delete
        user_id: ID of the authenticated user (extracted from JWT)
        db_session: Database session

    Returns:
        204 No Content if successful
    """
    task_service = TaskService()

    # Check if the task exists and belongs to the user
    task = await task_service.get_task_by_id(db_session, task_id, user_id)

    if not task:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Task not found or not owned by user"
        )

    # Delete the task
    await task_service.delete_task(db_session, task_id, user_id)


