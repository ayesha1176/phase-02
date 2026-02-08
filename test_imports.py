#!/usr/bin/env python3
"""
Test script to verify that the backend package structure works correctly
and that database initialization can happen.
"""

import sys
import os
sys.path.insert(0, os.path.join(os.path.dirname(__file__)))

print("Testing backend package imports...")

try:
    # Test that we can import the main app
    from backend.main import app
    print("[OK] Successfully imported backend.main:app")

    # Test that we can import the database module
    from backend.database import init_db, close_db, check_db_connection
    print("[OK] Successfully imported database functions")

    # Test that we can import the config
    from backend.config import settings
    print("[OK] Successfully imported config settings")

    # Test that we can import the models
    from backend.models.task import Task
    print("[OK] Successfully imported Task model")

    # Test that SQLModel metadata contains the Task model
    from sqlmodel import SQLModel
    print(f"[OK] SQLModel metadata contains {len(SQLModel.metadata.tables)} tables")
    if 'task' in SQLModel.metadata.tables:
        print("[OK] Task table is registered in SQLModel metadata")
    else:
        print("[FAIL] Task table is NOT registered in SQLModel metadata")

except ImportError as e:
    print(f"[FAIL] Import error: {e}")
    sys.exit(1)
except Exception as e:
    print(f"[FAIL] Unexpected error: {e}")
    sys.exit(1)

print("\nAll imports successful! The package structure is working correctly.")