import { useState } from "react";
import Bi from "../../components/Bi.jsx";
import Pair from "../../components/Pair.jsx";
import ShapeMark from "../../components/ShapeMark.jsx";
import TagList from "../../components/TagList.jsx";
import { typeMarkers } from "../../data/experience.js";
import { ui } from "../../i18n/ui.js";
import BulletList from "../../writeups/blocks/BulletList.jsx";
import TimelineSide from "./TimelineSide.jsx";
import styles from "./TimelineItem.module.css";

// Pair hands each cell its language code, so TimelineSide can read item.org[lang] and so on.
const languages = { en: "en", ar: "ar" };

export default function TimelineItem({ item }) {
  const [open, setOpen] = useState(false);
  const detailsId = `${item.id}-details`;
  const bullets = {
    en: item.bullets.map((bullet) => bullet.en),
    ar: item.bullets.map((bullet) => bullet.ar),
  };

  return (
    <li className={styles.item}>
      <ShapeMark {...typeMarkers[item.type]} className={styles.mark} />
      <p className={styles.meta}>
        <span className={styles.period}>{item.period}</span>
        <Bi text={ui(`experience.types.${item.type}`)} />
      </p>
      <Pair text={languages}>{(lang) => <TimelineSide item={item} lang={lang} />}</Pair>
      <button
        type="button"
        className={styles.toggle}
        aria-expanded={open}
        aria-controls={detailsId}
        onClick={() => setOpen(!open)}
      >
        <span className={styles.sign} aria-hidden="true">
          {open ? "−" : "+"}
        </span>
        <Bi text={ui(open ? "experience.hide" : "experience.show")} />
      </button>
      <div id={detailsId} className={styles.details} hidden={!open}>
        <Pair text={bullets}>{(list) => <BulletList items={list} />}</Pair>
        <TagList tags={item.tags} />
      </div>
    </li>
  );
}
