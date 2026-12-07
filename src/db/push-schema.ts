import { pgTable, uuid, integer, text, boolean, timestamp } from 'drizzle-orm/pg-core';
import { users } from './schema';
export const pushSubscriptions = pgTable('push_subscriptions', {
  id: uuid().primaryKey().defaultRandom(), userId: integer('user_id').notNull().references(() => users.id, { onDelete: 'cascade' }),
  endpoint: text().notNull().unique(), p256dh: text().notNull(), auth: text().notNull(),
  matches: boolean().notNull().default(true), news: boolean().notNull().default(true), reminders: boolean().notNull().default(true), general: boolean().notNull().default(true),
  createdAt: timestamp('created_at', { withTimezone: true }).notNull().defaultNow(),
});
export const pushSettings = pgTable('push_settings', { id: integer().primaryKey(), enabled: boolean().notNull().default(true) });
export const pushDispatches = pgTable('push_dispatches', { key: text().primaryKey(), createdAt: timestamp('created_at', { withTimezone: true }).notNull().defaultNow() });
