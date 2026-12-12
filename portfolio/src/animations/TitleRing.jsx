import { motion, useTransform } from "motion/react";
import ShapeMark from "../components/ShapeMark.jsx";
import styles from "./TitleRing.module.css";

// Faces set all the way around a drum that makes one full turn as `progress` goes 0 → 1, so the end
// of the scroll comes back round to the start. Face `active` is the one facing you. A face is
// { key, text, shape, folder }: folders are group labels, the rest are titles that call
// `onPick(index)`. Real text on CSS 3D transforms, so Arabic keeps its font and joins.
export default function TitleRing({ faces, progress, active, lang, onPick, hidden }) {
  const step = 360 / faces.length;
  const turn = useTransform(progress, (value) => step / 2 - value * 360);

  return (
    <div className={styles.viewport} data-lang={lang} aria-hidden={hidden || undefined}>
      <motion.ol className={styles.drum} style={{ rotateX: turn }}>
        {faces.map((face, index) => (
          <li
            key={face.key}
            className={styles.face}
            style={{ "--angle": `${index * step}deg` }}
            data-active={index === active}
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
                tabIndex={hidden ? -1 : undefined}
                onClick={() => onPick(index)}
                // Tabbing to a title on the back of the drum turns it to the front, so focus stays visible.
                onFocus={() => {
                  if (index !== active) onPick(index);
                }}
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
