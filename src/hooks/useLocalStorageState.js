import { useEffect, useState } from "react";

function resolveInitialValue(initialValue) {
  return typeof initialValue === "function" ? initialValue() : initialValue;
}

export function useLocalStorageState(key, initialValue) {
  const [value, setValue] = useState(() => {
    if (typeof window === "undefined") return resolveInitialValue(initialValue);

    try {
      const storedValue = window.localStorage.getItem(key);
      return storedValue !== null
        ? JSON.parse(storedValue)
        : resolveInitialValue(initialValue);
    } catch {
      return resolveInitialValue(initialValue);
    }
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // Ignore storage failures and keep the UI responsive.
    }
  }, [key, value]);

  return [value, setValue];
}
