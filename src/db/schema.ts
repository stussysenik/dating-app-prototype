import { integer, sqliteTable, text } from 'drizzle-orm/sqlite-core';

export const profiles = sqliteTable('profiles', {
  id: text('id').primaryKey(),
  name: text('name').notNull(),
  age: integer('age').notNull(),
  city: text('city').notNull(),
  bio: text('bio').notNull(),
  initials: text('initials').notNull(),
  sortOrder: integer('sort_order').notNull().default(0),
});

export const prompts = sqliteTable('prompts', {
  id: text('id').primaryKey(),
  profileId: text('profile_id').notNull().references(() => profiles.id),
  question: text('question').notNull(),
  answer: text('answer').notNull(),
  sortOrder: integer('sort_order').notNull().default(0),
});

export const reactions = sqliteTable('reactions', {
  id: text('id').primaryKey(),
  profileId: text('profile_id').notNull().references(() => profiles.id),
  kind: text('kind', { enum: ['like', 'pass'] }).notNull(),
  createdAt: integer('created_at').notNull(),
});

export const conversations = sqliteTable('conversations', {
  id: text('id').primaryKey(),
  profileId: text('profile_id').notNull().references(() => profiles.id),
  state: text('state', { enum: ['open', 'awaiting', 'closed'] }).notNull().default('open'),
  createdAt: integer('created_at').notNull(),
  lastAt: integer('last_at').notNull(),
});

export const contexts = sqliteTable('contexts', {
  id: text('id').primaryKey(),
  conversationId: text('conversation_id').notNull().references(() => conversations.id),
  label: text('label').notNull(),
  body: text('body').notNull(),
  source: text('source', { enum: ['prompt', 'interest'] }).notNull(),
  sortOrder: integer('sort_order').notNull().default(0),
});

export const messages = sqliteTable('messages', {
  id: text('id').primaryKey(),
  conversationId: text('conversation_id').notNull().references(() => conversations.id),
  sender: text('sender', { enum: ['me', 'them'] }).notNull(),
  body: text('body').notNull(),
  contextId: text('context_id').references(() => contexts.id),
  createdAt: integer('created_at').notNull(),
});

export type Profile = typeof profiles.$inferSelect;
export type Prompt = typeof prompts.$inferSelect;
export type Conversation = typeof conversations.$inferSelect;
export type Context = typeof contexts.$inferSelect;
export type Message = typeof messages.$inferSelect;
