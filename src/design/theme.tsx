import { useColorScheme } from 'react-native';
import { createContext, useContext, useMemo, useState } from 'react';
import type { PropsWithChildren } from 'react';
import { createTheme, type Appearance, type Theme } from './tokens';

type ThemeValue = {
  theme: Theme;
  appearance: Appearance;
  setAppearance: (value: Appearance) => void;
  toggle: () => void;
};

const ThemeContext = createContext<ThemeValue | null>(null);

export function ThemeProvider({ children }: PropsWithChildren) {
  const system = useColorScheme();
  const [override, setOverride] = useState<Appearance | null>(null);
  const appearance = override ?? (system === 'dark' ? 'dark' : 'light');

  const value = useMemo<ThemeValue>(
    () => ({
      theme: createTheme(appearance),
      appearance,
      setAppearance: setOverride,
      toggle: () => setOverride(appearance === 'light' ? 'dark' : 'light'),
    }),
    [appearance],
  );

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme(): ThemeValue {
  const value = useContext(ThemeContext);
  if (!value) throw new Error('useTheme must be used inside ThemeProvider');
  return value;
}
