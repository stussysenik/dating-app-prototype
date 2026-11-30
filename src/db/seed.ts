import { getDb } from './client';
import {
  fixtureContexts,
  fixtureConversations,
  fixtureMessages,
  fixtureProfiles,
  fixturePrompts,
} from './fixtures';
import { contexts, conversations, messages, profiles, prompts } from './schema';

export async function seedIfEmpty(): Promise<void> {
  const found = await getDb().select({ id: profiles.id }).from(profiles).limit(1);
  if (found.length > 0) return;

  await getDb().transaction(async (tx) => {
    await tx.insert(profiles).values([...fixtureProfiles]);
    await tx.insert(prompts).values(
      fixturePrompts.map(([id, profileId, question, answer, sortOrder]) => ({
        id, profileId, question, answer, sortOrder,
      })),
    );
    await tx.insert(conversations).values([...fixtureConversations]);
    await tx.insert(contexts).values(
      fixtureContexts.map(([id, conversationId, label, body, source, sortOrder]) => ({
        id, conversationId, label, body, source, sortOrder,
      })),
    );
    await tx.insert(messages).values(
      fixtureMessages.map(([id, conversationId, sender, body, contextId, createdAt]) => ({
        id, conversationId, sender, body, contextId, createdAt,
      })),
    );
  });
}
