import { router } from 'expo-router';
import { View } from 'react-native';

import { KipSays } from '@/components/mascot';
import { MixPicker } from '@/components/mix-picker';
import { Screen } from '@/components/screen';
import { Text } from '@/components/text';
import { Space } from '@/constants/theme';
import { useApp } from '@/hooks/use-app';
import { useToday } from '@/hooks/use-today';

export default function MixScreen() {
  const app = useApp();
  const today = useToday();
  const locked = Boolean(app.learned[today]);
  return (
    <Screen safeTop={false}>
      <Text variant="display" style={{ marginBottom: Space.lg }}>
        Your mix
      </Text>
      <KipSays mood="think" size={48}>
        {locked ? 'You already learned today’s Spark, so changes start tomorrow.' : 'Changes apply right away, including today’s Spark.'}
      </KipSays>
      <View style={{ height: Space.xl }} />
      <MixPicker
        initial={app.prefs}
        cta="Save my mix"
        onSave={(p) => {
          app.setPrefs(p);
          if (router.canGoBack()) router.back();
          else router.replace('/');
        }}
      />
    </Screen>
  );
}
