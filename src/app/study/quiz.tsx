import { useState } from 'react';
import { useCards } from '@/apps/study/store';
import { Body, Button, Card, Screen, Title } from '@/core/ui';

export default function Quiz() {
  const { cards } = useCards();
  const [i, setI] = useState(0);
  const [shown, setShown] = useState(false);

  if (cards.length === 0) {
    return (
      <Screen>
        <Body muted>Add some cards first.</Body>
      </Screen>
    );
  }

  const card = cards[i % cards.length];
  const next = () => {
    setShown(false);
    setI((n) => (n + 1) % cards.length);
  };

  return (
    <Screen>
      <Body muted>
        Card {(i % cards.length) + 1} of {cards.length}
      </Body>
      <Card>
        <Title>{card.front}</Title>
        {shown && <Body>{card.back}</Body>}
      </Card>
      {shown ? <Button label="Next card" onPress={next} /> : <Button label="Show answer" onPress={() => setShown(true)} />}
    </Screen>
  );
}
