import { newId, useStoredState } from '@/core/storage';

export type Entry = { id: string; name: string; kcal: number; day: string };

export const today = () => new Date().toISOString().slice(0, 10);

export function useCalories() {
  const [entries, setEntries, ready] = useStoredState<Entry[]>('cal.entries', []);
  const [goal, setGoal] = useStoredState<number>('cal.goal', 2000);
  const todays = entries.filter((e) => e.day === today());
  const total = todays.reduce((sum, e) => sum + e.kcal, 0);
  const add = (name: string, kcal: number) => setEntries((e) => [...e, { id: newId(), name, kcal, day: today() }]);
  const remove = (id: string) => setEntries((e) => e.filter((x) => x.id !== id));
  return { todays, total, goal, setGoal, add, remove, ready };
}
