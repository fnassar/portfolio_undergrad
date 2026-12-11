import { ui } from "../i18n/ui.js";
import Bi from "./Bi.jsx";
import styles from "./TagList.module.css";

export default function TagList({ tags }) {
  return (
    <ul className={styles.list}>
      {tags.map((tag) => (
        <li key={tag} className={styles.tag}>
          <Bi text={ui(["tags", tag], tag)} />
        </li>
      ))}
    </ul>
  );
}
