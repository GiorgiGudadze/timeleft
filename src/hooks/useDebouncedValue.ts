import { useEffect, useState } from 'react';

/**
 * Debounce a rapidly-changing value. The pending update is cancelled on every
 * change and on unmount (timer cleanup), so only the last value settles.
 */
export function useDebouncedValue<T>(value: T, delay = 250): T {
  const [debounced, setDebounced] = useState(value);

  useEffect(() => {
    const timer = setTimeout(() => setDebounced(value), delay);
    return () => clearTimeout(timer);
  }, [value, delay]);

  return debounced;
}
