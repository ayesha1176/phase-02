---
name: auth-skill
description: Design and implement secure authentication systems including signup, signin, password hashing, JWT tokens, and Better Auth integration. Use for backend and full-stack applications.
---

# Authentication Skill

## Instructions

1. **User Signup**
   - Validate user input (email, password, username)
   - Enforce strong password rules
   - Prevent duplicate accounts
   - Hash passwords before storing

2. **User Signin**
   - Verify credentials securely
   - Compare hashed passwords
   - Handle invalid login attempts safely
   - Return authenticated session or token

3. **Password Security**
   - Use industry-standard hashing (bcrypt, argon2)
   - Apply proper salting
   - Never store plain-text passwords
   - Support password reset flows

4. **JWT Authentication**
   - Generate access tokens on successful login
   - Include minimal, non-sensitive payload
   - Set expiration and refresh strategies
   - Validate and decode tokens on protected routes

5. **Better Auth Integration**
   - Configure Better Auth providers
   - Integrate signup and signin flows
   - Manage sessions and tokens via Better Auth
   - Support OAuth and email/password auth

## Best Practices
- Always hash passwords before storage
- Use HTTPS for all auth-related routes
- Keep JWT payload small and secure
- Rotate secrets and tokens regularly
- Return generic errors for auth failures
- Protect routes with middleware/guards

## Example Structure
```js
// Signup
const hashedPassword = await bcrypt.hash(password, 12);
await db.user.create({ email, password: hashedPassword });

// Signin
const isValid = await bcrypt.compare(password, user.password);

// JWT
const token = jwt.sign(
  { userId: user.id },
  process.env.JWT_SECRET,
  { expiresIn: "15m" }
);
