import { useCallback, useState } from 'react';
import { View } from 'react-native';
import { useRouter } from 'expo-router';
import { ProfileCard } from '@/components/profile-card';
import { Btn, EmptyState, Hairline, Header, Screen, Stats, Stat, Txt } from '@/components/ui';
import { DAILY_LIMIT, getConversations, getDiscoverQueue, getReactionCount, recordReaction } from '@/db/repository';
import type { Profile, Prompt } from '@/db/schema';
import { useDbValue } from '@/lib/use-db-value';
import type { Decision } from '@/lib/flow';

type QueueItem = Profile & { prompts: Prompt[] };

const empty = {
  people: [] as QueueItem[],
  remaining: DAILY_LIMIT,
  matches: 0,
};

export default function DiscoverScreen() {
  const router = useRouter();
  const [busy, setBusy] = useState(false);

  const load = useCallback(async () => {
    const [people, decisions, threads] = await Promise.all([
      getDiscoverQueue(),
      getReactionCount(),
      getConversations(),
    ]);
    return {
      people,
      remaining: Math.max(0, DAILY_LIMIT - decisions),
      matches: threads.length,
    };
  }, []);

  const { value } = useDbValue(load, empty);
  const current = value.people[0];

  const decide = async (kind: Decision) => {
    if (!current || busy) return;
    setBusy(true);
    try {
      await recordReaction(current.id, kind);
    } finally {
      setBusy(false);
    }
  };

  return (
    <Screen
      footer={
        <View style={{ flexDirection: 'row', gap: 8 }}>
          <Btn
            testID="pass-button"
            variant="outline"
            disabled={!current || busy}
            onPress={() => void decide('pass')}
          >
            pass
          </Btn>
          <Btn
            testID="like-button"
            variant="solid"
            disabled={!current || busy}
            onPress={() => void decide('like')}
          >
            like
          </Btn>
        </View>
      }
    >
      <Header title="nord · discover" />
      <Stats>
        <Stat value={value.remaining} label="left today" />
        <Stat value={value.matches} label="threads" />
      </Stats>
      <Hairline />
      {current ? (
        <View style={{ paddingTop: 24 }}>
          <ProfileCard profile={current} prompts={current.prompts} />
        </View>
      ) : (
        <EmptyState
          statement="that is the list."
          verb="see threads"
          onPress={() => router.push('/threads')}
        />
      )}
      <Txt variant="micro" tone="textSubtle" style={{ marginTop: 32 }}>
        {value.people.length} profiles waiting · {DAILY_LIMIT} a day
      </Txt>
    </Screen>
  );
}
