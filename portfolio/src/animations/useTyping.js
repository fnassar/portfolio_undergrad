import { useReducedMotion } from "motion/react";
import { useEffect, useState } from "react";

// How many characters of a `length`-long text are typed so far. Reduced motion shows it all at once.
export default function useTyping(length, charsPerFrame = 5) {
  const reduce = useReducedMotion();
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (reduce) return;
    let frame;
    let typed = 0;
    const step = () => {
      typed = Math.min(length, typed + charsPerFrame);
      setCount(typed);
      if (typed < length) frame = requestAnimationFrame(step);
    };
    frame = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frame);
  }, [length, charsPerFrame, reduce]);

  return reduce ? length : count;
}
