import { BigShouldersDisplay_800ExtraBold, BigShouldersDisplay_900Black } from '@expo-google-fonts/big-shoulders-display';
import { Inter_400Regular, Inter_500Medium, Inter_600SemiBold, Inter_700Bold, useFonts } from '@expo-google-fonts/inter';
import { JetBrainsMono_500Medium, JetBrainsMono_700Bold } from '@expo-google-fonts/jetbrains-mono';
import { DarkTheme, DefaultTheme, router, Stack, ThemeProvider } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { StatusBar } from 'expo-status-bar';
import { useEffect } from 'react';
import { Platform } from 'react-native';

import { Fonts, Palette } from '@/constants/theme';
import { ActivityProvider } from '@/hooks/use-activity';
import { AppProvider } from '@/hooks/use-app';
import { onPushTap } from '@/lib/push';
import { useScheme } from '@/hooks/use-colors';

SplashScreen.preventAutoHideAsync().catch(() => {});

// Web: a clearly visible keyboard focus ring (yellow with an ink edge).
if (Platform.OS === 'web' && typeof document !== 'undefined' && !document.getElementById('spark-focus')) {
  const style = document.createElement('style');
  style.id = 'spark-focus';
  style.textContent =
    ':focus-visible{outline:3px solid #FFD21F !important;outline-offset:2px;box-shadow:0 0 0 5px #111110 !important;border-radius:3px}';
  document.head.appendChild(style);
}

export default function RootLayout() {
  const [loaded, fontError] = useFonts({
    BigShouldersDisplay_800ExtraBold,
    BigShouldersDisplay_900Black,
    Inter_400Regular,
    Inter_500Medium,
    Inter_600SemiBold,
    Inter_700Bold,
    JetBrainsMono_500Medium,
    JetBrainsMono_700Bold,
  });

  useEffect(() => {
    if (loaded || fontError) SplashScreen.hideAsync().catch(() => {});
  }, [loaded, fontError]);

  if (!loaded && !fontError) return null;

  return (
    <AppProvider>
      <ActivityProvider>
        <Navigation />
      </ActivityProvider>
    </AppProvider>
  );
}

/** Lives inside AppProvider so it can follow the in-app theme setting. */
function Navigation() {
  const scheme = useScheme();
  const c = Palette[scheme];
  const base = scheme === 'dark' ? DarkTheme : DefaultTheme;
  const theme = {
    ...base,
    colors: { ...base.colors, background: c.background, card: c.surface, text: c.text, border: c.line, primary: c.text },
  };

  // Tapping a reply notification opens that thread.
  useEffect(() => onPushTap((url) => router.push(url as never)), []);

  return (
    <ThemeProvider value={theme}>
      <StatusBar style={scheme === 'dark' ? 'light' : 'dark'} />
      <Stack
        screenOptions={{
          headerTitleStyle: { fontFamily: Fonts.monoBold, fontSize: 13 },
          headerShadowVisible: false,
          headerStyle: { backgroundColor: c.background },
          headerTintColor: c.text,
          contentStyle: { backgroundColor: c.background },
        }}>
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen name="lesson/[day]" options={{ title: '', headerBackTitle: 'Back' }} />
        <Stack.Screen name="mix" options={{ presentation: 'modal', title: 'YOUR MIX' }} />
        <Stack.Screen name="welcome" options={{ headerShown: false, gestureEnabled: false }} />
        <Stack.Screen name="thread/[id]" options={{ title: 'THREAD', headerBackTitle: 'Back' }} />
        <Stack.Screen name="thread/new" options={{ presentation: 'modal', title: 'NEW THREAD' }} />
        <Stack.Screen name="room/[day]" options={{ title: 'ROOM', headerBackTitle: 'Back' }} />
        <Stack.Screen name="mine" options={{ title: 'YOUR POSTS', headerBackTitle: 'Back' }} />
        <Stack.Screen name="notes" options={{ title: 'YOUR NOTES', headerBackTitle: 'Back' }} />
        <Stack.Screen name="library" options={{ title: 'LIBRARY', headerBackTitle: 'Back' }} />
        <Stack.Screen name="activity" options={{ title: 'ACTIVITY', headerBackTitle: 'Back' }} />
        <Stack.Screen name="account" options={{ title: 'ACCOUNT & SAFETY', headerBackTitle: 'Back' }} />
        <Stack.Screen name="journal/index" options={{ title: 'JOURNAL', headerBackTitle: 'Back' }} />
        <Stack.Screen name="journal/[id]" options={{ title: 'JOURNAL', headerBackTitle: 'Back' }} />
      </Stack>
    </ThemeProvider>
  );
}
