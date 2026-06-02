import { useEffect, useState } from "react";

const LOADING_DURATION_MS = 3500;

export function useProgressAnimation(durationMs = LOADING_DURATION_MS): number {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const startTime = performance.now();
    let animationFrameId = 0;

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const nextProgress = Math.min(
        100,
        Math.round((elapsed / durationMs) * 100),
      );
      setProgress(nextProgress);

      if (nextProgress < 100) {
        animationFrameId = requestAnimationFrame(tick);
      }
    };

    animationFrameId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(animationFrameId);
    };
  }, [durationMs]);

  return progress;
}
