from fastapi import APIRouter, Depends, HTTPException, status
from sqlmodel import Session
from typing import List
from ..database import get_session
from ..models.todo import Todo, TodoCreate, TodoUpdate, TodoRead
from ..models.user import User
from ..services.todo_service import TodoService
from ..dependencies.auth import get_current_user_id
from uuid import UUID

router = APIRouter()

@router.get("/users/{user_id}/todos", response_model=List[TodoRead])
def get_user_todos(
    user_id: str,
    current_user_id: str = Depends(get_current_user_id),
    session: Session = Depends(get_session)
):
    """Get todos for a specific user."""
    # Verify that the current user is the same as the requested user
    if current_user_id != user_id:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Not authorized to access this user's todos"
        )

    todo_service = TodoService()
    todos = todo_service.get_todos_for_user(session, user_id)
    return todos


@router.post("/users/{user_id}/todos", response_model=TodoRead)
def create_user_todo(
    user_id: str,
    todo_create: TodoCreate,
    current_user_id: str = Depends(get_current_user_id),
    session: Session = Depends(get_session)
):
    """Create a new todo for a specific user."""
    # Verify that the current user is the same as the requested user
    if current_user_id != user_id:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Not authorized to create todos for this user"
        )

    todo_service = TodoService()
    todo = todo_service.create_todo_for_user(session, user_id, todo_create)
    return todo


@router.put("/users/{user_id}/todos/{todo_id}", response_model=TodoRead)
def update_user_todo(
    user_id: str,
    todo_id: str,
    todo_update: TodoUpdate,
    current_user_id: str = Depends(get_current_user_id),
    session: Session = Depends(get_session)
):
    """Update an existing todo for a specific user."""
    # Verify that the current user is the same as the requested user
    if current_user_id != user_id:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Not authorized to update this user's todos"
        )

    todo_service = TodoService()
    updated_todo = todo_service.update_todo_for_user(session, todo_id, user_id, todo_update)

    if not updated_todo:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Todo not found"
        )

    return updated_todo


@router.delete("/users/{user_id}/todos/{todo_id}")
def delete_user_todo(
    user_id: str,
    todo_id: str,
    current_user_id: str = Depends(get_current_user_id),
    session: Session = Depends(get_session)
):
    """Delete a todo for a specific user."""
    # Verify that the current user is the same as the requested user
    if current_user_id != user_id:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Not authorized to delete this user's todos"
        )

    todo_service = TodoService()
    success = todo_service.delete_todo_for_user(session, todo_id, user_id)

    if not success:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Todo not found"
        )

    return {"message": "Todo deleted successfully"}