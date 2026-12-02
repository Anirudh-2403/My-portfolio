"use client";

import { useEffect, useState } from "react";

/** Returns the visitor's local time, or null until mounted (avoids hydration mismatch). */
export function useClock() {
  const [now, setNow] = useState<Date | null>(null);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setNow(new Date());
    const id = window.setInterval(() => setNow(new Date()), 1000);
    return () => window.clearInterval(id);
  }, []);

  return now;
}
