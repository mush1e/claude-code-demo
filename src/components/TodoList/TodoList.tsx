import { AnimatePresence } from 'framer-motion';
import {
  DndContext,
  closestCenter,
  PointerSensor,
  KeyboardSensor,
  useSensor,
  useSensors,
  type DragEndEvent,
} from '@dnd-kit/core';
import {
  SortableContext,
  verticalListSortingStrategy,
  sortableKeyboardCoordinates,
} from '@dnd-kit/sortable';
import { useTodoContext } from '../../context/TodoContext';
import { TodoItem } from '../TodoItem/TodoItem';
import { EmptyState } from '../EmptyState/EmptyState';
import type { Todo } from '../../types/todo';
import styles from './TodoList.module.css';

interface TodoListProps {
  onEdit: (todo: Todo) => void;
}

export function TodoList({ onEdit }: TodoListProps) {
  const { filteredTodos, dispatch, todos, searchQuery } = useTodoContext();

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 5 } }),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates })
  );

  function handleDragEnd(event: DragEndEvent) {
    const { active, over } = event;
    if (over && active.id !== over.id) {
      dispatch({
        type: 'REORDER_TODOS',
        payload: { activeId: String(active.id), overId: String(over.id) },
      });
    }
  }

  if (filteredTodos.length === 0) {
    return (
      <EmptyState
        hasAnyTodos={todos.length > 0}
        hasSearch={searchQuery.trim().length > 0}
      />
    );
  }

  return (
    <div className={styles.list}>
      <DndContext
        sensors={sensors}
        collisionDetection={closestCenter}
        onDragEnd={handleDragEnd}
      >
        <SortableContext
          items={filteredTodos.map((t) => t.id)}
          strategy={verticalListSortingStrategy}
        >
          <div className={styles.listInner}>
            <AnimatePresence mode="popLayout">
              {filteredTodos.map((todo) => (
                <TodoItem
                  key={todo.id}
                  todo={todo}
                  onToggle={(id) => dispatch({ type: 'TOGGLE_TODO', payload: id })}
                  onEdit={onEdit}
                  onDelete={(id) => dispatch({ type: 'DELETE_TODO', payload: id })}
                />
              ))}
            </AnimatePresence>
          </div>
        </SortableContext>
      </DndContext>
    </div>
  );
}
