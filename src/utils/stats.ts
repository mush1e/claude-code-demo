import type { Todo } from '../types/todo';
import { isToday } from './dates';

export interface TodoStats {
  total: number;
  completed: number;
  completionRate: number;
  todayCount: number;
  streak: number;
}

export function computeStats(todos: Todo[]): TodoStats {
  const total = todos.length;
  const completed = todos.filter((t) => t.completed).length;
  const completionRate = total === 0 ? 0 : Math.round((completed / total) * 100);
  const todayCount = todos.filter(
    (t) => t.completedAt && isToday(t.completedAt)
  ).length;

  const streak = computeStreak(todos);

  return { total, completed, completionRate, todayCount, streak };
}

function computeStreak(todos: Todo[]): number {
  const completionDates = todos
    .filter((t) => t.completedAt)
    .map((t) => {
      const d = new Date(t.completedAt!);
      return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
    });

  const uniqueDates = [...new Set(completionDates)].sort().reverse();

  if (uniqueDates.length === 0) return 0;

  const today = new Date();
  const todayStr = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}-${String(today.getDate()).padStart(2, '0')}`;

  if (uniqueDates[0] !== todayStr) return 0;

  let streak = 1;
  for (let i = 1; i < uniqueDates.length; i++) {
    const prev = new Date(uniqueDates[i - 1] + 'T00:00:00');
    const curr = new Date(uniqueDates[i] + 'T00:00:00');
    const diffDays = (prev.getTime() - curr.getTime()) / (1000 * 60 * 60 * 24);
    if (diffDays === 1) {
      streak++;
    } else {
      break;
    }
  }

  return streak;
}
