import { Pressable, ScrollView, Text as RNText, TextInput, View } from 'react-native';
import type {
  PressableProps,
  StyleProp,
  TextInputProps,
  TextProps,
  TextStyle,
  ViewStyle,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import type { PropsWithChildren, ReactNode } from 'react';
import { useTheme } from '@/design/theme';
import { LAYOUT, TYPE, type RadiusKey, type TypeVariant } from '@/design/tokens';

type Tone = 'text' | 'textMuted' | 'textSubtle' | 'inverse' | 'onInverse' | 'accent' | 'onAccent';

export function Txt({
  variant = 'body',
  tone = 'text',
  tabular = false,
  style,
  children,
  ...rest
}: TextProps & {
  variant?: TypeVariant;
  tone?: Tone;
  tabular?: boolean;
  children?: ReactNode;
}) {
  const { theme } = useTheme();
  const token = TYPE[variant];
  return (
    <RNText
      allowFontScaling
      style={[
        {
          fontFamily: theme.fontFamily,
          fontSize: token.fontSize,
          lineHeight: token.lineHeight,
          letterSpacing: token.letterSpacing,
          fontWeight: token.weight,
          color: theme[tone],
          fontVariant: tabular ? ['tabular-nums'] : undefined,
        },
        style as StyleProp<TextStyle>,
      ]}
      {...rest}
    >
      {children}
    </RNText>
  );
}

export function Hairline({ strong = false }: { strong?: boolean }) {
  const { theme } = useTheme();
  return (
    <View
      style={{
        height: LAYOUT.hairline,
        backgroundColor: strong ? theme.borderStrong : theme.border,
      }}
    />
  );
}

export function Screen({
  children,
  footer,
  scroll = true,
}: PropsWithChildren<{ footer?: ReactNode; scroll?: boolean }>) {
  const { theme } = useTheme();
  const inner: ViewStyle = {
    width: '100%',
    maxWidth: LAYOUT.contentMaxWidth,
    alignSelf: 'center',
    paddingHorizontal: LAYOUT.gutter,
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: theme.canvas }}>
      <View style={{ flex: 1 }}>
        {scroll ? (
          <ScrollView
            style={{ flex: 1 }}
            contentContainerStyle={[inner, { paddingTop: LAYOUT.gutter, paddingBottom: 48 }]}
            keyboardShouldPersistTaps="handled"
          >
            {children}
          </ScrollView>
        ) : (
          <View style={[inner, { flex: 1, paddingTop: LAYOUT.gutter }]}>{children}</View>
        )}
        {footer ? (
          <View style={{ backgroundColor: theme.canvas }}>
            <Hairline />
            <View style={[inner, { paddingVertical: 12 }]}>{footer}</View>
          </View>
        ) : null}
      </View>
    </SafeAreaView>
  );
}

export function Header({ title, action }: { title: string; action?: ReactNode }) {
  return (
    <View style={{ minHeight: LAYOUT.headerHeight, justifyContent: 'center' }}>
      <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
        <Txt variant="micro" tone="textMuted">
          {title.toLowerCase()}
        </Txt>
        {action}
      </View>
    </View>
  );
}

export function Stat({ value, label }: { value: string | number; label: string }) {
  return (
    <View style={{ flex: 1 }}>
      <Txt variant="numeral" tabular>
        {value}
      </Txt>
      <Txt variant="caption" tone="textMuted">
        {label.toLowerCase()}
      </Txt>
    </View>
  );
}

export function Stats({ children }: PropsWithChildren) {
  return (
    <View style={{ flexDirection: 'row', gap: LAYOUT.gutter, paddingVertical: 24 }}>
      {children}
    </View>
  );
}

export function Btn({
  variant = 'outline',
  radius = 'xs',
  children,
  style,
  ...rest
}: PressableProps & {
  variant?: 'solid' | 'outline' | 'quiet';
  radius?: RadiusKey;
  children: ReactNode;
}) {
  const { theme } = useTheme();
  const borderless = variant === 'quiet';

  return (
    <Pressable
      accessibilityRole="button"
      style={(raw) => {
        const state = raw as typeof raw & {
          hovered?: boolean;
          focused?: boolean;
          disabled?: boolean;
        };
        const { pressed } = raw;
        const { hovered, focused, disabled } = state;
        return [
        {
          minHeight: LAYOUT.controlHeight,
          justifyContent: 'center',
          alignItems: 'center',
          paddingHorizontal: 16,
          borderRadius: radius === 'xs' ? 2 : radius === 'sm' ? 4 : 8,
          borderWidth: borderless ? 0 : LAYOUT.hairline,
          borderColor: variant === 'solid' ? theme.inverse : theme.borderStrong,
          backgroundColor: variant === 'solid' ? theme.inverse : 'transparent',
          opacity: disabled ? 0.45 : pressed ? 0.72 : hovered ? 0.85 : 1,
        },
        focused
          ? {
              borderWidth: LAYOUT.focusRingWidth,
              borderColor: theme.focus,
              borderStyle: 'solid',
            }
          : null,
        style as StyleProp<ViewStyle>,
        ];
      }}
      {...rest}
    >
      <Txt
        variant="label"
        tone={variant === 'solid' ? 'onInverse' : 'text'}
      >
        {children}
      </Txt>
    </Pressable>
  );
}

export function Field({
  style,
  ...rest
}: TextInputProps & { style?: StyleProp<TextStyle> }) {
  const { theme } = useTheme();
  return (
    <TextInput
      allowFontScaling
      placeholderTextColor={theme.textSubtle}
      selectionColor={theme.inverse}
      style={[
        {
          fontFamily: theme.fontFamily,
          fontSize: TYPE.body.fontSize,
          lineHeight: TYPE.body.lineHeight,
          color: theme.text,
          paddingVertical: 8,
          borderBottomWidth: LAYOUT.hairline,
          borderBottomColor: theme.borderStrong,
        },
        style,
      ]}
      {...rest}
    />
  );
}

export function Row({
  children,
  onPress,
  accessibilityLabel,
  gap = 12,
}: PropsWithChildren<{
  onPress?: () => void;
  accessibilityLabel?: string;
  gap?: number;
}>) {
  const inner = (
    <View style={{ flexDirection: 'row', alignItems: 'center', gap, minHeight: LAYOUT.rowHeight }}>
      {children}
    </View>
  );

  if (!onPress) return inner;

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel}
      onPress={onPress}
      style={({ pressed }) => ({ opacity: pressed ? 0.6 : 1 })}
    >
      {inner}
    </Pressable>
  );
}

export function EmptyState({ statement, verb, onPress }: { statement: string; verb: string; onPress?: () => void }) {
  return (
    <View style={{ paddingVertical: 48, alignItems: 'flex-start' }}>
      <Txt variant="glyph" tone="textSubtle">—</Txt>
      <Txt variant="statement" style={{ marginTop: 16 }}>{statement}</Txt>
      {onPress ? (
        <View style={{ marginTop: 24 }}>
          <Btn variant="outline" onPress={onPress}>{verb}</Btn>
        </View>
      ) : null}
    </View>
  );
}
