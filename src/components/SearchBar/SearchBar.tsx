import { forwardRef, useState, useEffect } from 'react';
import { useTodoContext } from '../../context/TodoContext';
import styles from './SearchBar.module.css';

export const SearchBar = forwardRef<HTMLInputElement>(function SearchBar(_, ref) {
  const { setSearchQuery } = useTodoContext();
  const [localQuery, setLocalQuery] = useState('');

  useEffect(() => {
    const timer = setTimeout(() => setSearchQuery(localQuery), 200);
    return () => clearTimeout(timer);
  }, [localQuery, setSearchQuery]);

  return (
    <div className={styles.wrapper}>
      <span className={styles.icon}>&#128269;</span>
      <input
        ref={ref}
        className={styles.input}
        type="text"
        placeholder="Search tasks..."
        value={localQuery}
        onChange={(e) => setLocalQuery(e.target.value)}
      />
      <span className={styles.kbd}>/</span>
    </div>
  );
});
