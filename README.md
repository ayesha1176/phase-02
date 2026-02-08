# Todo Full-Stack Web Application

## Authentication & User Isolation Feature

This application implements secure user authentication using Better Auth with JWT-based identity verification between the Next.js frontend and FastAPI backend. The system ensures strict enforcement of per-user data isolation across all API requests.

## Features

- User registration and authentication
- JWT-based token authentication
- User data isolation (users can only access their own todos)
- Protected API endpoints
- Responsive frontend with Next.js App Router

## Tech Stack

- **Backend**: FastAPI (Python)
- **Frontend**: Next.js 16+ App Router
- **Authentication**: Better Auth with JWT
- **Database**: Neon Serverless PostgreSQL
- **ORM**: SQLModel

## Setup

### Backend Setup

1. Navigate to the backend directory:
   ```bash
   cd backend
   ```

2. Install dependencies:
   ```bash
   pip install -r requirements.txt
   ```

3. Set up environment variables:
   ```bash
   cp ../.backend.env .env
   # Edit .env to set your actual values
   ```

4. Run the backend:
   ```bash
   python -m src.main
   ```

### Frontend Setup

1. Navigate to the frontend directory:
   ```bash
   cd frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Set up environment variables:
   ```bash
   cp ../.frontend.env .env.local
   # Edit .env.local to set your actual values
   ```

4. Run the frontend:
   ```bash
   npm run dev
   ```

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Authenticate user and get JWT token
- `POST /api/auth/logout` - Logout user

### Todo Operations
- `GET /api/users/{user_id}/todos` - Get todos for a user
- `POST /api/users/{user_id}/todos` - Create a new todo for a user
- `PUT /api/users/{user_id}/todos/{todo_id}` - Update a user's todo
- `DELETE /api/users/{user_id}/todos/{todo_id}` - Delete a user's todo

## Security Features

- All API endpoints require valid JWT tokens
- User ID in JWT is enforced against URL path user_id
- Unauthorized requests return 401 responses
- Users cannot access or modify another user's tasks