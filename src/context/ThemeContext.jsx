import { useEffect } from 'react';
import { useLocalStorage } from '@/hooks/useLocalStorage';
import { ThemeContext } from './ThemeContextInstance';

export function ThemeProvider({ children }) {
  const [darkMode, setDarkMode] = useLocalStorage('theme_dark_mode', false);

  useEffect(() => {
    const root = document.documentElement;
    if (darkMode) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [darkMode]);

  const toggleTheme = () => setDarkMode((prev) => !prev);

  return (
    <ThemeContext.Provider value={{ darkMode, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}
