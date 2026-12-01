import { Text as RNText, type TextProps } from 'react-native';

import { Fonts } from '@/constants/theme';
import { useColors } from '@/hooks/use-colors';

type Variant = 'display' | 'title' | 'heading' | 'body' | 'bodyMedium' | 'label' | 'caption' | 'overline';

const VARIANTS = {
  display: { fontFamily: Fonts.display, fontSize: 34, lineHeight: 40, letterSpacing: -0.5 },
  title: { fontFamily: Fonts.display, fontSize: 26, lineHeight: 32, letterSpacing: -0.3 },
  heading: { fontFamily: Fonts.semibold, fontSize: 17, lineHeight: 24 },
  body: { fontFamily: Fonts.body, fontSize: 16, lineHeight: 24 },
  bodyMedium: { fontFamily: Fonts.medium, fontSize: 15, lineHeight: 22 },
  label: { fontFamily: Fonts.semibold, fontSize: 14, lineHeight: 20 },
  caption: { fontFamily: Fonts.medium, fontSize: 13, lineHeight: 18 },
  overline: { fontFamily: Fonts.bold, fontSize: 11, lineHeight: 14, letterSpacing: 1.4, textTransform: 'uppercase' },
} as const;

export function Text({
  variant = 'body',
  tone = 'text',
  style,
  ...rest
}: TextProps & { variant?: Variant; tone?: 'text' | 'textSecondary' | 'textMuted' | 'accent' | 'success' | 'inverse' }) {
  const c = useColors();
  const color = tone === 'inverse' ? '#FFFFFF' : c[tone];
  return <RNText {...rest} style={[VARIANTS[variant], { color }, style]} />;
}
