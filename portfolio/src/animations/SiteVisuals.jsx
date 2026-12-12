import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import HydraCanvas from "./HydraCanvas.jsx";
import styles from "./SiteVisuals.module.css";

// Hydra behind the whole site. `--rise` follows the scroll in screen heights: faint at the very top,
// full strength once the hero names have settled, then down to a reading level under the sections.
// Under the sections the visuals stay quiet behind the text (and well inside text contrast).
const READING = 0.42;

function rise(screens, reduce) {
  if (reduce) return screens < 1 ? 1 - (1 - READING) * screens : READING;
  if (screens < 1) return 0.4 + 0.6 * screens;
  if (screens < 2) return 1 - (1 - READING) * (screens - 1);
  return READING;
}

// `full` holds it at full strength (while the code editor is open). `image` and `onError` are passed
// to HydraCanvas.
export default function SiteVisuals({ patch, image, full, onError }) {
  const reduce = useReducedMotion();
  const { scrollY } = useScroll();
  const level = useTransform(scrollY, (y) => rise(y / window.innerHeight, reduce));

  return (
    <motion.div className={styles.visuals} style={{ "--rise": full ? 1 : level }}>
      <HydraCanvas patch={patch} image={image} onError={onError} />
    </motion.div>
  );
}
