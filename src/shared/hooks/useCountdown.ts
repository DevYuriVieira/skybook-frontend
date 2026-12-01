import { useEffect, useState } from 'react';

interface CountdownResult {
  remainingSeconds: number;
  formatted: string;
  isExpired: boolean;
}

export function useCountdown(targetIso: string | null): CountdownResult {
  const computeRemaining = () => {
    if (!targetIso) {
      return 0;
    }
    return Math.max(0, Math.floor((new Date(targetIso).getTime() - Date.now()) / 1000));
  };

  const [remainingSeconds, setRemainingSeconds] = useState<number>(computeRemaining);

  useEffect(() => {
    setRemainingSeconds(computeRemaining());
    if (!targetIso) {
      return undefined;
    }
    const timer = window.setInterval(() => {
      setRemainingSeconds(computeRemaining());
    }, 1000);
    return () => window.clearInterval(timer);
  }, [targetIso]);

  const mins = Math.floor(remainingSeconds / 60);
  const secs = remainingSeconds % 60;
  const formatted = `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;

  return {
    remainingSeconds,
    formatted,
    isExpired: Boolean(targetIso) && remainingSeconds === 0,
  };
}
