import { useEffect } from 'react';
import { Text, View, type TextStyle } from 'react-native';
import Animated, { Easing, useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated';

const DIGITS = ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9'];

/** Odometer-style text: every digit rolls into place. */
export function RollingText({ text, style, height = 18 }: { text: string; style: TextStyle; height?: number }) {
  return (
    <View style={{ flexDirection: 'row', height }}>
      {text.split('').map((ch, i) =>
        /\d/.test(ch) ? (
          <Digit key={i} d={Number(ch)} style={style} h={height} />
        ) : (
          <Text key={i} style={[style, { lineHeight: height, height }]}>
            {ch}
          </Text>
        ),
      )}
    </View>
  );
}

function Digit({ d, style, h }: { d: number; style: TextStyle; h: number }) {
  const y = useSharedValue(-d * h);
  useEffect(() => {
    y.value = withTiming(-d * h, { duration: 450, easing: Easing.out(Easing.back(1.6)) });
  }, [d, h, y]);
  const s = useAnimatedStyle(() => ({ transform: [{ translateY: y.value }] }));
  return (
    <View style={{ height: h, overflow: 'hidden', width: h * 0.62 }}>
      <Animated.View style={s}>
        {DIGITS.map((n) => (
          <Text key={n} style={[style, { height: h, lineHeight: h, textAlign: 'center' }]}>
            {n}
          </Text>
        ))}
      </Animated.View>
    </View>
  );
}
