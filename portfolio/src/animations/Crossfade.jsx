import { motion } from "motion/react";

// Fades in each new child when `id` changes. The old one goes at once (no exit animation), so fast
// scrolling never stacks several children on top of each other.
export default function Crossfade({ id, className, children }) {
  return (
    <div className={className}>
      <motion.div
        key={id}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.25 }}
      >
        {children}
      </motion.div>
    </div>
  );
}
