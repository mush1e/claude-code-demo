import { motion } from 'framer-motion';
import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import type { Todo } from '../../types/todo';
import { Badge } from '../common/Badge';
import { formatDate, isOverdue, isToday } from '../../utils/dates';
import styles from './TodoItem.module.css';

interface TodoItemProps {
  todo: Todo;
  onToggle: (id: string) => void;
  onEdit: (todo: Todo) => void;
  onDelete: (id: string) => void;
}

export function TodoItem({ todo, onToggle, onEdit, onDelete }: TodoItemProps) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: todo.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  const dueDateOverdue = !todo.completed && isOverdue(todo.dueDate);
  const dueDateToday = todo.dueDate ? isToday(todo.dueDate) : false;

  return (
    <motion.div
      ref={setNodeRef}
      style={style}
      className={`${styles.item} ${isDragging ? styles.dragging : ''}`}
      layout
      initial={{ opacity: 0, y: -8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, x: 30 }}
      transition={{ duration: 0.2 }}
    >
      <div className={`${styles.priorityBar} ${styles[todo.priority]}`} />

      <div className={styles.dragHandle} {...attributes} {...listeners}>
        &#8942;&#8942;
      </div>

      <motion.button
        className={`${styles.checkbox} ${todo.completed ? styles.checked : ''}`}
        onClick={() => onToggle(todo.id)}
        whileTap={{ scale: 0.85 }}
      >
        {todo.completed && (
          <motion.span
            className={styles.checkmark}
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: 'spring', stiffness: 500, damping: 15 }}
          >
            &#10003;
          </motion.span>
        )}
      </motion.button>

      <div className={styles.content}>
        <div className={styles.titleRow}>
          <span className={`${styles.title} ${todo.completed ? styles.completed : ''}`}>
            {todo.title}
          </span>
          <Badge variant={todo.priority}>{todo.priority}</Badge>
        </div>

        {todo.description && (
          <div className={styles.description}>{todo.description}</div>
        )}

        <div className={styles.meta}>
          {todo.dueDate && (
            <span
              className={`${styles.dueDate} ${dueDateOverdue ? styles.overdue : ''} ${dueDateToday ? styles.today : ''}`}
            >
              &#128197; {formatDate(todo.dueDate)}
            </span>
          )}
          {todo.categories.map((cat) => (
            <Badge key={cat}>{cat}</Badge>
          ))}
        </div>
      </div>

      <div className={styles.actions}>
        <button
          className={styles.actionBtn}
          onClick={() => onEdit(todo)}
          title="Edit"
        >
          &#9998;
        </button>
        <button
          className={`${styles.actionBtn} ${styles.delete}`}
          onClick={() => onDelete(todo.id)}
          title="Delete"
        >
          &#128465;
        </button>
      </div>
    </motion.div>
  );
}
