import { EditorView } from "@codemirror/view";
import { useEffect, useRef } from "react";
import { editorState } from "./editorSetup.js";
import styles from "./Editor.module.css";

// A CodeMirror editor for `value`. `viewRef` receives the EditorView so the screen's commands can read
// the cursor and replace the text. Text set from outside (Reset, Format) is synced in.
export default function CodeEditor({
  value,
  onChange,
  viewRef,
  label,
  describedBy,
  hidden,
}) {
  const hostRef = useRef(null);
  const changeRef = useRef(onChange);

  useEffect(() => {
    changeRef.current = onChange;
  });

  useEffect(() => {
    const view = new EditorView({
      parent: hostRef.current,
      state: editorState(value, changeRef, {
        "aria-label": label,
        "aria-describedby": describedBy,
        "data-autofocus": "true",
      }),
    });
    viewRef.current = view;
    // Loaded after the screen opened: take focus now (otherwise the screen gives it on opening).
    if (view.dom.closest("dialog[open]")) view.focus();
    return () => {
      view.destroy();
      viewRef.current = null;
    };
    // Built once; later `value` changes are synced by the effect below.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    const view = viewRef.current;
    const current = view.state.doc.toString();
    if (current !== value) {
      view.dispatch({ changes: { from: 0, to: current.length, insert: value } });
    }
  }, [value, viewRef]);

  return (
    <div
      ref={hostRef}
      className={hidden ? `${styles.code} ${styles.hidden}` : styles.code}
    />
  );
}
