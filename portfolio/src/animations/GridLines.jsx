import styles from "./GridLines.module.css";

const columns = Array.from({ length: 12 }, (_, index) => index);

// Faint construction lines drawn on the same grid the sections lay out on, plus the center axis.
export default function GridLines() {
  return (
    <div className={styles.overlay} aria-hidden="true">
      <div className={styles.grid}>
        {columns.map((index) => (
          <span key={index} className={styles.column} />
        ))}
      </div>
    </div>
  );
}
