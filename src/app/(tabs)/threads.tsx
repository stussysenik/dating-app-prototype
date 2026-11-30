import { useCallback } from 'react';
import { View } from 'react-native';
import { useRouter } from 'expo-router';
import { Hairline, Header, Row, Screen, Stat, Stats, Txt } from '@/components/ui';
import { getConversations, type ConversationRow } from '@/db/repository';
import { threadVerb } from '@/lib/flow';
import { useDbValue } from '@/lib/use-db-value';

export default function ThreadsScreen() {
  const router = useRouter();
  const { value: threads } = useDbValue<ConversationRow[]>(
    useCallback(() => getConversations(), []),
    [],
  );
  const waiting = threads.filter((thread) => thread.state === 'awaiting').length;

  return (
    <Screen>
      <Header title="nord · threads" />
      <Stats>
        <Stat value={threads.length} label="threads" />
        <Stat value={waiting} label="their turn" />
      </Stats>
      <Hairline />
      {threads.map((thread) => (
        <View key={thread.id}>
          <Row
            onPress={() => router.push(`/chat/${thread.id}`)}
            accessibilityLabel={`open thread with ${thread.profile.name}`}
          >
            <View style={{ flex: 1 }}>
              <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
                <Txt variant="title">{thread.profile.name.toLowerCase()}</Txt>
                <Txt variant="micro" tone="textSubtle">
                  {threadVerb(thread.state)}
                </Txt>
              </View>
              <Txt variant="caption" tone="textMuted" numberOfLines={1} style={{ marginTop: 2 }}>
                {thread.lastMessage}
              </Txt>
              {thread.contextLabel ? (
                <Txt variant="micro" tone="textSubtle" style={{ marginTop: 4 }}>
                  {thread.contextLabel.toLowerCase()}
                </Txt>
              ) : null}
            </View>
          </Row>
          <Hairline />
        </View>
      ))}
      {threads.length === 0 ? (
        <Txt variant="body" tone="textMuted" style={{ marginTop: 24 }}>
          no threads yet. a like starts one.
        </Txt>
      ) : null}
    </Screen>
  );
}
