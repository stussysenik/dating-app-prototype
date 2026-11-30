import { View } from 'react-native';
import type { Profile, Prompt } from '@/db/schema';
import { Hairline, Txt } from './ui';

export function ProfileCard({ profile, prompts }: { profile: Profile; prompts: Prompt[] }) {
  return (
    <View>
      <View style={{ flexDirection: 'row', alignItems: 'baseline', gap: 12 }}>
        <Txt variant="heading">{profile.name.toLowerCase()}</Txt>
        <Txt variant="label" tone="textMuted" tabular>{profile.age}</Txt>
      </View>
      <Txt variant="caption" tone="textMuted" style={{ marginTop: 2 }}>
        {profile.city}
      </Txt>

      <Txt variant="body" style={{ marginTop: 16 }}>
        {profile.bio}
      </Txt>

      <View style={{ marginTop: 24 }}>
        <Hairline />
        {prompts.slice(0, 3).map((prompt) => (
          <View key={prompt.id}>
            <View style={{ paddingVertical: 12 }}>
              <Txt variant="micro" tone="textMuted">{prompt.question}</Txt>
              <Txt variant="body" style={{ marginTop: 4 }}>{prompt.answer}</Txt>
            </View>
            <Hairline />
          </View>
        ))}
      </View>
    </View>
  );
}
