# useLocalStorage Custom Hook Demo 💾

A custom React hook that behaves exactly like `useState`, except it automatically backs up its value to the browser's `localStorage` on every change. The data survives page refreshes, browser restarts, and closing the tab.

## 🚀 Getting Started

```bash
npm install
npm run dev
```

Open `http://localhost:5173` in your browser.

## 📂 Project Structure

```
localstorage-hook-app/
├── index.html
├── package.json
├── vite.config.js
├── .gitignore
└── src/
    ├── main.jsx
    ├── App.jsx                       # Demo app with 4 examples + debug panel
    ├── App.css
    ├── index.css
    └── hooks/
        └── useLocalStorage.js        # ⭐ The custom hook
```

## ⭐ The Custom Hook

```js
import { useState, useEffect } from 'react';

export function useLocalStorage(key, initialValue) {
  // Lazy initialization — only reads localStorage on first render
  const [value, setValue] = useState(() => {
    if (typeof window === 'undefined') return initialValue;
    try {
      const stored = window.localStorage.getItem(key);
      return stored === null ? initialValue : JSON.parse(stored);
    } catch {
      return initialValue;
    }
  });

  // Auto-save to localStorage whenever the value changes
  useEffect(() => {
    if (typeof window === 'undefined') return;
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch (error) {
      console.warn(`useLocalStorage: could not write "${key}":`, error);
    }
  }, [key, value]);

  return [value, setValue];
}
```

### How to use it

```jsx
const [theme, setTheme] = useLocalStorage('theme', 'light');
const [count, setCount] = useLocalStorage('count', 0);
const [todos, setTodos] = useLocalStorage('todos', []);
```

It returns the same shape as `useState` — destructurable as `[value, setter]`.

## ✅ What This Demonstrates

| Concept | Implementation |
|---------|----------------|
| **Combining `useState` with `localStorage`** | The hook holds a React state and also writes it to localStorage |
| **Function form of `useState` for safe init** | `useState(() => { ... })` ensures localStorage is read ONCE, on mount |
| **`useEffect` to trigger auto-backup** | Watches `[key, value]` and writes to localStorage on every change |
| **JSON serialization** | `JSON.stringify` / `JSON.parse` so any value type (string, number, boolean, object, array) can be stored |
| **Error handling** | Falls back gracefully on corrupted JSON, quota exceeded, or private browsing |
| **SSR safety** | `typeof window === 'undefined'` checks |

## 🧪 Test Cases

### ✅ Normal Cases
1. **Toggle Dark Mode + refresh** → theme persists. The page comes back in the same mode you left it.
2. **Increment counter, close tab, reopen** → counter value still there. localStorage survives tab closure.
3. **Type a username, refresh** → username remains. Every keystroke triggers an auto-save.

### 🔍 Edge Cases
1. **Add multiple to-dos (complex data) + refresh** → the entire array of objects (with `id`, `text`, `done` fields) is preserved using JSON serialization
2. **Clear all storage via the button** → all four examples reset to their initial values; debug panel shows nulls
3. **Manually corrupt localStorage** → open DevTools → `localStorage.setItem('count', 'not a number')` → refresh → the hook detects invalid JSON and falls back to the initial value without crashing
4. **Different value types** → string (theme), number (counter), object/array (todos) — all handled by JSON.stringify/parse
5. **Multiple hooks in one component** → 4 independent `useLocalStorage` calls work in parallel without conflicts

## 🎓 Key Concepts Demonstrated

- **Custom hooks** — encapsulate reusable stateful logic. Any component can `import { useLocalStorage }` and get persistent state for free.
- **Lazy initialization of `useState`** — passing a function ensures expensive setup runs once, not on every render.
- **`useEffect` for synchronization** — tying React state to an external system (in this case, the browser storage).
- **Same API as `useState`** — the hook is a drop-in replacement, just adds persistence. No new learning curve for consumers.
