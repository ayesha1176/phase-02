# Research: Authentication & User Isolation

## Decision: Better Auth Integration Approach
**Rationale**: Better Auth provides a complete authentication solution with built-in JWT support that integrates well with Next.js App Router. It handles user registration, login, password reset, and session management out-of-the-box while allowing customization for JWT token content.

**Alternatives considered**:
- Custom JWT implementation with bcrypt password hashing
- Third-party providers like Auth0 or Firebase Auth
- Simple session-based authentication

## Decision: JWT Token Structure
**Rationale**: JWT tokens will contain user ID and email as required by the spec. The token will include standard claims like expiration time (exp) and issued-at time (iat). Using HS256 algorithm with a strong secret stored in environment variables.

**Alternatives considered**:
- Storing additional user information in JWT payload (rejected to keep tokens lightweight)
- Using asymmetric encryption (overkill for this application size)

## Decision: FastAPI Authentication Dependency
**Rationale**: FastAPI's dependency injection system provides a clean way to handle JWT verification. Creating a dependency that extracts and validates the JWT from the Authorization header ensures all protected endpoints can easily enforce authentication.

**Alternatives considered**:
- Middleware approach (less flexible for optional authentication endpoints)
- Decorator pattern (more verbose than dependencies)

## Decision: User Data Isolation Method
**Rationale**: Implementing a decorator/dependency that compares the user ID in the JWT with the user ID in the URL path ensures that users can only access their own data. This provides an additional security layer beyond just authentication.

**Alternatives considered**:
- Checking user ownership in each service method (repetitive and error-prone)
- Database-level row-level security (unnecessary complexity for this use case)

## Decision: Frontend API Client Architecture
**Rationale**: Creating a centralized API client module that automatically attaches the JWT token to all requests provides a clean separation of concerns. The client will handle 401 responses globally to redirect users to login when authentication fails.

**Alternatives considered**:
- Attaching tokens manually in each API call (error-prone)
- Multiple API clients for different parts of the application (inconsistent behavior)

## Decision: Database Schema Design
**Rationale**: Using SQLModel for database modeling provides compatibility with both SQLAlchemy and Pydantic. The User model will have a one-to-many relationship with Todo items, ensuring data isolation at the database level as well.

**Alternatives considered**:
- Pure SQLAlchemy ORM (loses Pydantic validation benefits)
- Prisma ORM (not compatible with Python/FastAPI ecosystem)

## Decision: Neon PostgreSQL Connection
**Rationale**: Neon's serverless PostgreSQL provides automatic scaling and connection pooling, which is ideal for a todo application with varying user load. The serverless nature means we only pay for what we use.

**Alternatives considered**:
- Traditional PostgreSQL instance (fixed costs regardless of usage)
- SQLite for simplicity (not suitable for multi-user production application)