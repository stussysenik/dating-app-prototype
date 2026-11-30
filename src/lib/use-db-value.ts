import { useCallback, useEffect, useState } from 'react';

type Listener = () => void;

const listeners = new Set<Listener>();

export function notifyDbChange(): void {
  listeners.forEach((listener) => listener());
}

export function useDbValue<T>(load: () => Promise<T>, fallback: T) {
  const [value, setValue] = useState<T>(fallback);
  const [error, setError] = useState<string | null>(null);

  const reload = useCallback(() => {
    void load().then(
      (next) => {
        setValue(next);
        setError(null);
      },
      (cause: unknown) => setError(cause instanceof Error ? cause.message : String(cause)),
    );
  }, [load]);

  useEffect(() => {
    const listener: Listener = () => {
      void Promise.resolve().then(reload);
    };
    listeners.add(listener);
    void Promise.resolve().then(reload);
    return () => {
      listeners.delete(listener);
    };
  }, [reload]);

  return { value, error, reload };
}
