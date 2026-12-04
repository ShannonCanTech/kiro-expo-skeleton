import { Tabs } from 'expo-router';
import { useTheme } from '@/core/theme';

export default function CaloriesLayout() {
  const t = useTheme();
  return (
    <Tabs
      screenOptions={{
        headerStyle: { backgroundColor: t.card },
        headerTintColor: t.text,
        tabBarStyle: { backgroundColor: t.card },
        tabBarActiveTintColor: t.primary,
      }}>
      <Tabs.Screen name="index" options={{ title: 'Today' }} />
      <Tabs.Screen name="settings" options={{ title: 'Goal' }} />
    </Tabs>
  );
}
