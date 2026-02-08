from sqlmodel import create_engine, Session
from sqlalchemy import event
import os

# Get database URL from environment variable
DATABASE_URL = os.getenv("DATABASE_URL", "postgresql://username:password@localhost:5432/todo_db")

# Create engine
engine = create_engine(DATABASE_URL)

def get_session():
    """Get a database session."""
    with Session(engine) as session:
        yield session

# Connect to the database
def create_db_and_tables():
    """Create database tables."""
    from .models.user import User  # noqa: F401
    from .models.todo import Todo  # noqa: F401
    from sqlmodel import SQLModel

    SQLModel.metadata.create_all(engine)