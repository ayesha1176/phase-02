import { betterAuth } from "better-auth";

export const auth = betterAuth({
  secret: process.env.BETTER_AUTH_SECRET || "your-super-secret-jwt-key-here",
  database: {
    provider: "sqlite",
    url: "file:./db.sqlite",
  },
  // JWT configuration
  jwt: {
    expiresIn: "1h",
  },
  // Define token payload to include user ID and email
  emailAndPassword: {
    enabled: true,
  },
});