export type Priority = 'low' | 'medium' | 'high' | 'urgent';

export type SortField = 'createdAt' | 'dueDate' | 'priority' | 'title';
export type SortDirection = 'asc' | 'desc';
export type StatusFilter = 'all' | 'active' | 'completed';

export interface Todo {
  id: string;
  title: string;
  description: string;
  completed: boolean;
  priority: Priority;
  dueDate: string | null;
  categories: string[];
  createdAt: string;
  completedAt: string | null;
  order: number;
}

export interface FilterState {
  status: StatusFilter;
  priority: Priority | 'all';
  category: string | 'all';
  sort: SortField;
  sortDirection: SortDirection;
}

export type TodoAction =
  | { type: 'ADD_TODO'; payload: Omit<Todo, 'id' | 'createdAt' | 'completedAt' | 'order'> }
  | { type: 'UPDATE_TODO'; payload: { id: string; updates: Partial<Todo> } }
  | { type: 'DELETE_TODO'; payload: string }
  | { type: 'TOGGLE_TODO'; payload: string }
  | { type: 'REORDER_TODOS'; payload: { activeId: string; overId: string } }
  | { type: 'LOAD_TODOS'; payload: Todo[] };
