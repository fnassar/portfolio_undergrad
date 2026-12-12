import { useReducedMotion, useScroll } from "motion/react";
import { useRef } from "react";
import ScrollWord from "./ScrollWord.jsx";
import styles from "./ScrollWords.module.css";

// A paragraph whose words light up one after another as it scrolls through the screen (words, never
// letters, so Arabic keeps its joins). Screen readers get the plain text.
export default function ScrollWords({ text, lang, className }) {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.9", "end 0.55"],
  });
  const words = text.split(" ");

  return (
    <p
      ref={ref}
      lang={lang}
      dir={lang === "ar" ? "rtl" : undefined}
      className={className}
    >
      <span className="visually-hidden">{text}</span>
      <span aria-hidden="true" className={styles.words}>
        {words.map((word, index) =>
          reduce ? (
            <span key={index}>{word}</span>
          ) : (
            <ScrollWord
              key={index}
              progress={scrollYProgress}
              start={index / words.length}
              end={(index + 1) / words.length}
            >
              {word}
            </ScrollWord>
          ),
        )}
      </span>
    </p>
  );
}
