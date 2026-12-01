import { useColorScheme } from 'react-native';

import { Palette, type Colors } from '@/constants/theme';

export function useColors(): Colors {
  return Palette[useColorScheme() === 'dark' ? 'dark' : 'light'];
}

export function useIsDark() {
  return useColorScheme() === 'dark';
}
