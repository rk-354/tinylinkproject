
import { pgTable, serial, varchar, text, timestamp } from 'drizzle-orm/pg-core';

export const links = pgTable('links', {
	id: serial('id').primaryKey(),
	clerkUserId: varchar('clerk_user_id', { length: 128 }).notNull(),
	shortcode: varchar('shortcode', { length: 32 }).notNull().unique(),
	url: text('url').notNull(),
	createdAt: timestamp('created_at', { withTimezone: true }).notNull().defaultNow(),
	updatedAt: timestamp('updated_at', { withTimezone: true }).notNull().defaultNow(),
});
