from pydantic import BaseModel
from typing import Optional, List
from datetime import datetime


class TaskBase(BaseModel):
    """Base schema for task with common fields."""
    title: str
    description: Optional[str] = None
    completed: bool = False


class TaskCreate(TaskBase):
    """Schema for creating a new task."""
    title: str

    class Config:
        schema_extra = {
            "example": {
                "title": "Buy groceries",
                "description": "Milk, bread, eggs, and fruits",
                "completed": False
            }
        }


class TaskUpdate(BaseModel):
    """Schema for updating an existing task."""
    title: Optional[str] = None
    description: Optional[str] = None
    completed: Optional[bool] = None


class TaskResponse(TaskBase):
    """Schema for task response with ID and timestamps."""
    id: str
    user_id: str
    created_at: datetime

    class Config:
        from_attributes = True


class TaskListResponse(BaseModel):
    """Schema for listing multiple tasks."""
    tasks: List[TaskResponse]
    total_count: int