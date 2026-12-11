import Pair from "../../components/Pair.jsx";
import styles from "./blocks.module.css";

// `title` is an { en, ar } pair.
export default function WriteupSection({ title, children }) {
  return (
    <section className={styles.section}>
      <Pair as="h3" cell="span" className={styles.heading} text={title}>
        {(text) => text}
      </Pair>
      {children}
    </section>
  );
}
