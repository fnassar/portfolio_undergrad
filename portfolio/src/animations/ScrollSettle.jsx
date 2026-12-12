import { motion, useReducedMotion, useScroll } from "motion/react";
import { useEffect, useRef } from "react";

// Pins its children over the scroll through `target`. Elements marked `data-settle="n"` start stacked
// in the middle of the screen in order n and travel to where the CSS layout puts them as the scroll
// progresses. `--settle` (0 → 1) is exposed to CSS for anything else that should follow along.
export default function ScrollSettle({ target, className, children }) {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target, offset: ["start start", "end end"] });

  useEffect(() => {
    if (reduce) return;
    const items = [...ref.current.querySelectorAll("[data-settle]")].sort(
      (a, b) => a.dataset.settle - b.dataset.settle,
    );
    let offsets = [];
    let live = true;

    // Sideways first, then down, so the two names part before they drop and never cross.
    const apply = (progress) => {
      const restX = (1 - progress) ** 2;
      const restY = 1 - progress ** 2;
      items.forEach((item, index) => {
        const [x, y] = offsets[index] ?? [0, 0];
        item.style.translate = `${x * restX}px ${y * restY}px`;
      });
    };
    const measure = () => {
      if (!live) return;
      items.forEach((item) => (item.style.translate = "none"));
      const rects = items.map((item) => item.getBoundingClientRect());
      const gap = parseFloat(getComputedStyle(ref.current).fontSize) * 0.75;
      const total =
        rects.reduce((sum, rect) => sum + rect.height, 0) + gap * (rects.length - 1);
      // Centered in this element (the pinned stage), wherever the page is scrolled to.
      const box = ref.current.getBoundingClientRect();
      let top = box.top + (box.height - total) / 2;
      offsets = rects.map((rect) => {
        const offset = [
          box.left + (box.width - rect.width) / 2 - rect.left,
          top - rect.top,
        ];
        top += rect.height + gap;
        return offset;
      });
      apply(scrollYProgress.get());
    };

    const observer = new ResizeObserver(measure);
    observer.observe(ref.current);
    window.addEventListener("resize", measure);
    document.fonts.ready.then(measure);
    const unsubscribe = scrollYProgress.on("change", apply);
    return () => {
      live = false;
      items.forEach((item) => (item.style.translate = ""));
      observer.disconnect();
      window.removeEventListener("resize", measure);
      unsubscribe();
    };
  }, [reduce, scrollYProgress]);

  return (
    <motion.div
      ref={ref}
      className={className}
      style={{ "--settle": reduce ? 1 : scrollYProgress }}
    >
      {children}
    </motion.div>
  );
}
