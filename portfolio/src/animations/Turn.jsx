import { motion } from "motion/react";

// Makes one full turn each time `active` becomes true (e.g. its job is hovered); otherwise still.
// Motion's reduced-motion setting skips the turn.
export default function Turn({ className, active = false, children }) {
  return (
    <motion.span
      className={className}
      animate={{ rotate: active ? 360 : 0 }}
      transition={active ? { duration: 0.9, ease: [0.6, 0, 0.2, 1] } : { duration: 0 }}
    >
      {children}
    </motion.span>
  );
}
