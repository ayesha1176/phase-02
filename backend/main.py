from contextlib import asynccontextmanager
from fastapi import FastAPI, Depends, HTTPException, status
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse
import uvicorn
import asyncio
from backend.database import init_db, close_db, check_db_connection
from backend.api.v1.endpoints import router as api_v1_router
from backend.config import settings
from backend.exceptions import (
    UnauthorizedException,
    ForbiddenException,
    NotFoundException,
    ConflictException,
    ValidationException,
    InternalServerErrorException
)


@asynccontextmanager
async def lifespan(app: FastAPI):
    """
    Application lifespan manager for startup and shutdown events.

    This context manager handles:
    - Startup: Initialize database, validate configuration, start background tasks
    - Shutdown: Close database connections, cleanup resources
    """
    # Startup
    print("Starting up the application...")

    # Verify required environment variables are set
    if not settings.DATABASE_URL:
        raise RuntimeError("DATABASE_URL environment variable is required")

    print(f"Connecting to database: {settings.DATABASE_URL.split('@')[-1].split('/')[0] if '@' in settings.DATABASE_URL else 'unknown'}")

    if not settings.JWT_SECRET or len(settings.JWT_SECRET) < 16:
        raise RuntimeError("JWT_SECRET environment variable is required and must be at least 16 characters")

    # Check database connection
    print("Checking database connection...")
    if not await check_db_connection():
        raise RuntimeError("Unable to connect to the database")
    print("Database connection verified successfully")

    # Initialize database (create tables if they don't exist)
    print("Initializing database and creating tables...")
    await init_db()
    print("Database initialized successfully - tables created/verified")

    yield  # Application runs here

    # Shutdown
    print("Shutting down the application...")
    await close_db()
    print("Database connections closed")


# Create FastAPI app with lifespan
app = FastAPI(
    title="Secure Task Management API",
    description="API for managing user tasks with JWT authentication and strict data isolation",
    version="1.0.0",
    lifespan=lifespan
)


# Add CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # In production, replace with specific origins
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


# Include API routers
app.include_router(api_v1_router, prefix="/api/v1", tags=["tasks"])


# Exception handlers
@app.exception_handler(UnauthorizedException)
async def unauthorized_exception_handler(request, exc: UnauthorizedException):
    return JSONResponse(
        status_code=exc.status_code,
        content={"detail": exc.detail}
    )


@app.exception_handler(ForbiddenException)
async def forbidden_exception_handler(request, exc: ForbiddenException):
    return JSONResponse(
        status_code=exc.status_code,
        content={"detail": exc.detail}
    )


@app.exception_handler(NotFoundException)
async def not_found_exception_handler(request, exc: NotFoundException):
    return JSONResponse(
        status_code=exc.status_code,
        content={"detail": exc.detail}
    )


@app.exception_handler(ConflictException)
async def conflict_exception_handler(request, exc: ConflictException):
    return JSONResponse(
        status_code=exc.status_code,
        content={"detail": exc.detail}
    )


@app.exception_handler(ValidationException)
async def validation_exception_handler(request, exc: ValidationException):
    return JSONResponse(
        status_code=exc.status_code,
        content={"detail": exc.detail}
    )


@app.exception_handler(InternalServerErrorException)
async def internal_server_error_exception_handler(request, exc: InternalServerErrorException):
    return JSONResponse(
        status_code=exc.status_code,
        content={"detail": exc.detail}
    )


@app.get("/")
async def root():
    """Root endpoint for health check."""
    return {"message": "Secure Task Management API is running"}


@app.get("/health")
async def health_check():
    """Health check endpoint."""
    return {
        "status": "healthy",
        "environment": settings.ENVIRONMENT,
        "debug": settings.DEBUG
    }


if __name__ == "__main__":
    uvicorn.run(
        "backend.main:app",
        host="0.0.0.0",
        port=8000,
        reload=settings.DEBUG
    )