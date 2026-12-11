import { useRef } from "react";
import useKashida from "../hooks/useKashida.js";
import styles from "./SectionHeading.module.css";

// "Projects ——— الأعمال": English at the left, Arabic at the right, joined by a rule.
// The Arabic is stretched with kashida toward the English width so neither reads as smaller.
export default function SectionHeading({ id, title }) {
  const latinRef = useRef(null);
  const arabicRef = useRef(null);
  const stretched = useKashida(title.ar, arabicRef, latinRef, 6);

  return (
    <h2 id={id} className={styles.heading}>
      <span ref={latinRef} lang="en" className={styles.side}>
        {title.en}
      </span>
      <span className={styles.rule} aria-hidden="true" />
      <span ref={arabicRef} lang="ar" dir="rtl" className={styles.side}>
        <span className="visually-hidden">{title.ar}</span>
        <span aria-hidden="true">{stretched}</span>
      </span>
    </h2>
  );
}
