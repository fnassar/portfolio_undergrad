import { useRef, useState } from "react";
import Bi from "../components/Bi.jsx";
import { ui } from "../i18n/ui.js";
import { codeToRun, matchKey } from "./editorRun.js";
import EditorKeys from "./EditorKeys.jsx";
import { heroPatch } from "./heroPatch.js";
import styles from "./Editor.module.css";

const errorLabel = ui("editor.error");

function status(error, hidden, ran) {
  if (error) return { en: `${errorLabel.en}: ${error}`, ar: `${errorLabel.ar}: ${error}` };
  if (hidden) return ui("editor.hidden");
  return ran ? ui("editor.running") : null;
}

// Edit the background's Hydra code. This is the one place free-form code runs: it is the visitor's own,
// in their own browser, and is never saved or shared. `onRun(code, source)` runs `code` and keeps `source`
// as what the hero shows.
export default function Editor({ draft, onDraft, onRun, error, onBack }) {
  const textRef = useRef(null);
  const [hidden, setHidden] = useState(false);
  const [ran, setRan] = useState(false);
  const message = status(error, hidden, ran);

  const run = (mode) => {
    onRun(codeToRun(draft, textRef.current.selectionStart, mode), draft);
    setRan(true);
  };

  const onKeyDown = (event) => {
    const action = matchKey(event);
    if (!action) return;
    event.preventDefault();
    if (action === "hide") setHidden((value) => !value);
    else run(action);
  };

  return (
    <div className={styles.editor}>
      <header className={styles.top}>
        <h2 className={styles.title}>
          <Bi text={ui("editor.title")} />
        </h2>
        <EditorKeys />
      </header>
      <label htmlFor="hydra-code" className="visually-hidden">
        <Bi text={ui("editor.label")} />
      </label>
      <textarea
        id="hydra-code"
        ref={textRef}
        data-autofocus
        className={hidden ? `${styles.code} ${styles.hidden}` : styles.code}
        value={draft}
        onChange={(event) => onDraft(event.target.value)}
        onKeyDown={onKeyDown}
        spellCheck={false}
        autoCapitalize="off"
        autoComplete="off"
      />
      <footer className={styles.bottom}>
        <button type="button" className={styles.button} onClick={onBack}>
          <Bi text={ui("editor.back")} />
        </button>
        <output aria-live="polite" className={error ? styles.error : styles.status}>
          {message ? <Bi text={message} /> : null}
        </output>
        <button
          type="button"
          className={styles.button}
          onClick={() => {
            onDraft(heroPatch);
            onRun(heroPatch, heroPatch);
          }}
        >
          <Bi text={ui("editor.reset")} />
        </button>
        <button type="button" className={`${styles.button} ${styles.primary}`} onClick={() => run("all")}>
          <Bi text={ui("editor.run")} />
        </button>
      </footer>
    </div>
  );
}
