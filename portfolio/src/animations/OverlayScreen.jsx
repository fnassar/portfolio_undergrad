import { motion, useReducedMotion } from "motion/react";
import { useEffect, useRef } from "react";

// A full-screen <dialog> under the site nav that wipes up from the bottom edge (where the prompt is) and
// back down when removed (inside ScreenTransition). It is not modal, so the nav stays usable; the page
// behind is made inert by its owner. Focus starts on the element marked `data-autofocus` and returns to
// where it was on close. Esc calls `onClose` unless something inside (an autocomplete list) used it.
export default function OverlayScreen({ label, onClose, className, children }) {
  const ref = useRef(null);
  const closeRef = useRef(onClose);
  const reduce = useReducedMotion();

  useEffect(() => {
    closeRef.current = onClose;
  });

  useEffect(() => {
    const dialog = ref.current;
    const opener = document.activeElement;
    dialog.show();
    dialog.querySelector("[data-autofocus]")?.focus();
    const onKey = (event) => {
      if (event.key === "Escape" && !event.defaultPrevented) closeRef.current();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      dialog.close();
      opener?.focus();
    };
  }, []);

  return (
    <motion.dialog
      ref={ref}
      aria-label={label}
      className={className}
      initial={{ clipPath: "inset(100% 0 0 0)" }}
      animate={{ clipPath: "inset(0% 0 0 0)" }}
      exit={{ clipPath: "inset(100% 0 0 0)" }}
      transition={{ duration: reduce ? 0 : 0.6, ease: [0.7, 0, 0.2, 1] }}
    >
      {children}
    </motion.dialog>
  );
}
