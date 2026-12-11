import { motion } from "motion/react";
import styles from "./TextReveal.module.css";

// Splits by word (not letter) so Arabic letters keep their joined forms.
// `label` is what screen readers hear, e.g. the plain text when `text` is stretched with tatweel.
export default function TextReveal({ text, label = text, delay = 0, className }) {
  return (
    <span className={className}>
      <span className="visually-hidden">{label}</span>
      <span className={styles.line} aria-hidden="true">
        {text.split(" ").map((word, index) => (
          <motion.span
            key={`${index}-${word}`}
            className={styles.word}
            initial={{ y: "110%", opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{
              delay: delay + index * 0.08,
              duration: 0.7,
              ease: [0.2, 0.8, 0.2, 1],
            }}
          >
            {word}
          </motion.span>
        ))}
      </span>
    </span>
  );
}
