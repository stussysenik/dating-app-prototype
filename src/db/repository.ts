import { and, asc, desc, eq } from 'drizzle-orm';
import { getDb } from './client';
import {
  contexts,
  conversations,
  messages,
  profiles,
  prompts,
  reactions,
} from './schema';
import type { Context, Conversation, Message, Profile, Prompt } from './schema';
import { notifyDbChange } from '@/lib/use-db-value';

export const DAILY_LIMIT = 8;

export async function getDiscoverQueue(): Promise<(Profile & { prompts: Prompt[] })[]> {
  const [people, decidedRows, allPrompts] = await Promise.all([
    getDb().select().from(profiles).orderBy(asc(profiles.sortOrder)),
    getDb().select({ profileId: reactions.profileId }).from(reactions),
    getDb().select().from(prompts).orderBy(asc(prompts.sortOrder)),
  ]);

  const decided = new Set(decidedRows.map((row) => row.profileId));

  return people
    .filter((person) => person.id !== 'me' && !decided.has(person.id))
    .slice(0, DAILY_LIMIT)
    .map((person) => ({
      ...person,
      prompts: allPrompts.filter((prompt) => prompt.profileId === person.id),
    }));
}

export async function getReactionCount(): Promise<number> {
  const rows = await getDb().select({ id: reactions.id }).from(reactions);
  return rows.length;
}

export async function recordReaction(
  profileId: string,
  kind: 'like' | 'pass',
): Promise<void> {
  const now = Date.now();
  await getDb().transaction(async (tx) => {
    await tx.insert(reactions).values({
      id: `r-${profileId}-${now}`,
      profileId,
      kind,
      createdAt: now,
    });

    if (kind !== 'like') return;

    const personPrompts = await tx
      .select()
      .from(prompts)
      .where(eq(prompts.profileId, profileId))
      .orderBy(asc(prompts.sortOrder));

    const existing = await tx
      .select({ id: conversations.id })
      .from(conversations)
      .where(eq(conversations.profileId, profileId))
      .limit(1);
    if (existing.length > 0) return;

    const conversationId = `c-${profileId}-${now}`;
    await tx.insert(conversations).values({
      id: conversationId,
      profileId,
      state: 'open',
      createdAt: now,
      lastAt: now,
    });

    const newContexts = personPrompts.slice(0, 3).map((prompt, index) => ({
      id: `x-${conversationId}-${index}`,
      conversationId,
      label: prompt.question,
      body: prompt.answer,
      source: 'prompt' as const,
      sortOrder: index,
    }));

    if (newContexts.length > 0) {
      await tx.insert(contexts).values(newContexts);
    }
  });
  notifyDbChange();
}

export type ConversationRow = Conversation & {
  profile: Profile;
  lastMessage: string;
  contextLabel: string | null;
};

export async function getConversations(): Promise<ConversationRow[]> {
  const [threads, people, allMessages, allContexts] = await Promise.all([
    getDb().select().from(conversations).orderBy(desc(conversations.lastAt)),
    getDb().select().from(profiles),
    getDb().select().from(messages),
    getDb().select().from(contexts),
  ]);

  return threads.map((thread) => {
    const threadMessages = allMessages
      .filter((message) => message.conversationId === thread.id)
      .sort((a, b) => a.createdAt - b.createdAt);
    const last = threadMessages[threadMessages.length - 1];
    const context = last?.contextId
      ? allContexts.find((item) => item.id === last.contextId)
      : undefined;

    return {
      ...thread,
      profile: people.find((person) => person.id === thread.profileId)!,
      lastMessage: last?.body ?? 'start with something you both said',
      contextLabel: context?.label ?? null,
    };
  });
}

export async function getThread(id: string): Promise<{
  conversation: Conversation;
  profile: Profile;
  contexts: Context[];
  messages: Message[];
} | null> {
  const found = await getDb()
    .select()
    .from(conversations)
    .where(eq(conversations.id, id))
    .limit(1);
  const conversation = found[0];
  if (!conversation) return null;

  const [profile] = await getDb()
    .select()
    .from(profiles)
    .where(eq(profiles.id, conversation.profileId))
    .limit(1);

  const [threadContexts, threadMessages] = await Promise.all([
    getDb().select().from(contexts).where(eq(contexts.conversationId, id)).orderBy(asc(contexts.sortOrder)),
    getDb().select().from(messages).where(eq(messages.conversationId, id)).orderBy(asc(messages.createdAt)),
  ]);

  return {
    conversation,
    profile,
    contexts: threadContexts,
    messages: threadMessages,
  };
}

export async function sendMessage(
  conversationId: string,
  body: string,
  contextId: string | null,
): Promise<void> {
  const now = Date.now();
  await getDb().transaction(async (tx) => {
    await tx.insert(messages).values({
      id: `m-${conversationId}-${now}`,
      conversationId,
      sender: 'me',
      body,
      contextId,
      createdAt: now,
    });
    await tx
      .update(conversations)
      .set({ lastAt: now, state: 'awaiting' })
      .where(and(eq(conversations.id, conversationId)));
  });
  notifyDbChange();
}

export async function getMyPrompts(): Promise<Prompt[]> {
  return getDb().select().from(prompts).where(eq(prompts.profileId, 'me')).orderBy(asc(prompts.sortOrder));
}

export async function saveMyPrompt(id: string, answer: string): Promise<void> {
  await getDb().update(prompts).set({ answer }).where(eq(prompts.id, id));
  notifyDbChange();
}
