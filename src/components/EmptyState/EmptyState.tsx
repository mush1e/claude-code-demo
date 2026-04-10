import styles from './EmptyState.module.css';

interface EmptyStateProps {
  hasAnyTodos: boolean;
  hasSearch: boolean;
}

export function EmptyState({ hasAnyTodos, hasSearch }: EmptyStateProps) {
  if (hasSearch) {
    return (
      <div className={styles.empty}>
        <div className={styles.icon}>&#128270;</div>
        <div className={styles.title}>No matching tasks</div>
        <div className={styles.subtitle}>
          Try adjusting your search or filters to find what you're looking for.
        </div>
      </div>
    );
  }

  if (hasAnyTodos) {
    return (
      <div className={styles.empty}>
        <div className={styles.icon}>&#127881;</div>
        <div className={styles.title}>All caught up!</div>
        <div className={styles.subtitle}>
          No tasks match the current filter. Switch views to see other tasks.
        </div>
      </div>
    );
  }

  return (
    <div className={styles.empty}>
      <div className={styles.icon}>&#9997;</div>
      <div className={styles.title}>No tasks yet</div>
      <div className={styles.subtitle}>
        Create your first task to get started. Press{' '}
        <span className={styles.kbd}>N</span> or click the button above.
      </div>
    </div>
  );
}
