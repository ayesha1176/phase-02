# Data Model: Frontend & Full-Stack Integration

## Overview
This document defines the data structures and relationships that will be used in the frontend application for the Frontend & Full-Stack Integration feature. The data model is derived from the functional requirements in the feature specification.

## Core Entities

### 1. User Session
**Description**: Represents an authenticated user's session state and permissions

**Fields**:
- `id`: Unique identifier for the session (string)
- `userId`: Reference to the user account (string)
- `token`: Authentication token (string)
- `expiresAt`: Expiration timestamp (Date)
- `permissions`: Array of user permissions (string[])
- `createdAt`: Session creation time (Date)
- `lastActiveAt`: Last activity timestamp (Date)

**Validation Rules**:
- `token` must be present and not empty
- `expiresAt` must be in the future
- `userId` must reference a valid user

**State Transitions**:
- `active` → `expired` when token expires
- `active` → `invalid` when token is revoked
- `inactive` → `active` on successful authentication

### 2. UI State
**Description**: Stores application-level state including theme preferences, cached data, and loading states

**Fields**:
- `theme`: Current theme (enum: 'light' | 'dark')
- `isLoading`: Global loading indicator (boolean)
- `cachedData`: Object containing cached API responses (Record<string, any>)
- `cacheTimestamps`: Timestamps for cached data (Record<string, Date>)
- `errorState`: Current error state (object | null)
- `userPreferences`: User-specific settings (object)

**Validation Rules**:
- `theme` must be either 'light' or 'dark'
- `cachedData` and `cacheTimestamps` keys must match
- Cache entries older than 5 minutes should be refreshed

**State Transitions**:
- `loading: false` → `loading: true` when data is requested
- `loading: true` → `loading: false` when data is received or error occurs
- `theme: 'light'` ↔ `theme: 'dark'` when user toggles theme

### 3. Service Response
**Description**: Structure for API responses from backend services

**Fields**:
- `data`: The actual response data (any)
- `success`: Whether the request succeeded (boolean)
- `message`: Optional message string (string | null)
- `error`: Error details if request failed (object | null)
- `timestamp`: Response timestamp (Date)
- `requestId`: Unique identifier for the request (string)

**Validation Rules**:
- If `success` is false, `error` must be present
- If `success` is true, `data` must be present
- `requestId` must be unique within reasonable timeframe

**State Transitions**:
- `success: null` → `success: true/false` when request completes

## Data Relationships

### Session and UI State Relationship
- UI State stores the current session context
- Theme preferences are persisted per user session
- Cached data may be user-specific

### Service Response Integration
- Service responses update UI State
- Successful responses update cachedData in UI State
- Error responses update errorState in UI State

## Frontend-Specific Considerations

### Client-Side Caching
- Cache entries expire after 5 minutes as per functional requirement
- Cache keys follow format: `{endpoint}_{params_hash}`
- Cached responses maintain their original structure

### State Management Flow
1. User initiates action
2. Service call made to backend
3. UI State updated with loading indicator
4. Service Response received
5. UI State updated with response data/error
6. Loading indicator removed
7. Data cached with timestamp

## API Integration Points

### Authentication Endpoints
- Login: Creates new User Session
- Logout: Invalidates current User Session
- Refresh: Updates token in existing User Session

### CRUD Operation Endpoints
- All operations return Service Response structure
- UI State manages loading states during operations
- Successful operations update cached data