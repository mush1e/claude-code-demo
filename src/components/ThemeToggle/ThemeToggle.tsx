import { useTheme } from '../../hooks/useTheme';
import styles from './ThemeToggle.module.css';

export function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();

  return (
    <button className={styles.toggle} onClick={toggleTheme}>
      <span className={styles.icon}>{theme === 'light' ? '\u263E' : '\u2600'}</span>
      {theme === 'light' ? 'Dark mode' : 'Light mode'}
    </button>
  );
}
