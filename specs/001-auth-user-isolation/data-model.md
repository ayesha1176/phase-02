# Data Model: Authentication & User Isolation

## User Entity
**Description**: Represents an authenticated user of the system, uniquely identified by user ID; contains authentication credentials and personal information

**Fields**:
- id (UUID/string): Unique identifier for the user (primary key)
- email (string): User's email address (unique, required)
- name (string): User's display name (optional)
- hashed_password (string): BCrypt-hashed password (required)
- created_at (datetime): Timestamp of account creation (required)
- updated_at (datetime): Timestamp of last update (required)
- is_active (boolean): Whether the account is active (default: true)

**Relationships**:
- One-to-many with Todo entity (user has many todos)

## Todo Entity
**Description**: Represents a task owned by a specific user; associated with one user via foreign key relationship

**Fields**:
- id (UUID/string): Unique identifier for the todo item (primary key)
- title (string): Title/description of the todo item (required)
- description (string): Optional detailed description of the todo (optional)
- is_completed (boolean): Whether the todo item is completed (default: false)
- user_id (UUID/string): Foreign key reference to the owning user (required)
- created_at (datetime): Timestamp of todo creation (required)
- updated_at (datetime): Timestamp of last update (required)

**Relationships**:
- Many-to-one with User entity (todo belongs to one user)

## JWT Token Structure
**Description**: Contains user identity information including user ID; used for authentication and authorization across API requests

**Claims**:
- sub (string): Subject identifier (user ID)
- email (string): User's email address
- iat (number): Issued at timestamp
- exp (number): Expiration timestamp
- jti (string): JWT ID for potential blacklisting (optional)