import { StyleSheet, Text as RNText, type TextProps } from 'react-native';

import { Fonts, INK } from '@/constants/theme';
import { useColors } from '@/hooks/use-colors';
import { useTextScale } from '@/hooks/use-text-scale';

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
  mono: { fontFamily: Fonts.mono, fontSize: 12, lineHeight: 16, letterSpacing: 0.9, textTransform: 'uppercase' },
  overline: { fontFamily: Fonts.monoBold, fontSize: 12, lineHeight: 16, letterSpacing: 1.1, textTransform: 'uppercase' },
} as const;

export function Text({ variant = 'body', tone = 'text', style, ...rest }: TextProps & { variant?: Variant; tone?: Tone }) {
  const c = useColors();
  const k = useTextScale();
  const color = tone === 'inverse' ? '#FFFFFF' : tone === 'ink' ? INK : c[tone];
  const base = VARIANTS[variant];
  // Scale whatever size ends up applied (variant or override) by the reader's setting.
  const flat = StyleSheet.flatten([base, style]) ?? {};
  const sized = k === 1 ? null : { fontSize: (flat.fontSize ?? 16) * k, lineHeight: flat.lineHeight ? flat.lineHeight * k : undefined };
  return <RNText {...rest} style={[base, { color }, style, sized]} />;
}
