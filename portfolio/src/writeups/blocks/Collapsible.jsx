import Bi from "../../components/Bi.jsx";
import styles from "./blocks.module.css";

// `title` is an { en, ar } pair.
export default function Collapsible({ title, open = false, children }) {
  return (
    <details className={styles.collapsible} open={open}>
      <summary>
        <Bi text={title} />
      </summary>
      {children}
    </details>
  );
}
