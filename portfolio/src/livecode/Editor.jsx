import { useEffect, useRef, useState } from "react";
import Bi from "../components/Bi.jsx";
import { ui } from "../i18n/ui.js";
import CodeEditor from "./CodeEditor.jsx";
import { codeToRun, matchKey, withKeys } from "./editorRun.js";
import EditorKeys from "./EditorKeys.jsx";
import { formatCode } from "./formatCode.js";
import { heroPatch } from "./heroPatch.js";
import styles from "./Editor.module.css";

const errorLabel = ui("editor.error");
const label = ui("editor.label");
const tabHint = withKeys(ui("editor.tabHint"));

function status(error, formatFailed, hidden, ran) {
  if (error)
    return { en: `${errorLabel.en}: ${error}`, ar: `${errorLabel.ar}: ${error}` };
  if (formatFailed) return ui("editor.formatError");
  if (hidden) return withKeys(ui("editor.hidden"));
  return ran ? ui("editor.running") : null;
}

// Edit the background's Hydra code. This is the one place free-form code runs: it is the visitor's own,
// in their own browser, and is never saved or shared. `onRun(code, source)` runs `code` and keeps `source`
// as what the hero shows. The run, hide and format keys work anywhere on the screen.
export default function Editor({ draft, onDraft, onRun, error, onBack }) {
  const viewRef = useRef(null);
  const [hidden, setHidden] = useState(false);
  const [ran, setRan] = useState(false);
  const [formatFailed, setFormatFailed] = useState(false);
  const message = status(error, formatFailed, hidden, ran);

  const run = (mode) => {
    const cursor = viewRef.current?.state.selection.main.head ?? 0;
    onRun(codeToRun(draft, cursor, mode), draft);
    setRan(true);
  };

  const format = async () => {
    try {
      onDraft(await formatCode(draft));
      setFormatFailed(false);
    } catch {
      setFormatFailed(true);
    }
  };

  const onKey = (event) => {
    const action = matchKey(event);
    if (!action) return;
    event.preventDefault();
    event.stopPropagation();
    if (action === "hide") setHidden((value) => !value);
    else if (action === "format") format();
    else run(action);
  };

  // Listened for on the whole window, in the capture phase, so the keys work wherever focus is on this
  // screen and are handled before CodeMirror (or a button) sees them. The page behind is inert.
  const keyRef = useRef(onKey);
  useEffect(() => {
    keyRef.current = onKey;
  });
  useEffect(() => {
    const listener = (event) => keyRef.current(event);
    window.addEventListener("keydown", listener, true);
    return () => window.removeEventListener("keydown", listener, true);
  }, []);

  return (
    <div className={styles.editor}>
      <header className={styles.top}>
        <h2 className={styles.title}>
          <Bi text={ui("editor.title")} />
        </h2>
        <EditorKeys />
      </header>
      <p id="editor-hint" className="visually-hidden">
        {tabHint.en}{" "}
        <span lang="ar" dir="rtl">
          {tabHint.ar}
        </span>
      </p>
      <CodeEditor
        value={draft}
        onChange={onDraft}
        viewRef={viewRef}
        label={`${label.en} · ${label.ar}`}
        describedBy="editor-hint"
        hidden={hidden}
      />
      <footer className={styles.bottom}>
        <button type="button" className={styles.button} onClick={onBack}>
          <Bi text={ui("editor.back")} />
        </button>
        <output
          aria-live="polite"
          className={error || formatFailed ? styles.error : styles.status}
        >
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
        <button type="button" className={styles.button} onClick={format}>
          <Bi text={ui("editor.formatButton")} />
        </button>
        <button
          type="button"
          className={`${styles.button} ${styles.primary}`}
          onClick={() => run("all")}
        >
          <Bi text={ui("editor.run")} />
        </button>
      </footer>
    </div>
  );
}
