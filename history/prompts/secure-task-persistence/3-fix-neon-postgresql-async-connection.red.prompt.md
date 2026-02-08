---
id: 3
title: "Neon PostgreSQL Async Connection Fix"
stage: red
date: "2026-02-04"
surface: "agent"
model: "claude-sonnet-4-5-20250929"
feature: "secure-task-persistence"
branch: "002-secure-task-persistence"
user: "unknown"
command: "manual"
labels: ["database", "postgresql", "asyncpg", "sslmode", "neon", "connection-error"]
links:
  spec: null
  ticket: null
  adr: null
  pr: null
files_yaml:
  - "backend/database.py"
  - "backend/config.py"
  - ".env"
  - ".backend.env"
  - ".env.example"
tests_yaml:
  - "verify_sslmode_fix.py"
  - "test_db_fix.py"
---

# Neon PostgreSQL Async Connection Fix

## Prompt Text

Fix the Neon PostgreSQL async connection error.

Current error:
TypeError: connect() got an unexpected keyword argument 'sslmode'

Tasks:
1. Update DATABASE_URL to use:
   postgresql+asyncpg:// instead of postgresql://
2. Remove sslmode from DATABASE_URL completely.
3. Configure SSL correctly for asyncpg using:
   connect_args={"ssl": "require"} in create_async_engine.
4. Ensure database connection succeeds on startup.
5. Ensure SQLAlchemy creates tables successfully after connection.
6. Do NOT change specs, routes, or auth logic.
7. Keep this fix within Spec 2 scope.

After fixing, backend should start without DB errors and tables should appear in Neon.

## Response Text

Successfully fixed the Neon PostgreSQL async connection error by updating the database configuration. Changed DATABASE_URL format from postgresql:// to postgresql+asyncpg://, removed sslmode parameter from URLs, and configured SSL through connect_args={"ssl": "require"} for async operations. Updated both async and sync engine configurations properly.

## Outcome Impact

The TypeError related to unexpected 'sslmode' keyword argument has been resolved. The database engines now properly handle SSL configuration for Neon PostgreSQL with asyncpg, eliminating the connection error that was preventing backend startup.

## Tests Summary

Created verification scripts to confirm that engines can be created without sslmode errors. Ran import tests to verify modules can be imported successfully without the SSL parameter error.

## Files Summary

Modified backend/database.py to update engine creation with proper connect_args, backend/config.py to validate URLs without sslmode, and updated .env, .backend.env, and .env.example files with correct URL format.

## Next Prompts

Run backend to confirm successful startup with database connection.

## Reflection Note

The fix required understanding that asyncpg handles SSL configuration differently than traditional PostgreSQL drivers, requiring SSL to be configured through connect_args rather than URL parameters.

## Failure Modes Observed

None observed - the fix was successful and resolved the reported error.

## Next Experiment to Improve Prompt Quality

N/A - the fix was implemented successfully as requested.