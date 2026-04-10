import { useState, useRef, useCallback } from 'react';
import { TodoProvider, useTodoContext } from './context/TodoContext';
import { useConfetti } from './hooks/useConfetti';
import { useKeyboardShortcuts } from './hooks/useKeyboardShortcuts';
import { Layout } from './components/Layout/Layout';
import { Header } from './components/Header/Header';
import { FilterBar } from './components/FilterBar/FilterBar';
import { TodoList } from './components/TodoList/TodoList';
import { TodoForm } from './components/TodoForm/TodoForm';
import { KeyboardShortcutsHelp } from './components/KeyboardShortcutsHelp/KeyboardShortcutsHelp';
import { Modal } from './components/common/Modal';
import type { Todo, Priority } from './types/todo';

interface FormData {
  title: string;
  description: string;
  priority: Priority;
  dueDate: string | null;
  categories: string[];
  completed: boolean;
}

function AppContent() {
  const { todos, dispatch } = useTodoContext();
  const [showForm, setShowForm] = useState(false);
  const [editingTodo, setEditingTodo] = useState<Todo | null>(null);
  const [showHelp, setShowHelp] = useState(false);
  const searchRef = useRef<HTMLInputElement>(null);

  useConfetti(todos);

  const handleEscape = useCallback(() => {
    if (showForm) { setShowForm(false); return; }
    if (editingTodo) { setEditingTodo(null); return; }
    if (showHelp) { setShowHelp(false); return; }
  }, [showForm, editingTodo, showHelp]);

  const handleToggleHelp = useCallback(() => {
    setShowHelp((prev) => !prev);
  }, []);

  useKeyboardShortcuts({
    onNewTodo: useCallback(() => setShowForm(true), []),
    onFocusSearch: useCallback(() => searchRef.current?.focus(), []),
    onToggleHelp: handleToggleHelp,
    onEscape: handleEscape,
  });

  function handleFormSubmit(data: FormData) {
    if (editingTodo) {
      dispatch({ type: 'UPDATE_TODO', payload: { id: editingTodo.id, updates: data } });
      setEditingTodo(null);
    } else {
      dispatch({ type: 'ADD_TODO', payload: data });
      setShowForm(false);
    }
  }

  return (
    <Layout>
      <Header onAddTodo={() => setShowForm(true)} searchRef={searchRef} />
      <FilterBar />
      <TodoList
        onEdit={(todo) => setEditingTodo(todo)}
      />

      <Modal isOpen={showForm} onClose={() => setShowForm(false)}>
        <TodoForm
          onSubmit={handleFormSubmit}
          onCancel={() => setShowForm(false)}
        />
      </Modal>

      <Modal isOpen={!!editingTodo} onClose={() => setEditingTodo(null)}>
        {editingTodo && (
          <TodoForm
            initialData={editingTodo}
            onSubmit={handleFormSubmit}
            onCancel={() => setEditingTodo(null)}
          />
        )}
      </Modal>

      <Modal isOpen={showHelp} onClose={() => setShowHelp(false)}>
        <KeyboardShortcutsHelp />
      </Modal>
    </Layout>
  );
}

export default function App() {
  return (
    <TodoProvider>
      <AppContent />
    </TodoProvider>
  );
}
