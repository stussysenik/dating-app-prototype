import { getDb } from './client';
import { contexts, conversations, messages, profiles, prompts, reactions } from './schema';
import { hasTurso, tursoQuery, type TursoRow } from './turso';

/** Pulls the shared data set from Turso into the local SQLite store, once per launch. */
export async function syncFromTurso(): Promise<number> {
  if (!hasTurso) return 0;

  const [remoteProfiles, remotePrompts, remoteConversations, remoteContexts, remoteMessages, remoteReactions] =
    await Promise.all([
      tursoQuery<TursoRow & { id: string; name: string; age: number; city: string; bio: string; initials: string; sort_order: number }>(
        'select id, name, age, city, bio, initials, sort_order from profiles',
      ),
      tursoQuery<TursoRow & { id: string; profile_id: string; question: string; answer: string; sort_order: number }>(
        'select id, profile_id, question, answer, sort_order from prompts',
      ),
      tursoQuery<TursoRow & { id: string; profile_id: string; state: string; created_at: number; last_at: number }>(
        'select id, profile_id, state, created_at, last_at from conversations',
      ),
      tursoQuery<TursoRow & { id: string; conversation_id: string; label: string; body: string; source: string; sort_order: number }>(
        'select id, conversation_id, label, body, source, sort_order from contexts',
      ),
      tursoQuery<TursoRow & { id: string; conversation_id: string; sender: string; body: string; context_id: string | null; created_at: number }>(
        'select id, conversation_id, sender, body, context_id, created_at from messages',
      ),
      tursoQuery<TursoRow & { id: string; profile_id: string; kind: string; created_at: number }>(
        'select id, profile_id, kind, created_at from reactions',
      ),
    ]);

  await getDb().transaction(async (tx) => {
    await tx.insert(profiles).values(remoteProfiles.map((row) => ({
      id: row.id, name: row.name, age: row.age, city: row.city,
      bio: row.bio, initials: row.initials, sortOrder: row.sort_order,
    }))).onConflictDoNothing();

    await tx.insert(prompts).values(remotePrompts.map((row) => ({
      id: row.id, profileId: row.profile_id, question: row.question,
      answer: row.answer, sortOrder: row.sort_order,
    }))).onConflictDoNothing();

    await tx.insert(conversations).values(remoteConversations.map((row) => ({
      id: row.id, profileId: row.profile_id,
      state: row.state as 'open' | 'awaiting' | 'closed',
      createdAt: row.created_at, lastAt: row.last_at,
    }))).onConflictDoNothing();

    await tx.insert(contexts).values(remoteContexts.map((row) => ({
      id: row.id, conversationId: row.conversation_id, label: row.label,
      body: row.body, source: row.source as 'prompt' | 'interest', sortOrder: row.sort_order,
    }))).onConflictDoNothing();

    await tx.insert(messages).values(remoteMessages.map((row) => ({
      id: row.id, conversationId: row.conversation_id,
      sender: row.sender as 'me' | 'them', body: row.body,
      contextId: row.context_id, createdAt: row.created_at,
    }))).onConflictDoNothing();

    await tx.insert(reactions).values(remoteReactions.map((row) => ({
      id: row.id, profileId: row.profile_id,
      kind: row.kind as 'like' | 'pass', createdAt: row.created_at,
    }))).onConflictDoNothing();
  });

  return remoteProfiles.length;
}
