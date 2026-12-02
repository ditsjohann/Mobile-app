import { Linking } from 'react-native';

import { Text, type Tone } from './text';

const URL_RE = /(https?:\/\/[^\s<>()]+[^\s<>().,!?;:'"’”])/g;

/** Body text where web links are tappable (they open in the browser). */
export function LinkText({
  children,
  variant = 'body',
  tone = 'text',
  numberOfLines,
  style,
}: {
  children: string;
  variant?: 'body' | 'bodyMedium' | 'caption';
  tone?: Tone;
  numberOfLines?: number;
  style?: object;
}) {
  const parts = children.split(URL_RE);
  return (
    <Text variant={variant} tone={tone} numberOfLines={numberOfLines} style={style}>
      {parts.map((part, i) =>
        i % 2 === 1 ? (
          <Text
            key={i}
            variant={variant}
            accessibilityRole="link"
            onPress={() => Linking.openURL(part).catch(() => {})}
            style={{ textDecorationLine: 'underline' }}>
            {part.replace(/^https?:\/\/(www\.)?/, '')}
          </Text>
        ) : (
          part
        ),
      )}
    </Text>
  );
}
