import { Text as RNText, type TextProps } from 'react-native';

import { Fonts, INK } from '@/constants/theme';
import { useColors } from '@/hooks/use-colors';

type Variant = 'display' | 'title' | 'heading' | 'body' | 'bodyMedium' | 'label' | 'caption' | 'mono' | 'overline';
export type Tone = 'text' | 'textSecondary' | 'textMuted' | 'success' | 'danger' | 'inverse' | 'ink';

const VARIANTS = {
  display: { fontFamily: Fonts.display, fontSize: 46, lineHeight: 44, letterSpacing: 0.3, textTransform: 'uppercase' },
  title: { fontFamily: Fonts.display, fontSize: 32, lineHeight: 32, letterSpacing: 0.3, textTransform: 'uppercase' },
  heading: { fontFamily: Fonts.semibold, fontSize: 17, lineHeight: 24 },
  body: { fontFamily: Fonts.body, fontSize: 16, lineHeight: 25 },
  bodyMedium: { fontFamily: Fonts.medium, fontSize: 15, lineHeight: 22 },
  label: { fontFamily: Fonts.semibold, fontSize: 14, lineHeight: 20 },
  caption: { fontFamily: Fonts.medium, fontSize: 13, lineHeight: 18 },
  mono: { fontFamily: Fonts.mono, fontSize: 11, lineHeight: 15, letterSpacing: 1, textTransform: 'uppercase' },
  overline: { fontFamily: Fonts.monoBold, fontSize: 11, lineHeight: 15, letterSpacing: 1.2, textTransform: 'uppercase' },
} as const;

export function Text({ variant = 'body', tone = 'text', style, ...rest }: TextProps & { variant?: Variant; tone?: Tone }) {
  const c = useColors();
  const color = tone === 'inverse' ? '#FFFFFF' : tone === 'ink' ? INK : c[tone];
  return <RNText {...rest} style={[VARIANTS[variant], { color }, style]} />;
}
