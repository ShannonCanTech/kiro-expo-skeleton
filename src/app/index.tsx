import { Link, Redirect } from 'expo-router';
import { Pressable } from 'react-native';
import { apps } from '@/core/registry';
import { Body, Card, Screen, Title } from '@/core/ui';

/**
 * Launcher. Set EXPO_PUBLIC_APP=study (or calories) to ship a single-app build
 * that skips this screen.
 */
export default function Launcher() {
  const only = apps.find((a) => a.id === process.env.EXPO_PUBLIC_APP);
  if (only) return <Redirect href={only.href} />;

  return (
    <Screen>
      <Body muted>Pick a sample app. Each one lives in its own folder.</Body>
      {apps.map((app) => (
        <Link key={app.id} href={app.href} asChild>
          <Pressable accessibilityRole="link">
            <Card>
              <Title>{app.title}</Title>
              <Body muted>{app.blurb}</Body>
            </Card>
          </Pressable>
        </Link>
      ))}
    </Screen>
  );
}
