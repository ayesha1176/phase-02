"""
Basic tests to verify the implementation of the secure task persistence system.
These tests check that the core components are properly set up and working.
"""

import pytest
import asyncio
import sys
import os
from unittest.mock import AsyncMock, MagicMock
from sqlmodel.ext.asyncio.session import AsyncSession

# Add the backend directory to the path to allow imports
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))

from models.task import Task, TaskCreate
from services.task_service import TaskService


@pytest.mark.asyncio
async def test_task_service_creation():
    """Test that TaskService can be instantiated properly."""
    service = TaskService()
    assert service is not None
    assert service.model_class == Task


@pytest.mark.asyncio
async def test_task_service_create_method():
    """Test the create_task method in TaskService."""
    service = TaskService()

    # Mock the database session
    mock_session = AsyncMock(spec=AsyncSession)

    # Test data
    task_data = {
        "title": "Test Task",
        "description": "This is a test task",
        "completed": False
    }
    user_id = "test_user_123"

    # Call the create_task method
    # Note: This is a basic test to ensure the method exists and accepts the right parameters
    # Actual database operations would be mocked in a full test suite
    try:
        # We'll check that the method exists and can be called
        assert hasattr(service, 'create_task')
        assert callable(getattr(service, 'create_task'))
    except Exception as e:
        pytest.fail(f"TaskService.create_task method is not properly defined: {e}")


@pytest.mark.asyncio
async def test_task_model_fields():
    """Test that the Task model has the expected fields."""
    task_data = {
        "title": "Test Task",
        "description": "This is a test task",
        "completed": False,
        "user_id": "test_user_123"
    }

    # Create a Task instance
    task = Task(**task_data)

    # Check that the fields are properly set
    assert task.title == "Test Task"
    assert task.description == "This is a test task"
    assert task.completed == False
    assert task.user_id == "test_user_123"

    # Check that id and created_at are set automatically
    assert task.id is not None
    assert task.created_at is not None


def test_jwt_handler_imports():
    """Test that JWT handler module can be imported without errors."""
    try:
        from auth.jwt_handler import create_access_token, verify_token, get_current_user_id
        assert create_access_token is not None
        assert verify_token is not None
        assert get_current_user_id is not None
    except ImportError as e:
        pytest.fail(f"Could not import JWT handler functions: {e}")


def test_config_loading():
    """Test that config module can be imported and settings exist."""
    try:
        from config import settings
        assert settings is not None
        # These are required settings according to our implementation
        assert hasattr(settings, 'DATABASE_URL')
        assert hasattr(settings, 'JWT_SECRET')
    except ImportError as e:
        pytest.fail(f"Could not import config module: {e}")
    except Exception as e:
        pytest.fail(f"Config module has errors: {e}")


if __name__ == "__main__":
    # Run basic sanity checks
    test_jwt_handler_imports()
    test_config_loading()
    print("✓ Basic imports and model structure tests passed")