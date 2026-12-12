import { motion, useTransform } from "motion/react";
import styles from "./TitleRing.module.css";

// Titles set around a drum that turns with `progress` (0–1), the current one facing you.
// Real text on CSS 3D transforms, so Arabic keeps its font and joins. `lang` sets each title's
// language; `onPick(index)` is called when a title is chosen.
export default function TitleRing({ titles, progress, active, lang, onPick, hidden }) {
  const step = 360 / Math.max(titles.length, 12);
  const turn = useTransform(progress, (value) => -value * (titles.length - 1) * step);

  return (
    <div className={styles.viewport} data-lang={lang} aria-hidden={hidden || undefined}>
      <motion.ol className={styles.drum} style={{ rotateX: turn }}>
        {titles.map((title, index) => (
          <li
            key={title}
            className={styles.face}
            style={{ "--angle": `${index * step}deg` }}
            data-active={index === active}
          >
            <button
              type="button"
              lang={lang}
              dir={lang === "ar" ? "rtl" : undefined}
              className={styles.title}
              tabIndex={hidden ? -1 : undefined}
              onClick={() => onPick(index)}
            >
              {title}
            </button>
          </li>
        ))}
      </motion.ol>
    </div>
  );
}
