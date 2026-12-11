import { useEffect, useRef } from "react";
import { ui } from "../i18n/ui.js";
import Bi from "./Bi.jsx";
import styles from "./Modal.module.css";

const closeLabel = ui("modal.close");

export default function Modal({ label, onClose, children }) {
  const dialogRef = useRef(null);

  useEffect(() => {
    if (!dialogRef.current.open) dialogRef.current.showModal();
  }, []);

  return (
    // Backdrop clicks land on the <dialog> itself; keyboard users close it with Esc.
    // eslint-disable-next-line jsx-a11y/click-events-have-key-events, jsx-a11y/no-noninteractive-element-interactions
    <dialog
      ref={dialogRef}
      className={styles.dialog}
      aria-label={label}
      onClose={onClose}
      onClick={(event) => event.target === event.currentTarget && onClose()}
    >
      <div className={styles.body}>
        <button type="button" className={styles.close} onClick={onClose}>
          <Bi text={closeLabel} /> <span aria-hidden="true">✕</span>
        </button>
        {children}
      </div>
    </dialog>
  );
}
