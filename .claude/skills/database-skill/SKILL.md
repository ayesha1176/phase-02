---
name: database-skill
description: Design, manage, and evolve databases with clean schemas, migrations, and table creation. Use for backend and data-driven applications.
---

# Database Design & Migration

## Instructions

1. **Schema design**
   - Identify entities and relationships
   - Apply normalization (1NF–3NF)
   - Choose appropriate data types
   - Define primary and foreign keys

2. **Table creation**
   - Write clear and consistent CREATE TABLE statements
   - Enforce constraints (NOT NULL, UNIQUE, CHECK)
   - Use indexes for performance
   - Follow naming conventions

3. **Migrations**
   - Create forward and rollback migrations
   - Version database changes
   - Avoid destructive changes without backups
   - Ensure migrations are idempotent

## Best Practices
- Keep schemas simple and readable
- Avoid over-normalization
- Always use migrations instead of manual changes
- Test migrations in staging before production
- Document schema changes clearly

## Example Structure
```sql
-- Create users table
CREATE TABLE users (
  id SERIAL PRIMARY KEY,
  email VARCHAR(255) UNIQUE NOT NULL,
  password_hash TEXT NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Migration example
ALTER TABLE users
ADD COLUMN is_active BOOLEAN DEFAULT true;
