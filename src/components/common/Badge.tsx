import styles from './Badge.module.css';
import type { Priority } from '../../types/todo';

interface BadgeProps {
  children: React.ReactNode;
  variant?: Priority;
  onRemove?: () => void;
}

export function Badge({ children, variant, onRemove }: BadgeProps) {
  const classes = [
    styles.badge,
    variant ? styles[variant] : '',
    onRemove ? styles.removable : '',
  ].filter(Boolean).join(' ');

  return (
    <span className={classes} onClick={onRemove}>
      {children}
      {onRemove && <span className={styles.removeBtn}>&times;</span>}
    </span>
  );
}
