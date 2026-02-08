# Quickstart Guide: Frontend & Full-Stack Integration

## Overview
This guide provides the essential steps to set up and start developing the responsive frontend application with full-stack integration.

## Prerequisites
- Node.js v18.x or higher
- npm or yarn package manager
- Git version control
- Access to backend API endpoints
- A code editor (VS Code recommended)

## Environment Setup

### 1. Clone the Repository
```bash
git clone <repository-url>
cd <project-root>
```

### 2. Install Dependencies
```bash
# Navigate to frontend directory
cd frontend

# Install dependencies using npm
npm install

# Or using yarn
yarn install
```

### 3. Configure Environment Variables
Create a `.env.local` file in the frontend directory with the following variables:

```env
NEXT_PUBLIC_API_BASE_URL=http://localhost:8000/api
NEXT_PUBLIC_WS_BASE_URL=ws://localhost:8000/ws
NEXT_PUBLIC_APP_NAME=Frontend Application
NEXT_PUBLIC_SENTRY_DSN=<if-using-sentry>
```

## Development Server

### Start Development Server
```bash
# From the frontend directory
npm run dev

# Or with yarn
yarn dev
```

The application will be available at `http://localhost:3000`

## Project Structure

```
frontend/
├── src/
│   ├── app/                 # Next.js App Router pages
│   │   ├── (auth)/          # Authentication-related pages
│   │   ├── dashboard/       # Dashboard pages
│   │   ├── api/             # API route handlers
│   │   └── globals.css      # Global styles
│   ├── components/          # Reusable UI components
│   │   ├── ui/              # Base components (buttons, cards, etc.)
│   │   ├── forms/           # Form components
│   │   ├── layout/          # Layout components
│   │   └── theme/           # Theme provider and toggle
│   ├── lib/                 # Utility functions and constants
│   ├── hooks/               # Custom React hooks
│   ├── services/            # API clients and data fetching
│   │   ├── api-client.ts    # Main API client
│   │   ├── auth.ts          # Authentication services
│   │   └── cache.ts         # Client-side caching implementation
│   └── types/               # TypeScript type definitions
├── public/                  # Static assets
├── tests/                   # Test files
```

## Key Commands

### Development
```bash
npm run dev          # Start development server
npm run build        # Build production version
npm run start        # Start production server
npm run lint         # Run linter
npm run type-check   # Run TypeScript type checking
```

### Testing
```bash
npm run test         # Run all tests
npm run test:watch   # Run tests in watch mode
npm run test:coverage # Run tests with coverage report
```

## Core Concepts

### 1. API Integration
All API calls should go through the service layer:

```typescript
// Example API call
import { apiClient } from '@/services/api-client';

const response = await apiClient.get('/resources');
```

### 2. Client-Side Caching
API responses are automatically cached for 5 minutes using React Query:

```typescript
// Example with automatic caching
import { useQuery } from '@tanstack/react-query';

const { data, isLoading, error } = useQuery({
  queryKey: ['resources'],
  queryFn: () => apiClient.get('/resources'),
  staleTime: 5 * 60 * 1000, // 5 minutes
});
```

### 3. Authentication
Secure authentication is handled via the auth service:

```typescript
// Example login
import { authService } from '@/services/auth';

const result = await authService.login({ email, password });
```

### 4. Theming
Theme switching is managed globally:

```typescript
// Example theme toggle
import { useTheme } from 'next-themes';

const { theme, setTheme } = useTheme();
```

## Running Tests

### Unit Tests
```bash
npm run test:unit
```

### Component Tests
```bash
npm run test:components
```

### End-to-End Tests
```bash
# Start the application
npm run dev

# In a separate terminal, run E2E tests
npm run test:e2e
```

## Building for Production

```bash
# Build the application
npm run build

# Start production server
npm start
```

## Troubleshooting

### Common Issues
- **Port already in use**: Change port with `PORT=3001 npm run dev`
- **Dependency conflicts**: Run `npm install` again to reinstall
- **TypeScript errors**: Run `npm run type-check` for detailed errors

### API Connection Issues
- Verify backend is running at configured URL
- Check network connectivity
- Verify authentication tokens are properly configured

## Next Steps
1. Review the API contracts in `specs/003-frontend-fullstack/contracts/api-contracts.yaml`
2. Check out existing components in `src/components/`
3. Familiarize yourself with the data model in `specs/003-frontend-fullstack/data-model.md`
4. Look at existing tests in the `tests/` directory