import { router } from 'expo-router';
import { StyleSheet } from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';

import { Bubble, Kip } from '@/components/mascot';
import { MixPicker } from '@/components/mix-picker';
import { Screen } from '@/components/screen';
import { Text } from '@/components/text';
import { Space } from '@/constants/theme';
import { useApp } from '@/hooks/use-app';

export default function Welcome() {
  const app = useApp();
  return (
    <Screen>
      <Animated.View entering={FadeInDown.duration(500)} style={styles.hero}>
        <Kip size={110} mood="wow" />
        <Bubble side="bottom" style={{ alignSelf: 'stretch' }}>
          <Text variant="bodyMedium">Hi, I’m Kip! Every day I bring you one new thing to learn: a skill, a story, a step, an idea.</Text>
        </Bubble>
      </Animated.View>
      <Animated.View entering={FadeInDown.delay(150).duration(500)}>
        <Text variant="display" style={{ marginTop: Space.xxl }}>
          What do you want to learn?
        </Text>
        <Text variant="body" tone="textSecondary" style={{ marginTop: Space.sm, marginBottom: Space.xl }}>
          You can change this any time.
        </Text>
      </Animated.View>
      <Animated.View entering={FadeInDown.delay(300).duration(500)}>
        <MixPicker
          initial={app.prefs}
          cta="Start learning"
          onSave={(p) => {
            app.finishOnboarding(p);
            router.replace('/');
          }}
        />
      </Animated.View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  hero: { alignItems: 'flex-start', gap: Space.lg, marginTop: Space.lg },
});

