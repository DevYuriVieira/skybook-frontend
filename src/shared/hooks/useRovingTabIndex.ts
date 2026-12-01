import { type KeyboardEvent, useRef } from 'react';

interface UseRovingTabIndexOptions<T> {
  items: readonly T[];
  activeIndex: number;
  onSelect: (index: number, item: T) => void;
  orientation?: 'horizontal' | 'vertical';
}

export function useRovingTabIndex<T>({
  items,
  activeIndex,
  onSelect,
  orientation = 'horizontal',
}: UseRovingTabIndexOptions<T>) {
  const buttonRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const focusAt = (nextIndex: number) => {
    const count = items.length;
    if (count === 0) return;
    const wrapped = (nextIndex + count) % count;
    onSelect(wrapped, items[wrapped]);
    buttonRefs.current[wrapped]?.focus();
  };

  const handleKeyDown = (index: number) => (event: KeyboardEvent<HTMLButtonElement>) => {
    const prevKey = orientation === 'horizontal' ? 'ArrowLeft' : 'ArrowUp';
    const nextKey = orientation === 'horizontal' ? 'ArrowRight' : 'ArrowDown';

    if (event.key === nextKey) {
      event.preventDefault();
      focusAt(index + 1);
    } else if (event.key === prevKey) {
      event.preventDefault();
      focusAt(index - 1);
    } else if (event.key === 'Home') {
      event.preventDefault();
      focusAt(0);
    } else if (event.key === 'End') {
      event.preventDefault();
      focusAt(items.length - 1);
    }
  };

  const getTabProps = (index: number) => ({
    ref: (node: HTMLButtonElement | null) => {
      buttonRefs.current[index] = node;
    },
    role: 'tab' as const,
    tabIndex: index === activeIndex ? 0 : -1,
    'aria-selected': index === activeIndex,
    onKeyDown: handleKeyDown(index),
  });

  return { getTabProps };
}
