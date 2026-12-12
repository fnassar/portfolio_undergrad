import { useMotionValueEvent, useScroll } from "motion/react";
import { useState } from "react";

// Native scroll through the tall element `ref` (its top reaching the top of the screen → its end
// reaching the bottom) picks one of `count` items. Returns the 0–1 progress (a motion value, for
// scroll-linked motion) and the current index (state, so it re-renders only when it changes).
export default function useScrollIndex(ref, count) {
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end end"],
  });
  const [index, setIndex] = useState(0);
  useMotionValueEvent(scrollYProgress, "change", (value) =>
    setIndex(Math.min(count - 1, Math.max(0, Math.floor(value * count)))),
  );
  return { progress: scrollYProgress, index };
}

// Scrolls the page so that the tall element `element` shows item `index` of `count`.
export function scrollToIndex(element, index, count) {
  const top = element.getBoundingClientRect().top + window.scrollY;
  const travel = element.offsetHeight - window.innerHeight;
  const smooth = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  window.scrollTo({
    top: top + ((index + 0.5) / count) * travel,
    behavior: smooth ? "smooth" : "auto",
  });
}
