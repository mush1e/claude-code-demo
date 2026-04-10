import { useEffect, useRef } from 'react';
import confetti from 'canvas-confetti';
import type { Todo } from '../types/todo';

export function useConfetti(todos: Todo[]) {
  const prevAllComplete = useRef(false);

  useEffect(() => {
    if (todos.length === 0) {
      prevAllComplete.current = false;
      return;
    }

    const allComplete = todos.every((t) => t.completed);

    if (allComplete && !prevAllComplete.current) {
      confetti({
        particleCount: 150,
        spread: 80,
        origin: { y: 0.6 },
        colors: ['#6366f1', '#8b5cf6', '#a78bfa', '#10b981', '#f59e0b'],
      });
    }

    prevAllComplete.current = allComplete;
  }, [todos]);
}
