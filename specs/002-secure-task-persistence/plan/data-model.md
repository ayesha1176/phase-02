# Data Model: Task Entity for Secure Task Persistence

## Task Entity

### Fields
- **id** (UUID/Integer, Primary Key, Auto-generated)
  - Type: UUID (recommended) or Integer
  - Constraints: Primary Key, Not Null, Auto-increment
  - Purpose: Unique identifier for each task

- **title** (String, Required)
  - Type: String (VARCHAR)
  - Length: 1-255 characters
  - Constraints: Not Null
  - Purpose: Brief title/description of the task

- **description** (String, Optional)
  - Type: String (VARCHAR)
  - Length: 0-1000 characters
  - Constraints: Nullable
  - Purpose: Detailed description of the task

- **completed** (Boolean)
  - Type: Boolean
  - Default: False
  - Constraints: Not Null
  - Purpose: Indicates whether the task is completed

- **user_id** (String, Required)
  - Type: String (VARCHAR)
  - Constraints: Not Null, Foreign Key reference to user identity from JWT
  - Purpose: Links the task to the authenticated user who owns it

- **created_at** (DateTime)
  - Type: DateTime (UTC)
  - Constraints: Not Null
  - Default: Current timestamp
  - Purpose: Timestamp when the task was created

### Relationships
- **One-to-Many**: User (via user_id) to Tasks
- Tasks are partitioned by user_id to ensure data isolation

### Constraints
- All database queries must filter by user_id to prevent IDOR (Insecure Direct Object Reference)
- user_id must be derived exclusively from verified JWT claims
- No client-provided user identifiers are trusted

### Validation Rules
- Title must be between 1-255 characters
- Description must be 0-1000 characters if provided
- completed field must be boolean
- user_id must match the authenticated user from JWT
- created_at is set automatically on creation

## Indexes
- Primary Index: id
- Secondary Index: user_id (for efficient filtering)
- Composite Index: (user_id, created_at) for efficient retrieval of user's tasks sorted by creation time