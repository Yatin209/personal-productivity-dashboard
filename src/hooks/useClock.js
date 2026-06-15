import { useState, useEffect } from "react";

/**
 * Returns the current Date object, updating every `intervalMs` ms.
 */
export function useClock(intervalMs = 1000) {
  const [now, setNow] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), intervalMs);
    return () => clearInterval(timer);
  }, [intervalMs]);

  return now;
}
