import { useColorScheme as useNativeColorScheme } from 'react-native';
import { useThemeStore } from '@/stores/useThemeStore';

/**
 * Returns the active color scheme ('light' | 'dark'), respecting the user's
 * in-app theme preference stored in Zustand. Falls back to the system scheme
 * when the mode is 'system'.
 */
export function useColorScheme(): 'light' | 'dark' {
  const { mode } = useThemeStore();
  const systemScheme = useNativeColorScheme();

  if (mode === 'system') {
    return systemScheme === 'dark' ? 'dark' : 'light';
  }

  return mode;
}
