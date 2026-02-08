from sqlmodel import Session, select
from typing import List, Optional
from ..models.todo import Todo, TodoCreate, TodoUpdate
from ..models.user import User

class TodoService:
    def get_todos_for_user(self, session: Session, user_id: str) -> List[Todo]:
        """Get all todos for a specific user."""
        statement = select(Todo).where(Todo.user_id == user_id)
        todos = session.exec(statement).all()
        return todos

    def create_todo_for_user(self, session: Session, user_id: str, todo_create: TodoCreate) -> Todo:
        """Create a new todo for a specific user."""
        todo = Todo(
            title=todo_create.title,
            description=todo_create.description,
            is_completed=todo_create.is_completed,
            user_id=user_id
        )

        session.add(todo)
        session.commit()
        session.refresh(todo)

        return todo

    def get_todo_by_id_for_user(self, session: Session, todo_id: str, user_id: str) -> Optional[Todo]:
        """Get a specific todo for a user by ID."""
        statement = select(Todo).where(Todo.id == todo_id, Todo.user_id == user_id)
        todo = session.exec(statement).first()
        return todo

    def update_todo_for_user(self, session: Session, todo_id: str, user_id: str, todo_update: TodoUpdate) -> Optional[Todo]:
        """Update a specific todo for a user."""
        todo = self.get_todo_by_id_for_user(session, todo_id, user_id)
        if not todo:
            return None

        update_data = todo_update.dict(exclude_unset=True)
        for field, value in update_data.items():
            setattr(todo, field, value)

        session.add(todo)
        session.commit()
        session.refresh(todo)

        return todo

    def delete_todo_for_user(self, session: Session, todo_id: str, user_id: str) -> bool:
        """Delete a specific todo for a user."""
        todo = self.get_todo_by_id_for_user(session, todo_id, user_id)
        if not todo:
            return False

        session.delete(todo)
        session.commit()

        return True