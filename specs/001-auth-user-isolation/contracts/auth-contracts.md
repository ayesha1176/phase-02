# API Contracts: Authentication & User Isolation

## Authentication Endpoints

### POST /api/auth/register
**Description**: Register a new user account
**Authentication**: None required
**Request Body**:
```json
{
  "email": "user@example.com",
  "password": "securePassword123",
  "name": "John Doe"
}
```

**Response Codes**:
- 201: User successfully created
- 400: Invalid input (email format, password strength, etc.)
- 409: Email already exists

**Success Response**:
```json
{
  "success": true,
  "message": "User registered successfully"
}
```

### POST /api/auth/login
**Description**: Authenticate user and return JWT token
**Authentication**: None required
**Request Body**:
```json
{
  "email": "user@example.com",
  "password": "securePassword123"
}
```

**Response Codes**:
- 200: Login successful
- 400: Invalid input
- 401: Invalid credentials

**Success Response**:
```json
{
  "access_token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "token_type": "bearer",
  "expires_in": 3600
}
```

### POST /api/auth/logout
**Description**: Logout user (invalidate session)
**Authentication**: JWT Bearer token required
**Request Headers**:
- Authorization: Bearer {token}

**Response Codes**:
- 200: Successfully logged out
- 401: Invalid or expired token

## User-Specific Todo Endpoints

### GET /api/users/{user_id}/todos
**Description**: Get todos for a specific user
**Authentication**: JWT Bearer token required
**Request Headers**:
- Authorization: Bearer {token}

**Parameters**:
- user_id: UUID of the user whose todos to retrieve

**Response Codes**:
- 200: Todos retrieved successfully
- 401: Invalid or expired token
- 403: User ID in token doesn't match URL path user_id
- 404: User not found

**Success Response**:
```json
{
  "todos": [
    {
      "id": "uuid-string",
      "title": "Todo title",
      "description": "Todo description",
      "is_completed": false,
      "created_at": "2023-01-01T00:00:00Z",
      "updated_at": "2023-01-01T00:00:00Z"
    }
  ]
}
```

### POST /api/users/{user_id}/todos
**Description**: Create a new todo for a specific user
**Authentication**: JWT Bearer token required
**Request Headers**:
- Authorization: Bearer {token}

**Parameters**:
- user_id: UUID of the user to create todo for

**Request Body**:
```json
{
  "title": "New todo title",
  "description": "Optional description"
}
```

**Response Codes**:
- 201: Todo created successfully
- 400: Invalid input
- 401: Invalid or expired token
- 403: User ID in token doesn't match URL path user_id

### PUT /api/users/{user_id}/todos/{todo_id}
**Description**: Update an existing todo for a specific user
**Authentication**: JWT Bearer token required
**Request Headers**:
- Authorization: Bearer {token}

**Parameters**:
- user_id: UUID of the user who owns the todo
- todo_id: UUID of the todo to update

**Request Body**:
```json
{
  "title": "Updated todo title",
  "description": "Updated description",
  "is_completed": true
}
```

**Response Codes**:
- 200: Todo updated successfully
- 400: Invalid input
- 401: Invalid or expired token
- 403: User ID in token doesn't match URL path user_id
- 404: Todo not found

### DELETE /api/users/{user_id}/todos/{todo_id}
**Description**: Delete a todo for a specific user
**Authentication**: JWT Bearer token required
**Request Headers**:
- Authorization: Bearer {token}

**Parameters**:
- user_id: UUID of the user who owns the todo
- todo_id: UUID of the todo to delete

**Response Codes**:
- 200: Todo deleted successfully
- 401: Invalid or expired token
- 403: User ID in token doesn't match URL path user_id
- 404: Todo not found