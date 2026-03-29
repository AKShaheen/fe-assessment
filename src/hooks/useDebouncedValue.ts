"use client";

import { useEffect, useMemo, useState } from "react";
import { debounce } from "@/lib/utils";

// Hook to debounce a value (used for search input)
export function useDebouncedValue<T>(value: T, delayMs: number): T {
  const [debounced, setDebounced] = useState(value);
  const setDebouncedDebounced = useMemo(
    () => debounce((next: T) => setDebounced(next), delayMs),
    [delayMs],
  );
  useEffect(() => {
    setDebouncedDebounced(value);
    return () => setDebouncedDebounced.cancel();
  }, [value, setDebouncedDebounced]);
  return debounced;
}
