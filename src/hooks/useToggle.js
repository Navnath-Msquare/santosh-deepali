import { useState, useCallback } from 'react';

/**
 * Custom hook for toggling a boolean state.
 * @param {boolean} initialValue
 */
export function useToggle(initialValue = false) {
  const [value, setValue] = useState(initialValue);
  const toggle = useCallback(() => setValue((prev) => !prev), []);
  return [value, toggle, setValue];
}
