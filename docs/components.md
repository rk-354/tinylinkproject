# Component Guidelines

This document outlines the guidelines for creating and using components in the TinyLink project.

## UI Library

We use shadcn/ui built on top of Radix UI primitives and styled with Tailwind CSS.

### Installing Components

```bash
npx shadcn@latest add [component-name]
```

Common components: Button, Input, Card, Dialog, Toast, etc.

## Component Structure

### File Organization
```
components/
├── ui/                 # shadcn/ui components (auto-generated)
├── forms/             # Form-related components
├── layout/            # Layout components
├── dashboard/         # Dashboard-specific components
└── ...
```

### Naming Convention
- PascalCase for component files: `UrlShortener.tsx`
- camelCase for utility functions: `formatUrl.ts`
- Use descriptive names that indicate purpose

## Component Patterns

### Functional Components
```typescript
interface UrlShortenerProps {
  onSubmit: (url: string) => void;
  isLoading?: boolean;
}

export function UrlShortener({ onSubmit, isLoading }: UrlShortenerProps) {
  const [url, setUrl] = useState('');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    onSubmit(url);
  };

  return (
    <form onSubmit={handleSubmit}>
      <Input
        value={url}
        onChange={(e) => setUrl(e.target.value)}
        placeholder="Enter your URL"
      />
      <Button type="submit" disabled={isLoading}>
        {isLoading ? 'Shortening...' : 'Shorten URL'}
      </Button>
    </form>
  );
}
```

### Server Components (Preferred)
```typescript
import { auth } from '@clerk/nextjs/server';
import { db } from '@/lib/db';
import { LinkCard } from './link-card';

export default async function Dashboard() {
  const { userId } = await auth();

  if (!userId) {
    return <div>Please sign in</div>;
  }

  const links = await db
    .select()
    .from(linksTable)
    .where(eq(linksTable.userId, userId));

  return (
    <div className="grid gap-4">
      {links.map((link) => (
        <LinkCard key={link.id} link={link} />
      ))}
    </div>
  );
}
```

## Props and Types

### Interface Definitions
```typescript
interface Link {
  id: number;
  originalUrl: string;
  shortSlug: string;
  clicks: number;
  createdAt: Date;
  isActive: boolean;
}

interface LinkCardProps {
  link: Link;
  onDelete?: (id: number) => void;
  showAnalytics?: boolean;
}
```

### Default Props
```typescript
interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'danger';
  size?: 'sm' | 'md' | 'lg';
  loading?: boolean;
}

export function Button({
  variant = 'primary',
  size = 'md',
  loading = false,
  children,
  ...props
}: ButtonProps) {
  // Implementation
}
```

## Styling Guidelines

### Tailwind Classes
- Use utility-first approach
- Follow consistent spacing scale
- Use semantic color names
- Implement dark mode support

### Responsive Design
```typescript
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
  {/* Content */}
</div>
```

### Custom Styles
For complex styles, use CSS modules or Tailwind's `@apply` directive sparingly.

## State Management

### Local State
Use `useState` for component-specific state.

### Server State
Use server components and API routes for data fetching.

### Global State
Minimize global state; prefer prop drilling or context for shared state.

## Performance Considerations

### Code Splitting
```typescript
const AnalyticsModal = dynamic(() => import('./analytics-modal'), {
  loading: () => <div>Loading...</div>,
});
```

### Memoization
```typescript
export const LinkCard = memo(function LinkCard({ link }: LinkCardProps) {
  // Implementation
});
```

### Image Optimization
```typescript
import Image from 'next/image';

<Image
  src={link.thumbnail}
  alt={link.title}
  width={300}
  height={200}
  className="rounded-lg"
/>
```

## Accessibility

### ARIA Labels
```typescript
<Button aria-label="Delete link">
  <TrashIcon />
</Button>
```

### Keyboard Navigation
Ensure all interactive elements are keyboard accessible.

### Screen Readers
Use semantic HTML and proper labeling.

## Testing Components

### Unit Tests
```typescript
import { render, screen } from '@testing-library/react';
import { UrlShortener } from './url-shortener';

test('renders input and button', () => {
  render(<UrlShortener onSubmit={() => {}} />);
  expect(screen.getByPlaceholderText('Enter your URL')).toBeInTheDocument();
  expect(screen.getByRole('button')).toBeInTheDocument();
});
```

### Integration Tests
Test component interactions and data flow.

## Component Documentation

Use JSDoc comments for complex components:

```typescript
/**
 * A card component for displaying link information
 * @param link - The link object to display
 * @param onDelete - Callback when delete button is clicked
 */
export function LinkCard({ link, onDelete }: LinkCardProps) {
  // Implementation
}
```