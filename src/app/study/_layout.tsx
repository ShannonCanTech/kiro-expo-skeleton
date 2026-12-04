import { Tabs } from 'expo-router';
import { useTheme } from '@/core/theme';

export default function StudyLayout() {
  const t = useTheme();
  return (
    <Tabs
      screenOptions={{
        headerStyle: { backgroundColor: t.card },
        headerTintColor: t.text,
        tabBarStyle: { backgroundColor: t.card },
        tabBarActiveTintColor: t.primary,
      }}>
      <Tabs.Screen name="index" options={{ title: 'Cards' }} />
      <Tabs.Screen name="quiz" options={{ title: 'Quiz' }} />
    </Tabs>
  );
}
