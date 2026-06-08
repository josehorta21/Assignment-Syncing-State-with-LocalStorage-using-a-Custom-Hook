import { useState, useEffect } from 'react';

/**
 * useLocalStorage — a custom React hook that behaves like useState but
 * automatically syncs its value to the browser's localStorage on every change.
 *
 * The value survives page refreshes, browser restarts, and even closing
 * the tab — until the user manually clears their browser data.
 *
 * @param {string} key            The localStorage key under which to save the value
 * @param {*}      initialValue   The default value if nothing is in localStorage yet
 * @returns {[value, setValue]}   Same shape as useState — a value and a setter
 *
 * @example
 *   const [theme, setTheme] = useLocalStorage('theme', 'light');
 *   const [count, setCount] = useLocalStorage('count', 0);
 *   const [user, setUser]   = useLocalStorage('user', { name: '', email: '' });
 */
export function useLocalStorage(key, initialValue) {
  // ── STEP 1: Load initial value lazily ─────────────────────────────────
  // We pass a FUNCTION to useState (not the value directly) so the
  // localStorage read only happens once, on the first render. Without this,
  // every re-render would re-read localStorage — wasteful and unnecessary.
  const [value, setValue] = useState(() => {
    // Server-safe check: localStorage doesn't exist in Node/SSR environments
    if (typeof window === 'undefined') {
      return initialValue;
    }

    try {
      const stored = window.localStorage.getItem(key);
      // If there's no stored value, fall back to the initial value
      if (stored === null) {
        return initialValue;
      }
      // localStorage only stores strings, so we need to parse the JSON
      return JSON.parse(stored);
    } catch (error) {
      // If the stored value is corrupted (e.g. invalid JSON), fall back
      // to the initial value rather than crashing the app.
      console.warn(`useLocalStorage: could not parse value for key "${key}":`, error);
      return initialValue;
    }
  });

  // ── STEP 2: Sync to localStorage on every change ──────────────────────
  // useEffect with the value as a dependency runs whenever the value
  // changes. This is how we "watch" for state updates and auto-backup.
  useEffect(() => {
    if (typeof window === 'undefined') return;

    try {
      // Serialize to JSON so we can store any value type (string, number,
      // boolean, object, array, null)
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch (error) {
      // localStorage can throw QuotaExceededError if the user's storage
      // quota is full, or SecurityError in private browsing mode.
      console.warn(`useLocalStorage: could not write value for key "${key}":`, error);
    }
  }, [key, value]);

  // Return the same shape as useState — destructurable as [value, setter]
  return [value, setValue];
}
