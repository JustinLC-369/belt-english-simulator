import { useEffect, useRef, useState } from 'react';

/**
 * Counts down to `endsAt` (epoch ms). Returns the remaining whole seconds and fires `onExpire`
 * exactly once when the deadline passes. Pass `null` to disable.
 */
export function useCountdown(endsAt: number | null, onExpire: () => void): number {
  const [remaining, setRemaining] = useState<number>(() =>
    endsAt === null ? 0 : Math.max(0, Math.ceil((endsAt - Date.now()) / 1000)),
  );
  const expiredRef = useRef(false);
  const onExpireRef = useRef(onExpire);
  onExpireRef.current = onExpire;

  useEffect(() => {
    expiredRef.current = false;
    if (endsAt === null) {
      setRemaining(0);
      return;
    }
    const tick = () => {
      const left = Math.max(0, Math.ceil((endsAt - Date.now()) / 1000));
      setRemaining(left);
      if (left <= 0 && !expiredRef.current) {
        expiredRef.current = true;
        onExpireRef.current();
      }
    };
    tick();
    const id = setInterval(tick, 250);
    return () => clearInterval(id);
  }, [endsAt]);

  return remaining;
}
