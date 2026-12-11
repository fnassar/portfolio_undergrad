import Bi from "../components/Bi.jsx";
import { ui } from "../i18n/ui.js";
import { editorKeys, hydraLinks } from "./editorRun.js";
import styles from "./Editor.module.css";

// The editor's top corner: Hydra's keys, then links to Hydra's own references.
export default function EditorKeys() {
  const refs = ui("editor.refs");
  return (
    <div className={styles.corner}>
      <dl
        className={styles.keys}
        aria-label={`${ui("editor.keys").en} · ${ui("editor.keys").ar}`}
      >
        {editorKeys.map(({ keys, label }) => (
          <div key={label} className={styles.key}>
            <dt>
              {keys.map((key, index) => (
                <span key={key}>
                  {index ? " + " : null}
                  <kbd>{key}</kbd>
                </span>
              ))}
            </dt>
            <dd>
              <Bi text={ui(label)} />
            </dd>
          </div>
        ))}
      </dl>
      <nav className={styles.refs} aria-label={`${refs.en} · ${refs.ar}`}>
        {hydraLinks.map(({ href, label }) => (
          <a
            key={href}
            href={href}
            target="_blank"
            rel="noreferrer"
            className={styles.ref}
          >
            <Bi text={ui(label)} />
            <span aria-hidden="true"> ↗</span>
          </a>
        ))}
      </nav>
    </div>
  );
}
