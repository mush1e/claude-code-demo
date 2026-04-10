import { useTodoContext } from '../../context/TodoContext';
import styles from './StatsPanel.module.css';

const CIRCUMFERENCE = 2 * Math.PI * 20;

export function StatsPanel() {
  const { stats } = useTodoContext();

  const offset = CIRCUMFERENCE - (stats.completionRate / 100) * CIRCUMFERENCE;

  return (
    <div className={styles.panel}>
      <div className={styles.ringWrapper}>
        <svg className={styles.ring} viewBox="0 0 48 48">
          <circle className={styles.ringBg} cx="24" cy="24" r="20" />
          <circle
            className={styles.ringFg}
            cx="24"
            cy="24"
            r="20"
            strokeDasharray={CIRCUMFERENCE}
            strokeDashoffset={offset}
            transform="rotate(-90 24 24)"
          />
          <text className={styles.ringText} x="24" y="24">
            {stats.completionRate}%
          </text>
        </svg>
        <div className={styles.ringLabel}>
          <div className={styles.ringLabelTitle}>
            {stats.completed}/{stats.total}
          </div>
          tasks completed
        </div>
      </div>
      <div className={styles.stats}>
        <div className={styles.stat}>
          <div className={styles.statValue}>{stats.todayCount}</div>
          <div className={styles.statLabel}>Today</div>
        </div>
        <div className={styles.stat}>
          <div className={styles.statValue}>{stats.streak}</div>
          <div className={styles.statLabel}>Streak</div>
        </div>
      </div>
    </div>
  );
}
