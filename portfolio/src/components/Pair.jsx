import styles from "./Pair.module.css";

// One block in both languages, like facing pages of a bilingual edition: side by side when the
// container has room, otherwise English then Arabic. `children` renders one language's value.
export default function Pair({
  text,
  as: Tag = "div",
  cell: Cell = "div",
  className,
  children,
}) {
  return (
    <Tag className={className ? `${styles.pair} ${className}` : styles.pair}>
      <Cell lang="en" className={styles.cell}>
        {children(text.en)}
      </Cell>
      <Cell lang="ar" dir="rtl" className={styles.cell}>
        {children(text.ar)}
      </Cell>
    </Tag>
  );
}
