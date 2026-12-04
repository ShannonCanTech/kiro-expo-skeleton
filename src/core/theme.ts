import { useColorScheme } from 'react-native';

const light = { bg: '#f6f7f9', card: '#ffffff', text: '#111827', muted: '#6b7280', border: '#e5e7eb', primary: '#2563eb', onPrimary: '#ffffff', danger: '#dc2626' };
const dark = { bg: '#0b0f14', card: '#161b22', text: '#f3f4f6', muted: '#9ca3af', border: '#262d36', primary: '#60a5fa', onPrimary: '#0b0f14', danger: '#f87171' };

export const space = { xs: 4, sm: 8, md: 16, lg: 24 } as const;
export const radius = 12;

export type Theme = typeof light;

/** Returns the palette for the current light/dark mode. */
export function useTheme(): Theme {
  return useColorScheme() === 'dark' ? dark : light;
}
