import { useState, type ReactNode } from 'react';
import { useTodoContext } from '../../context/TodoContext';
import { StatsPanel } from '../Stats/StatsPanel';
import { ThemeToggle } from '../ThemeToggle/ThemeToggle';
import styles from './Layout.module.css';

interface LayoutProps {
  children: ReactNode;
}

export function Layout({ children }: LayoutProps) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { filters, setFilters, categories, todos } = useTodoContext();

  const activeTodos = todos.filter((t) => !t.completed).length;
  const completedTodos = todos.filter((t) => t.completed).length;

  return (
    <div className={styles.layout}>
      <button
        className={styles.mobileMenuBtn}
        onClick={() => setSidebarOpen(true)}
        aria-label="Open menu"
      >
        &#9776;
      </button>

      <div
        className={`${styles.overlay} ${sidebarOpen ? styles.visible : ''}`}
        onClick={() => setSidebarOpen(false)}
      />

      <aside className={`${styles.sidebar} ${sidebarOpen ? styles.open : ''}`}>
        <div className={styles.sidebarHeader}>
          <div className={styles.logo}>
            <div className={styles.logoIcon}>&#10003;</div>
            Taskflow
          </div>
        </div>

        <div className={styles.sidebarSection}>
          <div className={styles.sidebarLabel}>Views</div>
          <button
            className={`${styles.sidebarItem} ${filters.status === 'all' ? styles.active : ''}`}
            onClick={() => { setFilters((f) => ({ ...f, status: 'all' })); setSidebarOpen(false); }}
          >
            <span>&#9744;</span> All Tasks
            <span className={styles.sidebarItemCount}>{todos.length}</span>
          </button>
          <button
            className={`${styles.sidebarItem} ${filters.status === 'active' ? styles.active : ''}`}
            onClick={() => { setFilters((f) => ({ ...f, status: 'active' })); setSidebarOpen(false); }}
          >
            <span>&#9675;</span> Active
            <span className={styles.sidebarItemCount}>{activeTodos}</span>
          </button>
          <button
            className={`${styles.sidebarItem} ${filters.status === 'completed' ? styles.active : ''}`}
            onClick={() => { setFilters((f) => ({ ...f, status: 'completed' })); setSidebarOpen(false); }}
          >
            <span>&#10003;</span> Completed
            <span className={styles.sidebarItemCount}>{completedTodos}</span>
          </button>
        </div>

        {categories.length > 0 && (
          <div className={styles.sidebarSection}>
            <div className={styles.sidebarLabel}>Categories</div>
            <button
              className={`${styles.sidebarItem} ${filters.category === 'all' ? styles.active : ''}`}
              onClick={() => { setFilters((f) => ({ ...f, category: 'all' })); setSidebarOpen(false); }}
            >
              All Categories
            </button>
            {categories.map((cat) => (
              <button
                key={cat}
                className={`${styles.sidebarItem} ${filters.category === cat ? styles.active : ''}`}
                onClick={() => { setFilters((f) => ({ ...f, category: cat })); setSidebarOpen(false); }}
              >
                # {cat}
                <span className={styles.sidebarItemCount}>
                  {todos.filter((t) => t.categories.includes(cat)).length}
                </span>
              </button>
            ))}
          </div>
        )}

        <div className={styles.sidebarSection}>
          <StatsPanel />
        </div>

        <div className={styles.sidebarFooter}>
          <ThemeToggle />
        </div>
      </aside>

      <main className={styles.main}>{children}</main>
    </div>
  );
}
