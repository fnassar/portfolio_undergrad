import { useEffect, useState } from "react";
import { stretchArabic } from "../i18n/kashida.js";

// Stretches Arabic `text` with tatweel until it is as wide as `targetRef` (never wider, at most `max`).
// `textRef` supplies the font. Measured on a canvas, so the DOM is never rewritten behind React.
export default function useKashida(text, textRef, targetRef, max = 12) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    const context = document.createElement("canvas").getContext("2d");

    function fit() {
      const style = getComputedStyle(textRef.current);
      context.font = `${style.fontWeight} ${style.fontSize} ${style.fontFamily}`;
      context.direction = "rtl";
      const target = targetRef.current.getBoundingClientRect().width;
      let next = 0;
      while (
        next < max &&
        context.measureText(stretchArabic(text, next + 1)).width <= target
      ) {
        next++;
      }
      setCount(next);
    }

    const observer = new ResizeObserver(fit);
    observer.observe(targetRef.current);
    document.fonts.ready.then(fit);
    return () => observer.disconnect();
  }, [text, textRef, targetRef, max]);

  return stretchArabic(text, count);
}
