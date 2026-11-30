/**
 * Ported from stussysenik/constrained-todo — docs/design-system.md and
 * packages/design/src/tokens.ts, read 2026-11-30. Numbers live here only.
 */

export const SPACING_STEPS = [0, 2, 4, 8, 12, 16, 24, 32, 48, 64, 96] as const;
export type SpaceStep = 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10;

export function space(step: SpaceStep): number {
  return SPACING_STEPS[step] ?? 0;
}

export const RADII = {
  none: 0,
  xs: 2,
  sm: 4,
  md: 8,
  lg: 12,
  xl: 20,
  full: 999,
} as const;

export type RadiusKey = keyof typeof RADII;

export interface TypeToken {
  readonly fontSize: number;
  readonly lineHeight: number;
  readonly letterSpacing: number;
  readonly weight: '300' | '400' | '500' | '600';
}

export const TYPE = {
  micro: { fontSize: 11, lineHeight: 14, letterSpacing: 0.7, weight: '500' },
  caption: { fontSize: 12, lineHeight: 16, letterSpacing: 0.2, weight: '400' },
  label: { fontSize: 13, lineHeight: 18, letterSpacing: 0.1, weight: '500' },
  body: { fontSize: 15, lineHeight: 21, letterSpacing: 0, weight: '400' },
  title: { fontSize: 17, lineHeight: 24, letterSpacing: -0.2, weight: '500' },
  heading: { fontSize: 22, lineHeight: 28, letterSpacing: -0.4, weight: '500' },
  statement: { fontSize: 26, lineHeight: 32, letterSpacing: -0.6, weight: '400' },
  numeral: { fontSize: 56, lineHeight: 60, letterSpacing: -2.8, weight: '500' },
  glyph: { fontSize: 64, lineHeight: 70, letterSpacing: -3.2, weight: '300' },
} as const satisfies Record<string, TypeToken>;

export type TypeVariant = keyof typeof TYPE;

export const MOTION = {
  duration: { instant: 0, fast: 120, base: 200, slow: 320, deliberate: 520 },
  easing: {
    standard: [0.2, 0, 0, 1],
    emphasized: [0.2, 0.8, 0.2, 1],
    exit: [0.4, 0, 1, 1],
  },
} as const;

export const LAYOUT = {
  contentMaxWidth: 560,
  gutter: 24,
  headerHeight: 52,
  rowHeight: 60,
  controlHeight: 44,
  focusRingWidth: 2,
  focusRingOffset: 2,
  hairline: 1,
} as const;

export const NEUTRALS = {
  light: [
    '#fcfcfc', '#f8f8f8', '#f1f1f1', '#e9e9e9', '#e1e1e1', '#d9d9d9',
    '#cecece', '#bbbbbb', '#8d8d8d', '#838383', '#646464', '#1c1c1c',
  ],
  dark: [
    '#000000', '#0a0a0a', '#111111', '#171717', '#1f1f1f', '#272727',
    '#363636', '#4d4d4d', '#6a6a6a', '#8f8f8f', '#b4b4b4', '#f2f2f2',
  ],
} as const;

export type NeutralStep = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12;
export type Appearance = 'light' | 'dark';

export function neutral(step: NeutralStep, appearance: Appearance = 'light'): string {
  return NEUTRALS[appearance][step - 1] ?? NEUTRALS[appearance][0];
}

export type SemanticRole =
  | 'canvas' | 'surface' | 'text' | 'textMuted' | 'textSubtle'
  | 'border' | 'borderStrong' | 'inverse' | 'onInverse'
  | 'accent' | 'onAccent' | 'critical' | 'focus';

export type Theme = Record<SemanticRole, string> & {
  appearance: Appearance;
  fontFamily: string;
};

export function createTheme(
  appearance: Appearance,
  accent?: string,
  onAccent?: string,
): Theme {
  const n = (step: NeutralStep) => neutral(step, appearance);
  const ink = accent ?? n(12);
  const onInk = onAccent ?? n(1);

  return {
    appearance,
    fontFamily: 'Helvetica Neue',
    canvas: n(1),
    surface: n(2),
    text: n(12),
    textMuted: n(9),
    textSubtle: n(7),
    border: n(5),
    borderStrong: n(8),
    inverse: n(12),
    onInverse: n(1),
    accent: ink,
    onAccent: onInk,
    critical: ink,
    focus: ink,
  };
}

export const FONT_STACK =
  'Helvetica Neue, Helvetica, Arial, sans-serif';
