import { useCallback, useMemo, useState } from 'react';
import { View } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Composer, ContextBand, ContextChips } from '@/components/context';
import { Hairline, Screen, Txt } from '@/components/ui';
import { getThread, sendMessage } from '@/db/repository';
import { threadVerb, type ThreadState } from '@/lib/flow';
import { useDbValue } from '@/lib/use-db-value';
import type { Context, Message, Profile } from '@/db/schema';

type Thread = {
  conversation: { id: string; state: ThreadState };
  profile: Profile;
  contexts: Context[];
  messages: Message[];
};

export default function ChatScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const load = useCallback(async () => (id ? getThread(id) : null), [id]);
  const { value: thread } = useDbValue<Thread | null>(load, null);
  const [contextChoice, setContextChoice] = useState<string | null | undefined>(undefined);
  const [draft, setDraft] = useState('');

  const activeContextId =
    contextChoice !== undefined
      ? contextChoice
      : (thread?.messages[thread.messages.length - 1]?.contextId ??
        thread?.contexts[0]?.id ??
        null);

  const activeContext =
    thread?.contexts.find((context) => context.id === activeContextId) ?? null;

  const rows = useMemo(() => {
    if (!thread) return [];
    let previous: string | null = null;
    return thread.messages.map((message) => {
      const showLabel = message.contextId !== previous;
      previous = message.contextId ?? null;
      return { message, showLabel };
    });
  }, [thread]);

  const contextById = useMemo(
    () => new Map((thread?.contexts ?? []).map((context) => [context.id, context])),
    [thread],
  );

  const send = async () => {
    const body = draft.trim();
    if (!body || !id || !thread) return;
    setDraft('');
    await sendMessage(id, body, activeContextId);
  };

  if (!thread) {
    return (
      <Screen>
        <Txt variant="body" tone="textMuted">opening thread</Txt>
      </Screen>
    );
  }

  return (
    <Screen
      footer={
        <View>
          <ContextChips
            contexts={thread.contexts}
            selectedId={activeContextId}
            onSelect={setContextChoice}
          />
          <View style={{ paddingTop: 12 }}>
            <Composer value={draft} onChange={setDraft} onSend={() => void send()} />
          </View>
        </View>
      }
    >
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
        <Txt variant="micro" tone="textMuted" onPress={() => router.back()}>
          ← threads
        </Txt>
        <Txt variant="micro" tone="textSubtle">
          {threadVerb(thread.conversation.state)}
        </Txt>
      </View>

      <View style={{ marginTop: 12 }}>
        <Txt variant="heading">{thread.profile.name.toLowerCase()}</Txt>
        <Txt variant="caption" tone="textMuted">{thread.profile.city}</Txt>
      </View>

      <View style={{ marginTop: 16 }}>
        <ContextBand context={activeContext} onClear={() => setContextChoice(null)} />
      </View>

      <View style={{ paddingVertical: 16 }}>
        {rows.map(({ message, showLabel }) => {
          const label = message.contextId
            ? contextById.get(message.contextId)?.label.toLowerCase()
            : undefined;

          return (
            <View key={message.id} style={{ paddingVertical: 10 }}>
              <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
                <Txt variant="micro" tone="textMuted">{message.sender === 'me' ? 'you' : thread.profile.name.toLowerCase()}</Txt>
                {showLabel && label ? (
                  <Txt variant="micro" tone="textSubtle">context · {label}</Txt>
                ) : null}
              </View>
              <Txt variant="body" style={{ marginTop: 4 }}>{message.body}</Txt>
            </View>
          );
        })}
        <Hairline />
        <Txt variant="micro" tone="textSubtle" style={{ marginTop: 12 }}>
          context stays with each message
        </Txt>
      </View>
    </Screen>
  );
}
