import { useRef, useEffect, useState } from "react";

import Container from "./UI/Container.tsx";
import {
  useTimersContext,
  type Timer as TimerProps,
} from "../store/timers-context.tsx";

export default function Timer({ name, duration }: TimerProps) {
  const interval = useRef<number | null>(null);

  const [remainingTime, setRemainingTime] = useState(duration * 1000);

  const { isRunning } = useTimersContext();

  if (remainingTime <= 0 && interval.current) {
    clearInterval(interval.current);
  }

  // Use useEffect to avoid ending up in an infinite loop
  useEffect(() => {
    let timer: number;

    if (isRunning) {
      timer = setInterval(() => {
        setRemainingTime((prevRemainingTime) => {
          if (prevRemainingTime <= 0) {
            return prevRemainingTime;
          }

          return prevRemainingTime - 50;
        });
      }, 50);

      // Store timer ID in interval ref so we can stop the timer from inside the if check
      interval.current = timer;
    } else if (interval.current) {
      clearInterval(interval.current);
    }

    // Effect cleanup function is called by React right before the effect runs again or before the component unmounts
    return () => clearInterval(timer);
  }, [isRunning]);

  const formattedRemainingTime = (remainingTime / 1000).toFixed(2);

  return (
    <Container as="article">
      <h2>{name}</h2>
      <p>
        <progress max={duration * 1000} value={remainingTime} />
      </p>
      <p>{formattedRemainingTime}</p>
    </Container>
  );
}
