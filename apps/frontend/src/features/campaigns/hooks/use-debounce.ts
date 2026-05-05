import { useEffect, useState } from 'react';

export function useDebounce<T>(value: T, delay: number): T {
  const [debounced, setDebounced] = useState(value);

  useEffect(() => {
    const id = setTimeout(setDebounced, delay, value);
    return () => clearTimeout(id);
  }, [value, delay]);

  return debounced;
}
