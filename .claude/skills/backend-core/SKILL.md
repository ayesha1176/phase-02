---
name: backend-core
description: Design and implement backend routes, handle requests/responses, and connect databases. Use for API and server-side development.
---

# Backend Core Development

## Instructions

1. **Route handling**
   - Define RESTful routes (GET, POST, PUT, DELETE)
   - Use clear and consistent URL structures
   - Separate routes by feature or module

2. **Request & response management**
   - Validate incoming request data
   - Handle headers, params, query strings, and body
   - Return proper HTTP status codes
   - Send consistent JSON responses

3. **Database connection**
   - Establish secure DB connections
   - Use environment variables for credentials
   - Handle connection errors gracefully
   - Perform CRUD operations efficiently

4. **Error handling**
   - Centralized error middleware
   - Meaningful error messages
   - Avoid leaking sensitive information

## Best Practices
- Follow REST API conventions
- Keep controllers thin and logic modular
- Always validate and sanitize inputs
- Use async/await for non-blocking operations
- Close DB connections properly

## Example Structure
```js
// routes/user.routes.js
import express from "express";
import { createUser, getUsers } from "../controllers/user.controller.js";

const router = express.Router();

router.post("/users", createUser);
router.get("/users", getUsers);

export default router;
