import type { Href } from 'expo-router';

export type MiniApp = { id: string; title: string; blurb: string; href: Href };

/**
 * Every sample app is listed here. To add one:
 *  1. put its logic in src/apps/<name>/ and its routes in src/app/<name>/
 *  2. add an entry below.
 */
export const apps: MiniApp[] = [
  { id: 'study', title: 'Study Cards', blurb: 'Flashcards you write and quiz yourself with.', href: '/study' },
  { id: 'calories', title: 'Calorie Counter', blurb: 'Log meals and track a daily goal.', href: '/calories' },
];
