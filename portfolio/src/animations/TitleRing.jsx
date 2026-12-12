import { motion, useReducedMotion, useSpring, useTransform } from "motion/react";
import { useEffect, useRef } from "react";
import ShapeMark from "../components/ShapeMark.jsx";
import styles from "./TitleRing.module.css";

const steps = { ArrowDown: 1, ArrowUp: -1 };

// Faces set all the way around a drum that makes one full turn as `progress` goes 0 → 1, so the end
// of the scroll comes back round to the start; a spring smooths the turn. Face `active` is the one
// facing you. A face is { key, text, shape, folder }: folders are group labels, the rest are titles.
// Keyboard: one tab stop (the facing title); ↑ and ↓ step through. `onPick(index, step)` asks to go
// to a face, `onHover(index | null)` reports the title under the pointer or keyboard focus.
// Real text on CSS 3D transforms, so Arabic keeps its font and joins.
export default function TitleRing({
  faces,
  progress,
  active,
  lang,
  onPick,
  onHover,
  hidden,
}) {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const step = 360 / faces.length;
  const turn = useTransform(progress, (value) => step / 2 - value * 360);
  const smooth = useSpring(turn, { stiffness: 140, damping: 26 });
  // The tab stop: the facing title, or the first title after a facing folder label.
  const focusable = faces[active]?.folder ? (active + 1) % faces.length : active;

  // Keep keyboard focus on the facing title as the drum turns under it.
  useEffect(() => {
    if (ref.current.contains(document.activeElement)) {
      ref.current
        .querySelector('[data-focusable="true"] button')
        ?.focus({ preventScroll: true });
    }
  }, [focusable]);

  return (
    <div
      ref={ref}
      className={styles.viewport}
      data-lang={lang}
      aria-hidden={hidden || undefined}
    >
      <motion.ol className={styles.drum} style={{ rotateX: reduce ? turn : smooth }}>
        {faces.map((face, index) => (
          <li
            key={face.key}
            className={styles.face}
            style={{ "--angle": `${index * step}deg` }}
            data-active={index === active}
            data-focusable={index === focusable}
          >
            {face.folder ? (
              <span
                lang={lang}
                dir={lang === "ar" ? "rtl" : undefined}
                className={styles.folder}
              >
                <ShapeMark shape={face.shape} filled />
                {face.text}
              </span>
            ) : (
              <button
                type="button"
                lang={lang}
                dir={lang === "ar" ? "rtl" : undefined}
                className={styles.title}
                tabIndex={!hidden && index === focusable ? 0 : -1}
                onClick={() => onPick(index, 1)}
                onKeyDown={(event) => {
                  if (!steps[event.key]) return;
                  event.preventDefault();
                  onPick(index + steps[event.key], steps[event.key]);
                }}
                onPointerEnter={() => onHover(index)}
                onPointerLeave={() => onHover(null)}
                onFocus={() => onHover(index)}
                onBlur={() => onHover(null)}
              >
                <ShapeMark shape={face.shape} />
                <span className={styles.text}>{face.text}</span>
              </button>
            )}
          </li>
        ))}
      </motion.ol>
    </div>
  );
}
