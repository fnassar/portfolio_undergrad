import { AnimatePresence, motion } from "motion/react";
import styles from "./Crossfade.module.css";

// Fades between children whenever `id` changes; the old and new share one grid cell so nothing jumps.
export default function Crossfade({ id, className, children }) {
  return (
    <div className={className ? `${styles.stack} ${className}` : styles.stack}>
      <AnimatePresence initial={false}>
        <motion.div
          key={id}
          className={styles.item}
          initial={{ opacity: 0, filter: "blur(0.5rem)" }}
          animate={{ opacity: 1, filter: "blur(0rem)" }}
          exit={{ opacity: 0, filter: "blur(0.5rem)" }}
          transition={{ duration: 0.35 }}
        >
          {children}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
