import { useLocalStorage } from './hooks/useLocalStorage';
import './App.css';

function App() {
  // ── Example 1: Dark Mode toggle (boolean) ─────────────────────────────
  const [theme, setTheme] = useLocalStorage('theme', 'light');

  // ── Example 2: Counter (number) ───────────────────────────────────────
  const [count, setCount] = useLocalStorage('count', 0);

  // ── Example 3: Username (string) ──────────────────────────────────────
  const [username, setUsername] = useLocalStorage('username', '');

  // ── Example 4: To-do list (array of objects) ──────────────────────────
  const [todos, setTodos] = useLocalStorage('todos', []);

  const addTodo = () => {
    const text = prompt('What needs to be done?');
    if (text && text.trim()) {
      setTodos([...todos, { id: Date.now(), text: text.trim(), done: false }]);
    }
  };

  const toggleTodo = (id) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, done: !todo.done } : todo
      )
    );
  };

  const removeTodo = (id) => {
    setTodos(todos.filter((todo) => todo.id !== id));
  };

  const clearAllStorage = () => {
    if (confirm('Clear all localStorage data? This will reset the demo.')) {
      window.localStorage.clear();
      window.location.reload();
    }
  };

  const isDark = theme === 'dark';

  return (
    <div className={`app ${isDark ? 'app--dark' : 'app--light'}`}>
      <header className="app-header">
        <h1 className="app-title">💾 useLocalStorage Hook Demo</h1>
        <p className="app-subtitle">
          A custom React hook that behaves like <code>useState</code> but
          auto-saves to <code>localStorage</code>. Refresh the page — your data survives!
        </p>
      </header>

      <main className="app-main">
        {/* ── Example 1: Dark Mode Toggle ────────────────────────── */}
        <section className="demo-card">
          <header className="demo-header">
            <h2 className="demo-title">🌓 Example 1 — Dark Mode</h2>
            <span className="demo-badge">Type: string</span>
          </header>
          <p className="demo-description">
            A boolean-like toggle stored as a string. Switch the theme, refresh
            the page — it stays where you left it.
          </p>
          <button
            className="toggle-button"
            onClick={() => setTheme(isDark ? 'light' : 'dark')}
          >
            {isDark ? '☀️ Switch to Light Mode' : '🌙 Switch to Dark Mode'}
          </button>
          <div className="demo-state">
            <span className="state-label">Current value:</span>
            <code className="state-value">"{theme}"</code>
          </div>
        </section>

        {/* ── Example 2: Counter ─────────────────────────────────── */}
        <section className="demo-card">
          <header className="demo-header">
            <h2 className="demo-title">🔢 Example 2 — Counter</h2>
            <span className="demo-badge">Type: number</span>
          </header>
          <p className="demo-description">
            A number that persists between refreshes. Increment it, close the
            browser, and come back — the count is still there.
          </p>
          <div className="counter-controls">
            <button
              className="counter-button"
              onClick={() => setCount(count - 1)}
            >
              − Decrement
            </button>
            <span className="counter-value">{count}</span>
            <button
              className="counter-button"
              onClick={() => setCount(count + 1)}
            >
              + Increment
            </button>
          </div>
          <button
            className="reset-button"
            onClick={() => setCount(0)}
          >
            Reset to 0
          </button>
        </section>

        {/* ── Example 3: Username ────────────────────────────────── */}
        <section className="demo-card">
          <header className="demo-header">
            <h2 className="demo-title">👤 Example 3 — Username</h2>
            <span className="demo-badge">Type: string</span>
          </header>
          <p className="demo-description">
            A text input that auto-saves on every keystroke. Type your name,
            refresh, and it stays.
          </p>
          <input
            type="text"
            className="username-input"
            placeholder="Type your name..."
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />
          {username && (
            <div className="username-greeting">
              👋 Hello, <strong>{username}</strong>!
            </div>
          )}
        </section>

        {/* ── Example 4: To-do list ──────────────────────────────── */}
        <section className="demo-card demo-card--wide">
          <header className="demo-header">
            <h2 className="demo-title">📝 Example 4 — To-do List</h2>
            <span className="demo-badge">Type: array of objects</span>
          </header>
          <p className="demo-description">
            A complex data structure (an array of objects). Add tasks, check
            them off, refresh the page — your list is still there.
          </p>
          <button className="add-todo-button" onClick={addTodo}>
            + Add a task
          </button>
          {todos.length === 0 ? (
            <p className="empty-list">No tasks yet. Click the button above to add one.</p>
          ) : (
            <ul className="todo-list">
              {todos.map((todo) => (
                <li
                  key={todo.id}
                  className={`todo-item ${todo.done ? 'todo-item--done' : ''}`}
                >
                  <label className="todo-label">
                    <input
                      type="checkbox"
                      checked={todo.done}
                      onChange={() => toggleTodo(todo.id)}
                    />
                    <span className="todo-text">{todo.text}</span>
                  </label>
                  <button
                    className="todo-remove"
                    onClick={() => removeTodo(todo.id)}
                  >
                    ✕
                  </button>
                </li>
              ))}
            </ul>
          )}
        </section>

        {/* ── Debug panel — show raw localStorage ───────────────── */}
        <section className="demo-card demo-card--wide debug-card">
          <header className="demo-header">
            <h2 className="demo-title">🔍 Raw localStorage contents</h2>
            <button className="clear-all-button" onClick={clearAllStorage}>
              🗑️ Clear all storage
            </button>
          </header>
          <pre className="debug-content">
{JSON.stringify(
  {
    theme: localStorage.getItem('theme'),
    count: localStorage.getItem('count'),
    username: localStorage.getItem('username'),
    todos: localStorage.getItem('todos'),
  },
  null,
  2
)}
          </pre>
          <p className="debug-note">
            ☝️ This panel reads <code>localStorage</code> directly. Notice how
            it always reflects the latest state — that's the <code>useEffect</code>
            backup in action.
          </p>
        </section>
      </main>

      <footer className="app-footer">
        <p>
          Built with React + Vite · Demonstrates a custom <code>useLocalStorage</code> hook
        </p>
      </footer>
    </div>
  );
}

export default App;
