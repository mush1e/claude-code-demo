import { createContext, useContext, useState, useMemo, type ReactNode, type Dispatch } from 'react';
import type { Todo, TodoAction, FilterState } from '../types/todo';
import { useTodos } from '../hooks/useTodos';
import { filterTodos, getUniqueCategories } from '../utils/filters';
import { computeStats, type TodoStats } from '../utils/stats';

interface TodoContextType {
  todos: Todo[];
  filteredTodos: Todo[];
  dispatch: Dispatch<TodoAction>;
  filters: FilterState;
  setFilters: Dispatch<React.SetStateAction<FilterState>>;
  searchQuery: string;
  setSearchQuery: Dispatch<React.SetStateAction<string>>;
  categories: string[];
  stats: TodoStats;
}

const TodoContext = createContext<TodoContextType | null>(null);

const DEFAULT_FILTERS: FilterState = {
  status: 'all',
  priority: 'all',
  category: 'all',
  sort: 'createdAt',
  sortDirection: 'desc',
};

export function TodoProvider({ children }: { children: ReactNode }) {
  const { todos, dispatch } = useTodos();
  const [filters, setFilters] = useState<FilterState>(DEFAULT_FILTERS);
  const [searchQuery, setSearchQuery] = useState('');

  const filteredTodos = useMemo(
    () => filterTodos(todos, filters, searchQuery),
    [todos, filters, searchQuery]
  );

  const categories = useMemo(() => getUniqueCategories(todos), [todos]);
  const stats = useMemo(() => computeStats(todos), [todos]);

  const value = useMemo(
    () => ({
      todos,
      filteredTodos,
      dispatch,
      filters,
      setFilters,
      searchQuery,
      setSearchQuery,
      categories,
      stats,
    }),
    [todos, filteredTodos, dispatch, filters, searchQuery, categories, stats]
  );

  return <TodoContext.Provider value={value}>{children}</TodoContext.Provider>;
}

export function useTodoContext() {
  const ctx = useContext(TodoContext);
  if (!ctx) throw new Error('useTodoContext must be used within TodoProvider');
  return ctx;
}
