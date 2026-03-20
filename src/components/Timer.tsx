import { useState } from "react";

import Container from "./UI/Container.tsx";
import { type Timer as TimerProps } from "../store/timers-context.tsx";

export default function Timer({ name, duration }: TimerProps) {
  const [remainingTime, setRemainingTime] = useState(duration * 1000);

  setInterval(() => {
    setRemainingTime((prevRemainingTime) => prevRemainingTime - 50);
  }, 50);

  return (
    <Container as="article">
      <h2>{name}</h2>
      <p>
        <progress max={duration * 1000} value={remainingTime} />
      </p>
      <p>REMAINING TIME</p>
    </Container>
  );
}
