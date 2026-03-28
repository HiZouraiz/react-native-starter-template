import { create } from 'zustand';
import { Appearance, ColorSchemeName } from 'react-native';

type ThemeMode = 'light' | 'dark' | 'system';

interface ThemeState {
  /** The user's explicit preference: 'light', 'dark', or 'system' (follow device). */
  mode: ThemeMode;
  /** The resolved color scheme after applying system preference. */
  colorScheme: 'light' | 'dark';

  setMode: (mode: ThemeMode) => void;
}

function resolveColorScheme(mode: ThemeMode): 'light' | 'dark' {
  if (mode === 'system') {
    return Appearance.getColorScheme() === 'dark' ? 'dark' : 'light';
  }
  return mode;
}

export const useThemeStore = create<ThemeState>((set) => ({
  mode: 'system',
  colorScheme: resolveColorScheme('system'),

  setMode: (mode) => {
    set({ mode, colorScheme: resolveColorScheme(mode) });
  },
}));
