import { useState } from 'react';
import { useCards } from '@/apps/study/store';
import { Body, Button, Card, Field, Screen } from '@/core/ui';

export default function Cards() {
  const { cards, add, remove } = useCards();
  const [front, setFront] = useState('');
  const [back, setBack] = useState('');

  const save = () => {
    if (!front.trim() || !back.trim()) return;
    add(front.trim(), back.trim());
    setFront('');
    setBack('');
  };

  return (
    <Screen>
      <Card>
        <Field placeholder="Front (question)" value={front} onChangeText={setFront} />
        <Field placeholder="Back (answer)" value={back} onChangeText={setBack} />
        <Button label="Add card" onPress={save} />
      </Card>
      {cards.length === 0 && <Body muted>No cards yet.</Body>}
      {cards.map((c) => (
        <Card key={c.id}>
          <Body>{c.front}</Body>
          <Body muted>{c.back}</Body>
          <Button label="Delete" variant="danger" onPress={() => remove(c.id)} />
        </Card>
      ))}
    </Screen>
  );
}
