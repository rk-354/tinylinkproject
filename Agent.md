
# Agent Instructions for TinyLink Project

## 🚨 CRITICAL: ALWAYS Read /docs Instruction Files First

**Before generating ANY code, you MUST read all relevant individual instruction files within the `/docs` directory.**

These files contain essential standards, architectural decisions, and coding conventions that MUST be followed. Failing to consult these documents may result in code that does not meet project requirements or violates established practices.

- Always check for a related instruction file in `/docs` (e.g., `database-schema.md`, `ui-components.md`, `authentication.md`, etc.) before starting any implementation.
- If you are unsure which file is relevant, review the `/docs` directory contents and consult with the team if needed.
- Document in your process which `/docs` files you referenced for traceability.

---

ALWAYS refer to relevant .md file  BEFORE generating any code


For detailed guidelines on specific topics, refer to the modular documentation in the `/docs` directory.

- [UI Component Usage](docs/ui-components.md)
- [Authentication Coding Standards](docs/auth-coding-standards.md)

This document provides comprehensive guidelines for AI agents (LLMs) working on the TinyLink project. These instructions ensure consistency, best practices, and adherence to the project's coding standards, architecture, and conventions.

## Project Overview

TinyLink is a URL shortening service built with modern web technologies. It allows users to create short links from long URLs, track analytics, and manage their links through a user-friendly dashboard.

### Key Features
- User authentication via Clerk
- URL shortening and redirection
- Link analytics and statistics
- User dashboard for link management
- Responsive design with Tailwind CSS

## Tech Stack

- **Framework**: Next.js 16 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS v4
- **UI Components**: shadcn/ui with Radix UI primitives
- **Authentication**: Clerk
- **Database**: PostgreSQL (Neon)
- **ORM**: Drizzle ORM
- **Deployment**: Vercel (recommended)

## Coding Standards

### TypeScript
- Use strict TypeScript configuration
- Define interfaces for all data structures
- Use type inference where possible, but be explicit for complex types
- Avoid `any` type; use `unknown` or proper unions instead

### React/Next.js
- Use functional components with hooks
- Prefer server components where possible
- Use client components only when necessary (e.g., for interactivity)
- Follow Next.js App Router conventions
- Use proper loading and error boundaries

### File Naming
- Components: PascalCase (e.g., `UrlShortener.tsx`)
- Utilities: camelCase (e.g., `generateSlug.ts`)
- Pages: kebab-case for dynamic routes (e.g., `[slug].tsx`)
- Database: snake_case for table/column names

### Code Style
- Use ESLint and follow the configured rules
- Maximum line length: 100 characters
- Use single quotes for strings
- Use semicolons
- Consistent spacing and indentation

## Database Guidelines

### Schema Design
- Use Drizzle ORM for all database operations
- Define schemas in `db/schema.ts`
- Use appropriate data types and constraints
- Implement proper relationships and foreign keys

### Migrations
- Use Drizzle Kit for migrations
- Run `drizzle-kit generate` to create migrations
- Run `drizzle-kit push` to apply to database
- Never modify migration files manually

### Queries
- Use prepared statements for security
- Implement proper error handling
- Use transactions for multi-step operations
- Optimize queries for performance

## Authentication

### Clerk Integration
- Always use `clerkMiddleware()` in `proxy.ts`
- Wrap app with `<ClerkProvider>` in `app/layout.tsx`
- Use Clerk hooks for client-side auth checks
- Use `auth()` from `@clerk/nextjs/server` for server-side auth

### User Data
- Store user-specific data with Clerk user IDs
- Implement proper authorization checks
- Handle anonymous users appropriately

## File Structure

```
tinylinkproject/
├── app/                    # Next.js App Router pages
│   ├── (auth)/            # Auth-related pages
│   ├── dashboard/         # User dashboard
│   ├── api/               # API routes
│   └── layout.tsx         # Root layout
├── components/            # Reusable UI components
│   ├── ui/               # shadcn/ui components
│   └── ...
├── db/                    # Database related files
│   ├── schema.ts         # Drizzle schema
│   └── ...
├── lib/                   # Utility functions
├── docs/                  # Documentation
├── public/                # Static assets
├── .env.local             # Environment variables
├── proxy.ts               # Clerk middleware
└── ...
```

## Environment Variables

Required environment variables (store in `.env.local`):

```
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=your_clerk_publishable_key
CLERK_SECRET_KEY=your_clerk_secret_key
DATABASE_URL=your_neon_database_url
```

## API Design

### RESTful Conventions
- Use RESTful naming for API routes
- Implement proper HTTP status codes
- Use JSON for request/response bodies
- Implement rate limiting and validation

### Error Handling
- Use consistent error response format
- Log errors appropriately
- Provide meaningful error messages to users

## Security Best Practices

- Validate all user inputs
- Use HTTPS in production
- Implement CSRF protection
- Sanitize database queries
- Use secure headers (CSP, HSTS, etc.)

## Testing

- Write unit tests for utility functions
- Write integration tests for API routes
- Use proper test data and mocking
- Aim for good test coverage

## Deployment

- Deploy to Vercel for optimal Next.js support
- Use environment variables for configuration
- Implement proper logging and monitoring
- Use CDN for static assets

## Development Workflow

1. Create a feature branch from `main`
2. Implement changes following these guidelines
3. Run `npm run lint` and fix any issues
4. Run `npm run build` to ensure no build errors
5. Test functionality thoroughly
6. Create a pull request with detailed description
7. Wait for code review and approval

## AI Agent Responsibilities

When working on this project, AI agents must:

1. **Follow all coding standards** outlined above
2. **Maintain consistency** with existing codebase
3. **Implement proper error handling** and validation
4. **Use TypeScript** correctly and avoid type errors
5. **Test changes** before committing
6. **Document code** with clear comments when necessary
7. **Follow security best practices**
8. **Use the correct file structure** and naming conventions

## Reference Documents

For detailed information on specific topics, refer to the following documents in the `/docs` directory:

- [Database Schema](./docs/database-schema.md)
- [API Reference](./docs/api-reference.md)
- [Component Guidelines](./docs/components.md)
- [Authentication Flow](./docs/authentication.md)

---

*Last updated: January 20, 2026*