import AsyncStorage from '@react-native-async-storage/async-storage';
import { useCallback, useEffect, useRef, useState } from 'react';

/**
 * useState that persists to AsyncStorage (works on iOS, Android and web).
 * `ready` is false until the saved value has loaded.
 */
export function useStoredState<T>(key: string, initial: T) {
  const [value, setValue] = useState<T>(initial);
  const [ready, setReady] = useState(false);
  const latest = useRef(value);

  useEffect(() => {
    let alive = true;
    AsyncStorage.getItem(key)
      .then((raw) => {
        if (alive && raw != null) {
          latest.current = JSON.parse(raw) as T;
          setValue(latest.current);
        }
      })
      .catch(() => {})
      .finally(() => alive && setReady(true));
    return () => {
      alive = false;
    };
  }, [key]);

  /** Accepts a value or an updater, like React's setState. */
  const update = useCallback(
    (next: T | ((prev: T) => T)) => {
      const resolved = typeof next === 'function' ? (next as (p: T) => T)(latest.current) : next;
      latest.current = resolved;
      setValue(resolved);
      AsyncStorage.setItem(key, JSON.stringify(resolved)).catch(() => {});
    },
    [key],
  );

  return [value, update, ready] as const;
}

export const newId = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
