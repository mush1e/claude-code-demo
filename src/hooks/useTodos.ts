import { useReducer, useEffect } from 'react';
import type { Todo, TodoAction } from '../types/todo';
import { generateId } from '../utils/id';

const STORAGE_KEY = 'todos-app-data';

function todoReducer(state: Todo[], action: TodoAction): Todo[] {
  switch (action.type) {
    case 'ADD_TODO': {
      const maxOrder = state.length > 0 ? Math.max(...state.map((t) => t.order)) : -1;
      const newTodo: Todo = {
        ...action.payload,
        id: generateId(),
        createdAt: new Date().toISOString(),
        completedAt: null,
        order: maxOrder + 1,
      };
      return [newTodo, ...state];
    }
    case 'UPDATE_TODO':
      return state.map((t) =>
        t.id === action.payload.id ? { ...t, ...action.payload.updates } : t
      );
    case 'DELETE_TODO':
      return state.filter((t) => t.id !== action.payload);
    case 'TOGGLE_TODO':
      return state.map((t) =>
        t.id === action.payload
          ? {
              ...t,
              completed: !t.completed,
              completedAt: !t.completed ? new Date().toISOString() : null,
            }
          : t
      );
    case 'REORDER_TODOS': {
      const { activeId, overId } = action.payload;
      const oldIndex = state.findIndex((t) => t.id === activeId);
      const newIndex = state.findIndex((t) => t.id === overId);
      if (oldIndex === -1 || newIndex === -1) return state;
      const newState = [...state];
      const [moved] = newState.splice(oldIndex, 1);
      newState.splice(newIndex, 0, moved);
      return newState.map((t, i) => ({ ...t, order: i }));
    }
    case 'LOAD_TODOS':
      return action.payload;
    default:
      return state;
  }
}

function loadTodos(): Todo[] {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored ? JSON.parse(stored) : [];
  } catch {
    return [];
  }
}

export function useTodos() {
  const [todos, dispatch] = useReducer(todoReducer, [], loadTodos);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
    } catch {
      // quota exceeded
    }
  }, [todos]);

  return { todos, dispatch };
}
