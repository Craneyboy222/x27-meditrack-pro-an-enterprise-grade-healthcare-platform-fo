import { useState, useEffect } from 'react';

export function useTimer(initialValue: number = 0) {
  const [seconds, setSeconds] = useState(initialValue);
  const [isActive, setIsActive] = useState(false);

  useEffect(() => {
    let interval;
    if (isActive) {
      interval = setInterval(() => {
        setSeconds((seconds) => seconds + 1);
      }, 1000);
    } else if (!isActive && seconds !== 0) {
      clearInterval(interval);
    }
    return () => clearInterval(interval);
  }, [isActive, seconds]);

  const start = () => setIsActive(true);
  const stop = () => setIsActive(false);
  const reset = () => {
    setSeconds(0);
    setIsActive(false);
  };

  return { seconds, start, stop, reset };
}