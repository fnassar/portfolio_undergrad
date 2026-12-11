import styles from "./Bi.module.css";

// An { en, ar } pair on one line. Only the Arabic half carries lang="ar" and dir="rtl".
// When both are the same (a name, "GitHub") it is shown once.
export default function Bi({ text, as: Tag = "span", className }) {
  const classes = className ? `${styles.pair} ${className}` : styles.pair;

  return text.en === text.ar ? (
    <Tag className={className}>{text.en}</Tag>
  ) : (
    <Tag className={classes}>
      <span lang="en" className={styles.en}>
        {text.en}
      </span>
      <span lang="ar" dir="rtl">
        {text.ar}
      </span>
    </Tag>
  );
}
