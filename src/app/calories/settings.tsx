import { useEffect, useState } from 'react';
import { useCalories } from '@/apps/calories/store';
import { Body, Button, Card, Field, Screen } from '@/core/ui';

export default function Goal() {
  const { goal, setGoal, ready } = useCalories();
  const [text, setText] = useState(String(goal));

  useEffect(() => {
    if (ready) setText(String(goal));
  }, [ready, goal]);

  const save = () => {
    const n = Number(text);
    if (Number.isFinite(n) && n > 0) setGoal(Math.round(n));
  };

  return (
    <Screen>
      <Card>
        <Body>Daily goal (kcal)</Body>
        <Field value={text} onChangeText={setText} keyboardType="numeric" />
        <Button label="Save" onPress={save} />
      </Card>
    </Screen>
  );
}
