import { useEffect, useRef, useState } from "react";
import Bi from "../components/Bi.jsx";
import { ui } from "../i18n/ui.js";
import { runCommand } from "./commands.js";
import styles from "./Prompt.module.css";

const hint = ui("live.hint");

// A one-line command prompt. It only runs the whitelisted commands in commands.js. "/" focuses it.
// `edit()` calls `onEdit` to open the code editor.
export default function Prompt({ onEdit }) {
  const inputRef = useRef(null);
  const [result, setResult] = useState(null);

  useEffect(() => {
    const onKey = (event) => {
      const input = inputRef.current;
      const typing = event.target.closest?.("input, textarea, [contenteditable]");
      if (event.key !== "/" || typing || input.closest("[inert]")) return;
      event.preventDefault();
      input.focus();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const onSubmit = (event) => {
    event.preventDefault();
    const input = inputRef.current;
    if (!input.value.trim()) return;
    const next = runCommand(input.value);
    setResult(next);
    input.value = "";
    if (next.action === "edit") onEdit();
  };

  return (
    <form className={styles.prompt} onSubmit={onSubmit}>
      <label className={styles.label}>
        <span aria-hidden="true" className={styles.caret}>
          &gt;
        </span>
        <Bi text={ui("live.prompt")} className="visually-hidden" />
        {/* A blinking block while the prompt is empty and not focused, so it reads as a live input. */}
        <span aria-hidden="true" className={styles.blink} />
        <input
          ref={inputRef}
          className={styles.input}
          name="command"
          placeholder={`${hint.en} · ${hint.ar}`}
          translate="no"
          spellCheck={false}
          autoComplete="off"
          autoCapitalize="off"
          enterKeyHint="go"
          // Start loading the editor as soon as someone might type edit().
          onFocus={() => import("./Editor.jsx")}
        />
      </label>
      <output aria-live="polite" className={result?.error ? styles.error : styles.result}>
        {result ? <Bi text={result.message} /> : null}
      </output>
    </form>
  );
}
