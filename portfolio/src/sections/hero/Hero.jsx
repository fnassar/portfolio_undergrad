import { useRef } from "react";
import ScrollSettle from "../../animations/ScrollSettle.jsx";
import TextReveal from "../../animations/TextReveal.jsx";
import { ui } from "../../i18n/ui.js";
import CodeLayer from "../../livecode/CodeLayer.jsx";
import Prompt from "../../livecode/Prompt.jsx";
import styles from "./Hero.module.css";

const name = ui("hero.name");
const tagline = ui("hero.tagline");

// The live-coded scene over the site's Hydra background: `code` (the running patch) typed out, the names
// and a prompt.
// It stays pinned while the hero scrolls (the names travel from the center down to the anchored-low
// layout), then scrolls away with the hero.
export default function Hero({ code, onEdit }) {
  const ref = useRef(null);

  return (
    <header id="top" ref={ref} className={styles.hero}>
      <ScrollSettle target={ref} className={styles.stage}>
        <CodeLayer code={code} />
        <div className={styles.content}>
          <div className={styles.spread}>
            <p lang="en" className={`${styles.tagline} ${styles.en}`} data-settle="3">
              {tagline.en}
            </p>
            <p
              lang="ar"
              dir="rtl"
              className={`${styles.tagline} ${styles.ar}`}
              data-settle="4"
            >
              {tagline.ar}
            </p>
            <h1 className={styles.name}>
              <span lang="en" className={styles.en} data-settle="1">
                <TextReveal text={name.en} />
              </span>
              <span lang="ar" dir="rtl" className={styles.ar} data-settle="2">
                <TextReveal text={name.ar} delay={0.25} />
              </span>
            </h1>
          </div>
        </div>
        <div className={styles.promptBar}>
          <Prompt onEdit={onEdit} />
        </div>
      </ScrollSettle>
    </header>
  );
}
