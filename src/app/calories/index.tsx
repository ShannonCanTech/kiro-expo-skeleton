import { useState } from 'react';
import { useCalories } from '@/apps/calories/store';
import { Body, Button, Card, Field, Screen, Title } from '@/core/ui';

export default function Today() {
  const { todays, total, goal, add, remove } = useCalories();
  const [name, setName] = useState('');
  const [kcal, setKcal] = useState('');

  const save = () => {
    const n = Number(kcal);
    if (!name.trim() || !Number.isFinite(n) || n <= 0) return;
    add(name.trim(), Math.round(n));
    setName('');
    setKcal('');
  };

  return (
    <Screen>
      <Card>
        <Title>
          {total} / {goal} kcal
        </Title>
        <Body muted>{goal - total >= 0 ? `${goal - total} left today` : `${total - goal} over`}</Body>
      </Card>
      <Card>
        <Field placeholder="Food" value={name} onChangeText={setName} />
        <Field placeholder="Calories" value={kcal} onChangeText={setKcal} keyboardType="numeric" />
        <Button label="Add" onPress={save} />
      </Card>
      {todays.map((e) => (
        <Card key={e.id}>
          <Body>
            {e.name}: {e.kcal} kcal
          </Body>
          <Button label="Delete" variant="danger" onPress={() => remove(e.id)} />
        </Card>
      ))}
    </Screen>
  );
}
