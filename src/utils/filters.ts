import type { Todo, FilterState, Priority } from '../types/todo';

const PRIORITY_ORDER: Record<Priority, number> = {
  urgent: 0,
  high: 1,
  medium: 2,
  low: 3,
};

export function filterTodos(
  todos: Todo[],
  filters: FilterState,
  searchQuery: string
): Todo[] {
  let result = [...todos];

  if (searchQuery.trim()) {
    const q = searchQuery.toLowerCase();
    result = result.filter(
      (t) =>
        t.title.toLowerCase().includes(q) ||
        t.description.toLowerCase().includes(q) ||
        t.categories.some((c) => c.toLowerCase().includes(q))
    );
  }

  if (filters.status !== 'all') {
    const isCompleted = filters.status === 'completed';
    result = result.filter((t) => t.completed === isCompleted);
  }

  if (filters.priority !== 'all') {
    result = result.filter((t) => t.priority === filters.priority);
  }

  if (filters.category !== 'all') {
    result = result.filter((t) => t.categories.includes(filters.category));
  }

  result.sort((a, b) => {
    const dir = filters.sortDirection === 'asc' ? 1 : -1;

    switch (filters.sort) {
      case 'priority':
        return (PRIORITY_ORDER[a.priority] - PRIORITY_ORDER[b.priority]) * dir;
      case 'dueDate': {
        if (!a.dueDate && !b.dueDate) return 0;
        if (!a.dueDate) return 1;
        if (!b.dueDate) return -1;
        return (new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime()) * dir;
      }
      case 'title':
        return a.title.localeCompare(b.title) * dir;
      case 'createdAt':
      default:
        return (new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime()) * dir;
    }
  });

  return result;
}

export function getUniqueCategories(todos: Todo[]): string[] {
  const cats = new Set<string>();
  todos.forEach((t) => t.categories.forEach((c) => cats.add(c)));
  return Array.from(cats).sort();
}
