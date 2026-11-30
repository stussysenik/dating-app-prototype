import { View } from 'react-native';
import type { Context } from '@/db/schema';
import { CONTEXT_SLOTS } from '@/lib/flow';
import { Btn, Field, Hairline, Txt } from './ui';

/**
 * The redesign: context is a named, finite field on a message, never an
 * invisible quote. The band states which context the reply will carry.
 */
export function ContextBand({
  context,
  onClear,
}: {
  context: Context | null;
  onClear?: () => void;
}) {
  return (
    <View>
      <Hairline />
      <View style={{ paddingVertical: 12, flexDirection: 'row', justifyContent: 'space-between' }}>
        <Txt variant="micro" tone="textMuted">talking about</Txt>
        {context && onClear ? (
          <Txt variant="micro" tone="textMuted" onPress={onClear}>clear</Txt>
        ) : null}
      </View>
      {context ? (
        <View style={{ paddingBottom: 16 }}>
          <Txt variant="body">{context.body}</Txt>
          <Txt variant="caption" tone="textMuted" style={{ marginTop: 6 }}>
            {context.label.toLowerCase()} · {context.source}
          </Txt>
        </View>
      ) : (
        <Txt variant="body" tone="textMuted" style={{ paddingBottom: 16 }}>
          nothing selected
        </Txt>
      )}
      <Hairline />
    </View>
  );
}

export function ContextChips({
  contexts,
  selectedId,
  onSelect,
}: {
  contexts: Context[];
  selectedId: string | null;
  onSelect: (id: string) => void;
}) {
  if (contexts.length === 0) return null;

  return (
    <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8, paddingTop: 12 }}>
      {contexts.slice(0, CONTEXT_SLOTS).map((context) => {
        const selected = context.id === selectedId;
        return (
          <Btn
            key={context.id}
            variant={selected ? 'solid' : 'quiet'}
            accessibilityState={{ selected }}
            onPress={() => onSelect(context.id)}
          >
            {context.label.toLowerCase()}
          </Btn>
        );
      })}
    </View>
  );
}

export function Composer({
  value,
  onChange,
  onSend,
  disabled = false,
}: {
  value: string;
  onChange: (value: string) => void;
  onSend: () => void;
  disabled?: boolean;
}) {
  return (
    <View style={{ flexDirection: 'row', alignItems: 'flex-end', gap: 12 }}>
      <View style={{ flex: 1 }}>
        <Field
          testID="composer-input"
          value={value}
          onChangeText={onChange}
          placeholder="write"
          multiline
          maxLength={280}
          returnKeyType="send"
          onSubmitEditing={onSend}
        />
      </View>
      <Btn
        testID="composer-send"
        variant="solid"
        disabled={disabled || value.trim().length === 0}
        onPress={onSend}
      >
        send
      </Btn>
    </View>
  );
}
