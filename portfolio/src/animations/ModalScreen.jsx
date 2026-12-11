import { motion, useReducedMotion } from "motion/react";
import { useEffect, useRef } from "react";

// A full-screen modal <dialog> that wipes up from the bottom edge (where the prompt is) and back down
// when removed (inside ScreenTransition). Focus starts on the element marked `data-autofocus`. Being modal, it makes the rest of the page inert and Esc calls `onClose`.
export default function ModalScreen({ label, onClose, className, children }) {
  const ref = useRef(null);
  const reduce = useReducedMotion();

  useEffect(() => {
    const dialog = ref.current;
    const opener = document.activeElement;
    dialog.showModal();
    dialog.querySelector("[data-autofocus]")?.focus();
    return () => {
      dialog.close();
      opener?.focus();
    };
  }, []);

  return (
    <motion.dialog
      ref={ref}
      aria-label={label}
      className={className}
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      initial={{ clipPath: "inset(100% 0 0 0)" }}
      animate={{ clipPath: "inset(0% 0 0 0)" }}
      exit={{ clipPath: "inset(100% 0 0 0)" }}
      transition={{ duration: reduce ? 0 : 0.6, ease: [0.7, 0, 0.2, 1] }}
    >
      {children}
    </motion.dialog>
  );
}
