import styles from "./CodeLayer.module.css";

// One line of the patch. Comments are written "// English · العربية"; the Arabic half gets its own
// isolated right-to-left span in the Arabic face so it reads correctly inside the mono code.
export default function CodeLine({ text }) {
  const start = text.indexOf("//");
  if (start === -1) return text;

  const [en, ar] = text.slice(start).split(" · ");
  return (
    <>
      {text.slice(0, start)}
      <span className={styles.comment}>
        {en}
        {ar ? (
          <>
            {" · "}
            <span lang="ar" dir="rtl" className={styles.ar}>
              {ar}
            </span>
          </>
        ) : null}
      </span>
    </>
  );
}
