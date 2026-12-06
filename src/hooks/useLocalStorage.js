import { useEffect, useState } from 'react';

const PREFIX = 'memory-lane:';

function read(key, fallback) {
  try {
    const raw = window.localStorage.getItem(key);
    return raw === null ? fallback : JSON.parse(raw);
  } catch {
    return fallback;
  }
}

/**
 * useState that remembers its value in localStorage.
 * Falls back to plain in-memory state if storage is unavailable
 * (private browsing, blocked cookies, corrupted data).
 */
export function useLocalStorage(key, initialValue) {
  const storageKey = PREFIX + key;
  const [value, setValue] = useState(() => read(storageKey, initialValue));

  useEffect(() => {
    try {
      window.localStorage.setItem(storageKey, JSON.stringify(value));
    } catch {
      /* storage full or unavailable: keep working in memory */
    }
  }, [storageKey, value]);

  return [value, setValue];
}
