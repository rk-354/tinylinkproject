# Authentication Flow

This document describes the authentication implementation using Clerk in the TinyLink project.

## Overview

We use Clerk for authentication, providing secure user management, social logins, and session handling.

## Setup

### Environment Variables
```env
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=pk_test_...
CLERK_SECRET_KEY=sk_test_...
```

### Middleware
Located in `proxy.ts` at the project root:

```typescript
import { clerkMiddleware } from "@clerk/nextjs/server";

export default clerkMiddleware();

export const config = {
  matcher: [
    "/((?!_next|[^?]*\\.(?:html?|css|js(?!on)|jpe?g|webp|png|gif|svg|ttf|woff2?|ico|csv|docx?|xlsx?|zip|webmanifest)).*)",
    "/(api|trpc)(.*)",
  ],
};
```

### Root Layout
Wrap the app in `app/layout.tsx`:

```typescript
import { ClerkProvider } from '@clerk/nextjs';

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <ClerkProvider>
      <html lang="en">
        <body>{children}</body>
      </html>
    </ClerkProvider>
  );
}
```

## Client-Side Authentication

### Auth Components
```typescript
import {
  SignInButton,
  SignUpButton,
  SignedIn,
  SignedOut,
  UserButton,
} from '@clerk/nextjs';

export function Header() {
  return (
    <header>
      <SignedOut>
        <SignInButton mode="modal" />
        <SignUpButton mode="modal" />
      </SignedOut>
      <SignedIn>
        <UserButton />
      </SignedIn>
    </header>
  );
}
```

### Hooks
```typescript
import { useUser, useAuth } from '@clerk/nextjs';

export function Dashboard() {
  const { user } = useUser();
  const { signOut } = useAuth();

  if (!user) return <div>Loading...</div>;

  return (
    <div>
      <h1>Welcome, {user.firstName}!</h1>
      <button onClick={() => signOut()}>Sign Out</button>
    </div>
  );
}
```

## Server-Side Authentication

### API Routes
```typescript
import { auth } from '@clerk/nextjs/server';
import { NextResponse } from 'next/server';

export async function GET() {
  const { userId } = await auth();

  if (!userId) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  // User is authenticated, proceed with logic
  return NextResponse.json({ data: 'Protected data' });
}
```

### Server Components
```typescript
import { auth } from '@clerk/nextjs/server';
import { redirect } from 'next/navigation';

export default async function ProtectedPage() {
  const { userId } = await auth();

  if (!userId) {
    redirect('/sign-in');
  }

  return <div>Protected content</div>;
}
```

## User Data

### Storing User Data
Link user data with Clerk user IDs:

```typescript
// In database schema
userId: varchar("user_id").references(() => users.id), // Clerk user ID
```

### Accessing User Information
```typescript
// Server-side
const { userId } = await auth();
const user = await clerkClient.users.getUser(userId);

// Client-side
const { user } = useUser();
```

## Protected Routes

### App Router Protection
Create protected route groups:

```
app/
├── (auth)/
│   ├── sign-in/[[...sign-in]]/page.tsx
│   ├── sign-up/[[...sign-up]]/page.tsx
│   └── layout.tsx
├── (dashboard)/
│   ├── dashboard/page.tsx
│   └── layout.tsx
└── layout.tsx
```

### Route Guards
```typescript
// app/(dashboard)/layout.tsx
import { auth } from '@clerk/nextjs/server';
import { redirect } from 'next/navigation';

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { userId } = await auth();

  if (!userId) {
    redirect('/sign-in');
  }

  return <div>{children}</div>;
}
```

## Social Logins

Clerk supports various social providers. Configure in Clerk Dashboard:

- Google
- GitHub
- Twitter
- Facebook
- etc.

## Custom Sign-In/Sign-Up Pages

### Custom Pages
```typescript
// app/sign-in/[[...sign-in]]/page.tsx
import { SignIn } from '@clerk/nextjs';

export default function SignInPage() {
  return <SignIn />;
}
```

### Customization
```typescript
<SignIn
  appearance={{
    elements: {
      formButtonPrimary: 'bg-blue-500 hover:bg-blue-600',
    },
  }}
  routing="path"
  path="/sign-in"
/>
```

## Session Management

### Session Tokens
Clerk handles session tokens automatically. Access via:

```typescript
// Client-side
const { getToken } = useAuth();
const token = await getToken();

// Server-side
const { userId } = await auth();
```

### Session Expiry
Configure session duration in Clerk Dashboard (default: 7 days).

## Security Best Practices

### Environment Variables
- Never commit real keys to version control
- Use `.env.local` for development
- Set production keys in deployment platform

### API Security
- Validate user permissions on all protected routes
- Use Clerk's built-in security features
- Implement rate limiting

### Data Protection
- Encrypt sensitive user data
- Implement proper access controls
- Log security events

## Error Handling

### Auth Errors
```typescript
try {
  await auth();
} catch (error) {
  console.error('Auth error:', error);
  return NextResponse.json({ error: 'Authentication failed' }, { status: 401 });
}
```

### Redirects
Handle authentication redirects properly:

```typescript
import { redirect } from 'next/navigation';

if (!userId) {
  redirect('/sign-in?redirect_url=' + encodeURIComponent(request.url));
}
```

## Testing Authentication

### Mocking Auth
```typescript
// In tests
import { mockAuth } from '@clerk/nextjs/testing';

mockAuth({
  userId: 'test-user-id',
  user: { id: 'test-user-id', firstName: 'Test' },
});
```

### Integration Tests
Test protected routes and user flows end-to-end.