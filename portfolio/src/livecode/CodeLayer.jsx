import useTyping from "../animations/useTyping.js";
import CodeLine from "./CodeLine.jsx";
import styles from "./CodeLayer.module.css";

// The patch that is running, typed out full screen behind the hero. It is a picture of the visuals,
// so screen readers skip it.
export default function CodeLayer({ code }) {
  const count = useTyping(code.length);
  const lines = code.slice(0, count).split("\n");

  return (
    <pre className={styles.code} aria-hidden="true" translate="no">
      {lines.map((line, index) => (
        <span key={index} className={styles.line}>
          <CodeLine text={line} />
          {index === lines.length - 1 ? <span className={styles.caret} /> : null}
        </span>
      ))}
    </pre>
  );
}
