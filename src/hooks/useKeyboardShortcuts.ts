import { useEffect } from 'react';

interface ShortcutHandlers {
  onNewTodo: () => void;
  onFocusSearch: () => void;
  onToggleHelp: () => void;
  onEscape: () => void;
}

export function useKeyboardShortcuts(handlers: ShortcutHandlers) {
  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      const target = e.target as HTMLElement;
      const isInput = target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.tagName === 'SELECT' || target.isContentEditable;

      if (e.key === 'Escape') {
        handlers.onEscape();
        return;
      }

      if (isInput) return;

      switch (e.key) {
        case 'n':
          e.preventDefault();
          handlers.onNewTodo();
          break;
        case '/':
          e.preventDefault();
          handlers.onFocusSearch();
          break;
        case '?':
          e.preventDefault();
          handlers.onToggleHelp();
          break;
      }
    }

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handlers]);
}
