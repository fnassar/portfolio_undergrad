import { motion } from "motion/react";

// Turns its children slowly and endlessly (stopped under reduced motion by MotionConfig).
export default function Spin({ className, duration = 16, children }) {
  return (
    <motion.span
      className={className}
      animate={{ rotate: 360 }}
      transition={{ duration, ease: "linear", repeat: Infinity }}
    >
      {children}
    </motion.span>
  );
}
