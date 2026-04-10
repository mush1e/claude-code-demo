import { useState, useRef, useEffect } from 'react';
import type { Todo, Priority } from '../../types/todo';
import { Badge } from '../common/Badge';
import styles from './TodoForm.module.css';

interface TodoFormProps {
  onSubmit: (data: {
    title: string;
    description: string;
    priority: Priority;
    dueDate: string | null;
    categories: string[];
    completed: boolean;
  }) => void;
  onCancel: () => void;
  initialData?: Todo;
}

export function TodoForm({ onSubmit, onCancel, initialData }: TodoFormProps) {
  const [title, setTitle] = useState(initialData?.title ?? '');
  const [description, setDescription] = useState(initialData?.description ?? '');
  const [priority, setPriority] = useState<Priority>(initialData?.priority ?? 'medium');
  const [dueDate, setDueDate] = useState(initialData?.dueDate ?? '');
  const [categories, setCategories] = useState<string[]>(initialData?.categories ?? []);
  const [catInput, setCatInput] = useState('');
  const titleRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    titleRef.current?.focus();
  }, []);

  function handleCatKeyDown(e: React.KeyboardEvent) {
    if ((e.key === 'Enter' || e.key === ',') && catInput.trim()) {
      e.preventDefault();
      const val = catInput.trim().toLowerCase();
      if (!categories.includes(val)) {
        setCategories([...categories, val]);
      }
      setCatInput('');
    } else if (e.key === 'Backspace' && !catInput && categories.length > 0) {
      setCategories(categories.slice(0, -1));
    }
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!title.trim()) return;
    onSubmit({
      title: title.trim(),
      description: description.trim(),
      priority,
      dueDate: dueDate || null,
      categories,
      completed: initialData?.completed ?? false,
    });
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <div className={styles.formTitle}>
        {initialData ? 'Edit Task' : 'New Task'}
      </div>

      <div className={styles.field}>
        <label className={styles.label}>Title</label>
        <input
          ref={titleRef}
          className={styles.input}
          type="text"
          placeholder="What needs to be done?"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
      </div>

      <div className={styles.field}>
        <label className={styles.label}>Description</label>
        <textarea
          className={styles.textarea}
          placeholder="Add details..."
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />
      </div>

      <div className={styles.row}>
        <div className={styles.field}>
          <label className={styles.label}>Priority</label>
          <select
            className={styles.select}
            value={priority}
            onChange={(e) => setPriority(e.target.value as Priority)}
          >
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
            <option value="urgent">Urgent</option>
          </select>
        </div>

        <div className={styles.field}>
          <label className={styles.label}>Due Date</label>
          <input
            className={styles.input}
            type="date"
            value={dueDate}
            onChange={(e) => setDueDate(e.target.value)}
          />
        </div>
      </div>

      <div className={styles.field}>
        <label className={styles.label}>Categories</label>
        <div className={styles.categoriesInput}>
          {categories.map((cat) => (
            <Badge key={cat} onRemove={() => setCategories(categories.filter((c) => c !== cat))}>
              {cat}
            </Badge>
          ))}
          <input
            className={styles.catInput}
            type="text"
            placeholder={categories.length ? '' : 'Type and press Enter...'}
            value={catInput}
            onChange={(e) => setCatInput(e.target.value)}
            onKeyDown={handleCatKeyDown}
          />
        </div>
      </div>

      <div className={styles.actions}>
        <button type="button" className={styles.cancelBtn} onClick={onCancel}>
          Cancel
        </button>
        <button type="submit" className={styles.submitBtn} disabled={!title.trim()}>
          {initialData ? 'Save Changes' : 'Add Task'}
        </button>
      </div>
    </form>
  );
}
