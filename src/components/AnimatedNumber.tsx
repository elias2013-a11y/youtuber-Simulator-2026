import { useEffect, useRef, useState } from 'react';
import { formatCompactDE, formatEuro, formatNumberDE } from '../utils/format';

interface AnimatedNumberProps {
  value: number;
  format?: 'integer' | 'compact' | 'euro';
  duration?: number;
  className?: string;
}

export function AnimatedNumber({
  value,
  format = 'integer',
  duration = 520,
  className = '',
}: AnimatedNumberProps) {
  const [display, setDisplay] = useState(value);
  const currentRef = useRef(value);
  const frameRef = useRef<number | null>(null);

  useEffect(() => {
    const startVal = currentRef.current;
    const diff = value - startVal;

    if (Math.abs(diff) < 0.01) {
      currentRef.current = value;
      setDisplay(value);
      return;
    }

    const startTime = performance.now();

    const step = (now: number) => {
      const elapsed = now - startTime;
      const t = Math.min(1, elapsed / duration);
      // Cubic ease-out
      const eased = 1 - Math.pow(1 - t, 3);
      const next = startVal + diff * eased;
      currentRef.current = next;
      setDisplay(next);

      if (t < 1) {
        frameRef.current = requestAnimationFrame(step);
      } else {
        currentRef.current = value;
        setDisplay(value);
      }
    };

    frameRef.current = requestAnimationFrame(step);

    return () => {
      if (frameRef.current !== null) {
        cancelAnimationFrame(frameRef.current);
      }
    };
  }, [value, duration]);

  const formatted =
    format === 'euro'
      ? formatEuro(display)
      : format === 'compact'
        ? formatCompactDE(display)
        : formatNumberDE(display);

  return <span className={`font-mono-num ${className}`}>{formatted}</span>;
}
