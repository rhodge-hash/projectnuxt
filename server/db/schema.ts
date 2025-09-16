import { sqliteTable, text, integer } from 'drizzle-orm/sqlite-core';

export const users = sqliteTable('users', {
  id: integer('id').primaryKey({ autoIncrement: true }),
  email: text('email'),
  walletAddress: text('wallet_address'),
  authProvider: text('auth_provider').notNull(),
  createdAt: text('created_at').default(new Date().toISOString()).notNull(),
});

export const engagementEvents = sqliteTable('engagement_events', {
  id: integer('id').primaryKey({ autoIncrement: true }),
  userId: integer('user_id').references(() => users.id),
  eventName: text('event_name').notNull(),
  createdAt: text('created_at').default(new Date().toISOString()).notNull(),
});
