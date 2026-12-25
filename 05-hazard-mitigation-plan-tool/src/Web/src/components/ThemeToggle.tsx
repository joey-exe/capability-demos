import { useEffect, useState } from 'react';
import { applyTheme, MyceliumTheme, readStoredTheme, THEME_STORAGE_KEY } from '../theme';

export function ThemeToggle() {
  const [theme, setTheme] = useState<MyceliumTheme>(readStoredTheme);

  useEffect(() => {
    applyTheme(theme);
  }, [theme]);

  useEffect(() => {
    const onStorage = (event: StorageEvent) => {
      if (event.key !== THEME_STORAGE_KEY) return;
      setTheme(event.newValue === 'command-dark' ? 'command-dark' : 'daylight');
    };
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, []);

  return (
    <>
      <p id="theme-status" className="sr-only" aria-live="polite">
        {theme === 'command-dark' ? 'Theme: Command Dark' : 'Theme: Daylight Technical'}
      </p>
      <div className="theme-switch" role="group" aria-label="Color theme">
      <span className="micro-label">Theme</span>
      <button
        type="button"
        className={theme === 'daylight' ? 'theme-opt is-active' : 'theme-opt'}
        data-theme-set="daylight"
        aria-pressed={theme === 'daylight'}
        onClick={() => setTheme('daylight')}
      >
        Daylight Technical
      </button>
      <button
        type="button"
        className={theme === 'command-dark' ? 'theme-opt is-active' : 'theme-opt'}
        data-theme-set="command-dark"
        aria-pressed={theme === 'command-dark'}
        onClick={() => setTheme('command-dark')}
      >
        Command Dark
      </button>
      </div>
    </>
  );
}
