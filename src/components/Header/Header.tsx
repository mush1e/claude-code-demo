import { SearchBar } from '../SearchBar/SearchBar';
import styles from './Header.module.css';

interface HeaderProps {
  onAddTodo: () => void;
  searchRef: React.RefObject<HTMLInputElement | null>;
}

export function Header({ onAddTodo, searchRef }: HeaderProps) {
  return (
    <header className={styles.header}>
      <h1 className={styles.title}>Tasks</h1>
      <SearchBar ref={searchRef} />
      <div className={styles.spacer} />
      <button className={styles.addBtn} onClick={onAddTodo}>
        <span>+</span> New Task <span className={styles.kbd}>N</span>
      </button>
    </header>
  );
}
