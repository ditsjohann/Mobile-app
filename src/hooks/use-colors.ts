import { createContext, useContext } from 'react';
import { useColorScheme } from 'react-native';

import { Palette, type Colors } from '@/constants/theme';

/** The reader's appearance setting: follow the phone, or force light/dark. */
export const ThemePrefContext = createContext<'system' | 'light' | 'dark'>('system');

export function useScheme(): 'light' | 'dark' {
  const pref = useContext(ThemePrefContext);
  const system = useColorScheme() === 'dark' ? 'dark' : 'light';
  return pref === 'system' ? system : pref;
}

export function useColors(): Colors {
  return Palette[useScheme()];
}

export function useIsDark() {
  return useScheme() === 'dark';
}
