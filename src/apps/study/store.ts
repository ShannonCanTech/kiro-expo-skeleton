import { newId, useStoredState } from '@/core/storage';

export type Flashcard = { id: string; front: string; back: string };

export function useCards() {
  const [cards, setCards, ready] = useStoredState<Flashcard[]>('study.cards', []);
  const add = (front: string, back: string) => setCards((c) => [...c, { id: newId(), front, back }]);
  const remove = (id: string) => setCards((c) => c.filter((x) => x.id !== id));
  return { cards, add, remove, ready };
}
