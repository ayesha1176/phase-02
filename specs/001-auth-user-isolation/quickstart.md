# Quickstart Guide: Authentication & User Isolation

## Setup Instructions

1. **Environment Variables**:
   ```bash
   # Backend
   export BETTER_AUTH_SECRET="your-super-secret-jwt-key-here"
   export DATABASE_URL="postgresql://username:password@localhost:5432/todo_db"

   # Frontend
   export NEXT_PUBLIC_BETTER_AUTH_URL="http://localhost:8000"
   ```

2. **Install Dependencies**:
   ```bash
   # Backend
   pip install fastapi uvicorn sqlmodel python-multipart

   # Frontend
   npm install @better-auth/react @better-auth/next-js
   ```

## Running the Application

1. **Start the Backend**:
   ```bash
   cd backend
   uvicorn src.main:app --reload --port 8000
   ```

2. **Start the Frontend**:
   ```bash
   cd frontend
   npm run dev
   ```

## Testing Authentication Flow

1. **Register a new user**:
   ```bash
   curl -X POST http://localhost:8000/api/auth/register \
     -H "Content-Type: application/json" \
     -d '{"email": "test@example.com", "password": "securePassword123", "name": "Test User"}'
   ```

2. **Login to get JWT token**:
   ```bash
   curl -X POST http://localhost:8000/api/auth/login \
     -H "Content-Type: application/json" \
     -d '{"email": "test@example.com", "password": "securePassword123"}'
   ```

3. **Access protected endpoint**:
   ```bash
   TOKEN="your-jwt-token-from-login"
   curl -X GET http://localhost:8000/api/users/user-id-here/todos \
     -H "Authorization: Bearer $TOKEN"
   ```

## Expected Test Results

- Users can register and receive success confirmation
- Users can login and receive valid JWT tokens
- API requests without tokens return 401 Unauthorized
- Users can only access their own todo data
- Attempts to access other users' data return 403 Forbidden