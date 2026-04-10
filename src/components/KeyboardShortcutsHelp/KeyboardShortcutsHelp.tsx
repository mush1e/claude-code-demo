import styles from './KeyboardShortcutsHelp.module.css';

const SHORTCUTS = [
  { key: 'N', label: 'Create new task' },
  { key: '/', label: 'Focus search' },
  { key: '?', label: 'Toggle this help' },
  { key: 'Esc', label: 'Close modal / clear' },
];

export function KeyboardShortcutsHelp() {
  return (
    <div className={styles.content}>
      <div className={styles.title}>Keyboard Shortcuts</div>
      <div className={styles.list}>
        {SHORTCUTS.map((s) => (
          <div key={s.key} className={styles.row}>
            <span className={styles.label}>{s.label}</span>
            <kbd className={styles.kbd}>{s.key}</kbd>
          </div>
        ))}
      </div>
    </div>
  );
}
