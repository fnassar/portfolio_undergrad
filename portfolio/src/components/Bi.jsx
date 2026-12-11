import styles from "./Bi.module.css";

// An { en, ar } pair shown together. Only the Arabic half carries lang="ar" and dir="rtl".
export default function Bi({ text, as: Tag = "span", className }) {
  return (
    <Tag className={className ? `${styles.pair} ${className}` : styles.pair}>
      <span lang="en" className={styles.en}>
        {text.en}
      </span>
      <span lang="ar" dir="rtl" className={styles.ar}>
        {text.ar}
      </span>
    </Tag>
  );
}
