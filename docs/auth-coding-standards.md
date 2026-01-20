# Authentication Coding Standards

This document summarizes the authentication coding standards for the TinyLink project, ensuring secure and consistent implementation using Clerk.

## General Principles
- Use Clerk for all authentication and user management.
- Never commit real API keys or secrets to version control.
- Protect all sensitive routes and data using Clerk's server/client APIs.

## Environment Setup
- Store Clerk keys in environment variables (`.env.local` for development).
- Reference keys as `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY` and `CLERK_SECRET_KEY`.

## Middleware
- Use `clerkMiddleware` in `proxy.ts` to protect routes and APIs.
- Configure the matcher to exclude static assets and include all app/api routes.

## App Structure
- Wrap the app in `ClerkProvider` in `app/layout.tsx`.
- Use route groups and layouts to protect dashboard and other private areas.

## Server-Side Auth
- Use `auth()` from `@clerk/nextjs/server` to check authentication in server components and API routes.
- Redirect unauthenticated users to `/sign-in` or `/` as appropriate.
- Example:
  ```typescript
  const { userId } = await auth();
  if (!userId) redirect('/sign-in');
  ```

## Client-Side Auth
- Use Clerk components (`SignInButton`, `SignUpButton`, `UserButton`, etc.) for authentication UI.
- Use `useUser` and `useAuth` hooks to access user/session info.
- Always check for user presence before rendering protected content.

## User Data
- Link application data to Clerk user IDs.
- Access user info via Clerk client/server APIs.

## Security Best Practices
- Validate user permissions on all protected routes.
- Use Clerk's built-in security and session management features.
- Encrypt sensitive data and implement access controls.

## Error Handling
- Handle authentication errors gracefully and log them.
- Redirect unauthenticated users with proper `redirect_url` parameters.

## Testing
- Use Clerk's testing utilities to mock authentication in tests.
- Write integration tests for protected routes and user flows.

For detailed implementation examples, see [authentication.md](authentication.md).
