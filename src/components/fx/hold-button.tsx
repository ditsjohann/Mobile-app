import { Ionicons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';
import { useState } from 'react';
import { Platform, Pressable, StyleSheet, View } from 'react-native';
import Animated, { Easing, useAnimatedStyle, useSharedValue, withSpring, withTiming } from 'react-native-reanimated';
import { scheduleOnRN } from 'react-native-worklets';

import { Fonts, INK, Radius, Stroke } from '@/constants/theme';
import { useColors } from '@/hooks/use-colors';
import { Text } from '../text';

const HOLD_MS = 1100;
const OFFSET = 5;

/** Press-and-hold to confirm: the color floods across, then fires `onComplete`. */
export function HoldButton({ label, color, onComplete }: { label: string; color: string; onComplete: () => void }) {
  const c = useColors();
  const [w, setW] = useState(0);
  const progress = useSharedValue(0);
  const press = useSharedValue(0);

  const done = () => {
    if (Platform.OS !== 'web') Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success).catch(() => {});
    onComplete();
  };
  const onPressIn = () => {
    if (Platform.OS !== 'web') Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light).catch(() => {});
    press.value = withSpring(1, { damping: 20, stiffness: 400 });
    progress.value = withTiming(1, { duration: HOLD_MS, easing: Easing.inOut(Easing.quad) }, (finished) => {
      if (finished) scheduleOnRN(done);
    });
  };
  const onPressOut = () => {
    press.value = withSpring(0);
    if (progress.value < 1) progress.value = withTiming(0, { duration: 280 });
  };

  const face = useAnimatedStyle(() => ({ transform: [{ translateX: press.value * OFFSET }, { translateY: press.value * OFFSET }] }));
  const fill = useAnimatedStyle(() => ({ width: `${progress.value * 100}%` }));

  return (
    <Pressable onPressIn={onPressIn} onPressOut={onPressOut} accessibilityRole="button" accessibilityLabel={label} style={{ marginRight: OFFSET, marginBottom: OFFSET }}>
      <View style={[styles.shadow, { backgroundColor: c.line }]} />
      <Animated.View onLayout={(e) => setW(e.nativeEvent.layout.width)} style={[styles.btn, { backgroundColor: INK, borderColor: c.line }, face]}>
        <View style={styles.row}>
          <Ionicons name="finger-print" size={22} color="#fff" />
          <Text style={styles.label}>{label}</Text>
        </View>
        {/* The flood reveals an ink copy of the label, clipped to the filled part. */}
        <Animated.View style={[styles.fill, { backgroundColor: color }, fill]}>
          <View style={[styles.row, styles.clipRow, { width: Math.max(0, w - Stroke.bold * 2) }]}>
            <Ionicons name="finger-print" size={22} color={INK} />
            <Text style={[styles.label, { color: INK }]}>{label}</Text>
          </View>
        </Animated.View>
      </Animated.View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  shadow: { position: 'absolute', top: OFFSET, left: OFFSET, right: -OFFSET, bottom: -OFFSET, borderRadius: Radius.md },
  btn: { height: 60, borderRadius: Radius.md, borderWidth: Stroke.bold, overflow: 'hidden', alignItems: 'center', justifyContent: 'center' },
  fill: { position: 'absolute', left: 0, top: 0, bottom: 0, overflow: 'hidden' },
  clipRow: { position: 'absolute', left: 0, top: 0, bottom: 0, justifyContent: 'center' },
  row: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  label: { fontFamily: Fonts.monoBold, fontSize: 13, letterSpacing: 1.4, textTransform: 'uppercase', color: '#fff' },
});
