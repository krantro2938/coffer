import { useEffect, useRef, useState } from "react";

/**
 * Follows a 0–1 progress value so it climbs through every percent instead of jumping:
 * fast enough to keep up, never more than one percent per frame. Going back down
 * (a new transfer starting at 0) snaps at once.
 */
export function useSmooth(target: number) {
  const [shown, setShown] = useState(target);
  const current = useRef(target);

  useEffect(() => {
    if (target <= current.current) {
      current.current = target;
      setShown(target);
      return;
    }
    let frame = 0;
    let last = performance.now();
    const tick = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.1);
      last = now;
      const gap = target - current.current;
      const speed = Math.min(Math.max(gap * 3, 0.15), 0.6); // fraction per second
      current.current = Math.min(target, current.current + speed * dt);
      setShown(current.current);
      if (current.current < target) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [target]);

  return shown;
}
