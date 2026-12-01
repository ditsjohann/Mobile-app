import { Redirect } from 'expo-router';
import { Tabs } from 'expo-router/tabs';

import { InkTabBar } from '@/components/tab-bar';
import { useApp } from '@/hooks/use-app';

export default function TabsLayout() {
  const app = useApp();
  if (app.ready && !app.onboarded) return <Redirect href="/welcome" />;
  return (
    <Tabs tabBar={(props) => <InkTabBar {...props} />} screenOptions={{ headerShown: false }}>
      <Tabs.Screen name="index" options={{ title: 'Today' }} />
      <Tabs.Screen name="community" options={{ title: 'Community' }} />
      <Tabs.Screen name="journey" options={{ title: 'Journey' }} />
    </Tabs>
  );
}
