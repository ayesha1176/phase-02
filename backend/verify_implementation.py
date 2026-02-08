#!/usr/bin/env python3
"""
Verification script to check that all required components for the secure task persistence system are properly implemented.
"""

import sys
import os
import importlib.util

def check_file_exists(filepath):
    """Check if a file exists."""
    return os.path.exists(filepath)

def check_module_import(module_path, package_dir):
    """Try to import a module and return success/failure."""
    try:
        sys.path.insert(0, package_dir)
        spec = importlib.util.spec_from_file_location(os.path.basename(module_path).replace('.py', ''), module_path)
        module = importlib.util.module_from_spec(spec)
        spec.loader.exec_module(module)
        return True, None
    except Exception as e:
        return False, str(e)

def main():
    print("[INFO] Verifying Secure Task Persistence Implementation...")
    print("=" * 60)

    # Define the backend directory
    backend_dir = os.path.join(os.getcwd(), 'backend')

    # Check required files exist
    required_files = [
        'backend/models/task.py',
        'backend/auth/jwt_handler.py',
        'backend/database.py',
        'backend/database/session.py',
        'backend/services/base_service.py',
        'backend/services/task_service.py',
        'backend/schemas/task.py',
        'backend/main.py',
        'backend/api/v1/endpoints/tasks.py',
        'backend/config.py',
        'backend/exceptions.py',
        'backend/requirements.txt',
        'backend/.env.example'
    ]

    print("[CHECK] Checking required files...")
    all_files_exist = True
    for file_path in required_files:
        exists = check_file_exists(file_path)
        status = "[OK]" if exists else "[FAIL]"
        print(f"  {status} {file_path}")
        if not exists:
            all_files_exist = False

    print()

    # Check if modules can be imported
    print("[CHECK] Checking module imports...")
    modules_to_test = [
        ('backend/models/task.py', backend_dir),
        ('backend/auth/jwt_handler.py', backend_dir),
        ('backend/database.py', backend_dir),
        ('backend/services/task_service.py', backend_dir),
        ('backend/schemas/task.py', backend_dir),
        ('backend/config.py', backend_dir),
        ('backend/exceptions.py', backend_dir)
    ]

    all_imports_work = True
    for module_path, package_dir in modules_to_test:
        can_import, error = check_module_import(module_path, package_dir)
        status = "[OK]" if can_import else "[FAIL]"
        print(f"  {status} {module_path}")
        if not can_import:
            print(f"     Error: {error}")
            all_imports_work = False

    print()

    # Check for key classes and functions
    print("[CHECK] Checking key components...")
    sys.path.insert(0, backend_dir)

    # Test importing the main modules
    try:
        from models.task import Task, TaskCreate, TaskUpdate, TaskRead
        print("  [OK] Task models imported successfully")

        from auth.jwt_handler import get_current_user_id, create_access_token, verify_token
        print("  [OK] JWT handlers imported successfully")

        from services.task_service import TaskService
        print("  [OK] TaskService imported successfully")

        from database import async_engine, init_db
        print("  [OK] Database engine imported successfully")

        from config import settings
        print("  [OK] Config settings imported successfully")

        from exceptions import UnauthorizedException, ForbiddenException
        print("  [OK] Exception classes imported successfully")

        from schemas.task import TaskCreate as TaskCreateSchema, TaskUpdate as TaskUpdateSchema, TaskResponse
        print("  [OK] Task schemas imported successfully")

        components_ok = True
    except Exception as e:
        print(f"  [FAIL] Component import failed: {e}")
        components_ok = False

    print()

    # Summary
    print("=" * 60)
    print("[SUMMARY] IMPLEMENTATION VERIFICATION SUMMARY:")
    print(f"   Required files: {'[PASS]' if all_files_exist else '[FAIL]'}")
    print(f"   Module imports: {'[PASS]' if all_imports_work else '[FAIL]'}")
    print(f"   Key components: {'[PASS]' if components_ok else '[FAIL]'}")

    overall_status = all_files_exist and all_imports_work and components_ok
    print(f"   Overall status: {'[COMPLETE]' if overall_status else '[INCOMPLETE]'}")

    if overall_status:
        print("\n[SUCCESS] The secure task persistence system is properly implemented!")
        print("   All required components are in place and can be imported successfully.")
    else:
        print("\n[ERROR] Some components are missing or have errors.")
        print("   Please review the failed checks above.")

    return overall_status

if __name__ == "__main__":
    success = main()
    sys.exit(0 if success else 1)