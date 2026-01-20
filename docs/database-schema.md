# Database Schema

This document outlines the database schema for the TinyLink project using Drizzle ORM.

## Overview

The database uses PostgreSQL hosted on Neon. All schemas are defined in `db/schema.ts`.

## Tables

### users
```typescript
// Note: User data is primarily managed by Clerk
// We may store additional user preferences here
```

### links
```typescript
// Main table for shortened links
export const links = table("links", {
  id: serial("id").primaryKey(),
  originalUrl: text("original_url").notNull(),
  shortSlug: varchar("short_slug", { length: 10 }).notNull().unique(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  userId: varchar("user_id").references(() => users.id), // Clerk user ID
  clicks: integer("clicks").default(0).notNull(),
  expiresAt: timestamp("expires_at"),
  isActive: boolean("is_active").default(true).notNull(),
});
```

### link_analytics
```typescript
// Analytics data for link clicks
export const linkAnalytics = table("link_analytics", {
  id: serial("id").primaryKey(),
  linkId: integer("link_id").references(() => links.id).notNull(),
  clickedAt: timestamp("clicked_at").defaultNow().notNull(),
  ipAddress: varchar("ip_address", { length: 45 }), // Support IPv4 and IPv6
  userAgent: text("user_agent"),
  referrer: text("referrer"),
  country: varchar("country", { length: 2 }),
});
```

## Relations

```typescript
export const linksRelations = relations(links, ({ one, many }) => ({
  user: one(users, {
    fields: [links.userId],
    references: [users.id],
  }),
  analytics: many(linkAnalytics),
}));

export const linkAnalyticsRelations = relations(linkAnalytics, ({ one }) => ({
  link: one(links, {
    fields: [linkAnalytics.linkId],
    references: [links.id],
  }),
}));
```

## Indexes

- `links.short_slug` - Unique index for fast lookups
- `links.user_id` - Index for user-specific queries
- `link_analytics.link_id` - Index for analytics queries
- `link_analytics.clicked_at` - Index for time-based analytics

## Migrations

To create and run migrations:

```bash
# Generate migration from schema changes
npx drizzle-kit generate

# Push migration to database
npx drizzle-kit push
```

## Query Examples

### Creating a link
```typescript
await db.insert(links).values({
  originalUrl: "https://example.com",
  shortSlug: generateSlug(),
  userId: user.id,
});
```

### Getting user links
```typescript
const userLinks = await db
  .select()
  .from(links)
  .where(eq(links.userId, userId))
  .orderBy(desc(links.createdAt));
```

### Recording analytics
```typescript
await db.insert(linkAnalytics).values({
  linkId: link.id,
  ipAddress: req.ip,
  userAgent: req.headers['user-agent'],
  referrer: req.headers.referer,
});
```