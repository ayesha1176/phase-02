---
id: 1
title: "Update CLAUDE.md with Project Requirements"
stage: "general"
date_iso: "2026-01-21"
surface: "agent"
model: "claude-sonnet-4-5-20250929"
feature: "none"
branch: "master"
user: "user"
command: "update-claude-md"
labels: ["documentation", "configuration", "project-setup"]
links:
  spec: null
  ticket: null
  adr: null
  pr: null
files_yaml:
  - "C:\\phase-2\\CLAUDE.md"
tests_yaml: []
---

# Update CLAUDE.md with Project Requirements

## Summary
Updated the CLAUDE.md file to reflect the project requirements for transforming a console application into a modern multi-user web application with persistent storage. Added information about the technology stack and agent usage as specified.

## Details
- Added Project Requirements section with technology stack information
- Specified frontend (Next.js 16+), backend (FastAPI), ORM (SQLModel), database (Neon Serverless PostgreSQL), and authentication (Better Auth)
- Defined agent usage: Auth Agent, Frontend Agent, DB Agent, and Backend Agent
- Included detailed explanation of Better Auth JWT implementation workflow

## Prompt Text
```
Update the claude.md file based on my project requirements. In this file:

Use Auth Agent for authentication
Use Frontend Agent for frontend development (e.g., Next.js)
Use DB Agent for database design and operations
Use Backend Agent for FastAPI development
Below are my project requirements:

Basic Level Functionality
Objective: Using Claude Code and Spec-Kit Plus transform the console app into a modern multi-user web application with persistent storage.
💡Development Approach: Use the Agentic Dev Stack workflow: Write spec → Generate plan → Break into tasks → Implement via Claude Code. No manual coding allowed. We will review the process, prompts, and iterations to judge each phase and project.
Requirements
Implement all 5 Basic Level features as a web application
Create RESTful API endpoints
Build responsive frontend interface
Store data in Neon Serverless PostgreSQL database
Authentication – Implement user signup/signin using Better Auth
Technology Stack
Layer
Technology
Frontend
Next.js 16+ (App Router)
Backend
Python FastAPI
ORM
SQLModel
Database
Neon Serverless PostgreSQL
Spec-Driven
Claude Code + Spec-Kit Plus
Authentication
Better Auth

Better Auth can be configured to issue JWT (JSON Web Token) tokens when users log in. These tokens are self-contained credentials that include user information and can be verified by any service that knows the secret key.
How It Works
User logs in on Frontend → Better Auth creates a session and issues a JWT token
Frontend makes API call → Includes the JWT token in the Authorization: Bearer <token> header
Backend receives request → Extracts token from header, verifies signature using shared secret
Backend identifies user → Decodes token to get user ID, email, etc. and matches it with the user ID in the URL
Backend filters data → Returns only tasks belonging to that user
```

## Response Text
Successfully updated the CLAUDE.md file to include the project requirements, technology stack information, agent usage guidelines, and detailed explanation of the Better Auth JWT implementation workflow.

## Outcome
The CLAUDE.md file now contains all the necessary information about the project requirements and technology stack for the team to reference during development.