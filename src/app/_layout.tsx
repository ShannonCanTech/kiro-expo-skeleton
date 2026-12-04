import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useTheme } from '@/core/theme';

export default function RootLayout() {
  const t = useTheme();
  return (
    <>
      <StatusBar style="auto" />
      <Stack screenOptions={{ headerStyle: { backgroundColor: t.card }, headerTintColor: t.text }}>
        <Stack.Screen name="index" options={{ title: 'Kiro Expo Skeleton' }} />
        <Stack.Screen name="study" options={{ headerShown: false }} />
        <Stack.Screen name="calories" options={{ headerShown: false }} />
      </Stack>
    </>
  );
}
