import { useTodoContext } from '../../context/TodoContext';
import type { Priority, SortField, SortDirection } from '../../types/todo';
import styles from './FilterBar.module.css';

export function FilterBar() {
  const { filters, setFilters, filteredTodos } = useTodoContext();

  return (
    <div className={styles.bar}>
      <div className={styles.pills}>
        {(['all', 'active', 'completed'] as const).map((status) => (
          <button
            key={status}
            className={`${styles.pill} ${filters.status === status ? styles.active : ''}`}
            onClick={() => setFilters((f) => ({ ...f, status }))}
          >
            {status.charAt(0).toUpperCase() + status.slice(1)}
          </button>
        ))}
      </div>

      <select
        className={styles.select}
        value={filters.priority}
        onChange={(e) =>
          setFilters((f) => ({ ...f, priority: e.target.value as Priority | 'all' }))
        }
      >
        <option value="all">All Priorities</option>
        <option value="urgent">Urgent</option>
        <option value="high">High</option>
        <option value="medium">Medium</option>
        <option value="low">Low</option>
      </select>

      <select
        className={styles.select}
        value={`${filters.sort}-${filters.sortDirection}`}
        onChange={(e) => {
          const [sort, dir] = e.target.value.split('-') as [SortField, SortDirection];
          setFilters((f) => ({ ...f, sort, sortDirection: dir }));
        }}
      >
        <option value="createdAt-desc">Newest first</option>
        <option value="createdAt-asc">Oldest first</option>
        <option value="priority-asc">Priority: High to Low</option>
        <option value="priority-desc">Priority: Low to High</option>
        <option value="dueDate-asc">Due date: Soonest</option>
        <option value="dueDate-desc">Due date: Latest</option>
        <option value="title-asc">A &rarr; Z</option>
        <option value="title-desc">Z &rarr; A</option>
      </select>

      <div className={styles.spacer} />

      <span className={styles.count}>
        {filteredTodos.length} task{filteredTodos.length !== 1 ? 's' : ''}
      </span>
    </div>
  );
}
