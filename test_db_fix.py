#!/usr/bin/env python3
"""
Test script to verify the Neon PostgreSQL async connection fix.
"""

import asyncio
import sys
import os

# Add the backend to the Python path
sys.path.insert(0, os.path.join(os.path.dirname(__file__), 'backend'))

from backend.database import check_db_connection, init_db
from backend.config import settings

async def test_db_connection():
    """Test the database connection with the new configuration."""
    print(f"Testing database connection with URL: {settings.DATABASE_URL}")

    # Check if the URL contains +asyncpg
    if '+asyncpg' not in settings.DATABASE_URL:
        print("ERROR: DATABASE_URL does not contain +asyncpg driver")
        return False

    # Check if sslmode is in the URL (it shouldn't be anymore)
    if 'sslmode=' in settings.DATABASE_URL:
        print("WARNING: sslmode parameter still found in DATABASE_URL, should be configured via connect_args")

    # Test the connection
    print("Attempting to connect to the database...")
    connected = await check_db_connection()

    if connected:
        print("✓ Database connection successful!")

        # Test initializing the database
        print("Attempting to initialize database tables...")
        try:
            await init_db()
            print("✓ Database tables initialized successfully!")
            return True
        except Exception as e:
            print(f"✗ Failed to initialize database tables: {str(e)}")
            import traceback
            traceback.print_exc()
            return False
    else:
        print("✗ Database connection failed!")
        return False

if __name__ == "__main__":
    success = asyncio.run(test_db_connection())
    if success:
        print("\n✓ All tests passed! The Neon PostgreSQL async connection fix is working correctly.")
        sys.exit(0)
    else:
        print("\n✗ Tests failed! Please check the configuration.")
        sys.exit(1)