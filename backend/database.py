from sqlmodel import create_engine, Session
from sqlalchemy.ext.asyncio import AsyncEngine, create_async_engine
from sqlalchemy.orm import sessionmaker
from sqlalchemy.ext.asyncio import AsyncSession
from typing import AsyncGenerator
import os
from backend.config import settings


# Create async engine for Neon PostgreSQL with proper SSL configuration
async_engine = create_async_engine(
    settings.DATABASE_URL,
    echo=settings.DEBUG,  # Set to True to see SQL queries in development
    pool_pre_ping=True,   # Verify connections before use
    pool_size=5,          # Initial pool size
    max_overflow=10,      # Additional connections beyond pool_size
    pool_recycle=300,     # Recycle connections after 5 minutes
    pool_timeout=30,      # Timeout for getting connection from pool
    connect_args={"ssl": "require"}  # Proper SSL configuration for asyncpg
)


# Session generator for dependency injection
async def get_async_session() -> AsyncGenerator[AsyncSession, None]:
    async with AsyncSession(async_engine) as session:
        try:
            yield session
        finally:
            await session.close()


# Sync engine for compatibility (if needed)
sync_db_url = settings.DATABASE_URL.replace("postgresql+asyncpg://", "postgresql://")

sync_engine = create_engine(
    sync_db_url,  # Remove asyncpg driver for sync operations
    echo=settings.DEBUG,
    pool_pre_ping=True,
    pool_size=5,
    max_overflow=10,
    pool_recycle=300,
    pool_timeout=30,
    connect_args={"sslmode": "require"}  # SSL configuration for sync operations
)


def get_sync_session():
    with Session(sync_engine) as session:
        try:
            yield session
        finally:
            session.close()


# Import all models to register them with SQLModel metadata
from backend.models.task import Task  # noqa: F401


# Function to initialize the database (create tables if they don't exist)
async def init_db():
    """Initialize the database by creating all tables."""
    from sqlmodel import SQLModel
    async with async_engine.begin() as conn:
        # Create all tables defined in SQLModel models
        await conn.run_sync(SQLModel.metadata.create_all)


# Function to close the database connection
async def close_db():
    """Close the database engine."""
    await async_engine.dispose()


async def check_db_connection():
    """Check if the database connection is working."""
    try:
        from sqlalchemy import text
        async with async_engine.begin() as conn:
            # Simple test query
            await conn.execute(text("SELECT 1"))
        return True
    except Exception as e:
        print(f"Database connection failed: {str(e)}")
        # Print more specific information about the error for debugging
        import traceback
        traceback.print_exc()
        return False


# Session context managers for use in the application
from contextlib import asynccontextmanager
from typing import AsyncGenerator
from sqlalchemy.ext.asyncio import AsyncSession


@asynccontextmanager
async def get_db_session() -> AsyncGenerator[AsyncSession, None]:
    """
    Async context manager for database sessions.

    This function provides a database session that is automatically closed
    after use, ensuring proper resource cleanup.

    Usage:
        async with get_db_session() as session:
            # Use session here
            pass
    """
    async with get_async_session() as session:
        try:
            yield session
        except Exception:
            await session.rollback()
            raise
        finally:
            await session.close()


# Alternative function-based approach for FastAPI dependency injection
async def get_session() -> AsyncGenerator[AsyncSession, None]:
    """
    FastAPI dependency to provide database session.

    This function can be used as a FastAPI dependency to inject
    database sessions into route handlers.

    Usage in route:
        @app.get("/example")
        async def example_route(session: AsyncSession = Depends(get_session)):
            # Use session here
            pass
    """
    async with get_async_session() as session:
        try:
            yield session
        except Exception:
            await session.rollback()
            raise
        finally:
            await session.close()