import { ui } from "../i18n/ui.js";
import Bi from "./Bi.jsx";
import styles from "./TagList.module.css";

// Tags in both languages, or only in `lang` ("en" or "ar") inside a one-language column.
export default function TagList({ tags, lang }) {
  return (
    <ul className={styles.list}>
      {tags.map((tag) => (
        <li key={tag} className={styles.tag}>
          {lang ? ui(["tags", tag], tag)[lang] : <Bi text={ui(["tags", tag], tag)} />}
        </li>
      ))}
    </ul>
  );
}
