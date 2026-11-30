import { useCallback, useState } from 'react';
import { View } from 'react-native';
import { useTheme } from '@/design/theme';
import { getMyPrompts, saveMyPrompt } from '@/db/repository';
import type { Prompt } from '@/db/schema';
import { PROMPT_SLOTS } from '@/lib/flow';
import { hasTurso } from '@/db/turso';
import { useDbValue } from '@/lib/use-db-value';
import { Btn, Field, Hairline, Header, Screen, Stat, Stats, Txt } from '@/components/ui';

export default function ProfileScreen() {
  const { appearance, toggle } = useTheme();
  const { value: prompts } = useDbValue<Prompt[]>(
    useCallback(() => getMyPrompts(), []),
    [],
  );
  const [editing, setEditing] = useState<string | null>(null);
  const [draft, setDraft] = useState('');

  const save = async (id: string) => {
    await saveMyPrompt(id, draft.trim());
    setEditing(null);
  };

  return (
    <Screen>
      <Header
        title="nord · profile"
        action={
          <Txt variant="micro" tone="textMuted" onPress={toggle}>
            {appearance === 'light' ? 'dark' : 'light'}
          </Txt>
        }
      />
      <Stats>
        <Stat value={`${prompts.length}/${PROMPT_SLOTS}`} label="prompts" />
        <Stat value={hasTurso ? 'on' : 'off'} label="turso" />
      </Stats>
      <Hairline />
      <Txt variant="caption" tone="textMuted" style={{ marginTop: 16, marginBottom: 12 }}>
        your answers
      </Txt>
      {prompts.slice(0, PROMPT_SLOTS).map((prompt) => (
        <View key={prompt.id}>
          <Txt variant="micro" tone="textMuted">{prompt.question}</Txt>
          {editing === prompt.id ? (
            <View style={{ gap: 8, paddingVertical: 12 }}>
              <Field
                testID={`prompt-${prompt.id}`}
                value={draft}
                onChangeText={setDraft}
                multiline
                maxLength={140}
              />
              <View style={{ flexDirection: 'row', gap: 8 }}>
                <Btn variant="solid" onPress={() => void save(prompt.id)}>save</Btn>
                <Btn variant="quiet" onPress={() => setEditing(null)}>cancel</Btn>
              </View>
            </View>
          ) : (
            <View style={{ paddingVertical: 12, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
              <Txt variant="body" style={{ flex: 1 }}>{prompt.answer}</Txt>
              <Txt
                variant="micro"
                tone="textMuted"
                onPress={() => {
                  setEditing(prompt.id);
                  setDraft(prompt.answer);
                }}
              >
                edit
              </Txt>
            </View>
          )}
          <Hairline />
        </View>
      ))}
    </Screen>
  );
}
