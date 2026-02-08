# Quickstart Guide: Secure Task Persistence Backend

## Prerequisites

- Python 3.8+
- Neon PostgreSQL database instance
- JWT authentication module from Spec 1

## Environment Setup

Create a `.env` file with the following variables:

```bash
DATABASE_URL=postgresql+asyncpg://username:password@ep-xxx.us-east-1.aws.neon.tech/dbname
JWT_SECRET=your-secret-key-for-jwt-signing
```

## Installation

1. Install required dependencies:
```bash
pip install fastapi sqlmodel python-multipart python-jose[cryptography] asyncpg
```

2. Ensure the environment variables are set before starting the application.

## Running the Application

1. The application will automatically:
   - Connect to Neon PostgreSQL using DATABASE_URL
   - Create the tasks table if it doesn't exist
   - Validate that required environment variables are present

2. Start the server:
```bash
uvicorn main:app --reload
```

## API Usage

All endpoints require a valid JWT token in the Authorization header:

```
Authorization: Bearer <jwt-token-here>
```

### Available Endpoints

- `POST /api/v1/tasks` - Create a new task
- `GET /api/v1/tasks` - Get all tasks for the authenticated user
- `PUT /api/v1/tasks/{task_id}` - Update a specific task
- `DELETE /api/v1/tasks/{task_id}` - Delete a specific task

## Security Features

- All operations require JWT authentication
- Users can only access their own tasks
- Error responses don't leak information about task existence
- Automatic user_id binding from JWT claims