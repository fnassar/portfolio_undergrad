import Turn from "../../animations/Turn.jsx";
import ExternalLink from "../../components/ExternalLink.jsx";
import ShapeMark from "../../components/ShapeMark.jsx";
import TagList from "../../components/TagList.jsx";
import { typeMarkers } from "../../data/experience.js";
import { ui } from "../../i18n/ui.js";
import BulletList from "../../writeups/blocks/BulletList.jsx";
import styles from "./TimelineItem.module.css";

// One language's column of a timeline entry, with its own spine and marker on its starting edge:
// the left for English, the right for Arabic.
export default function TimelineSide({ item, lang, open, onToggle, hovered }) {
  const detailsId = `${item.id}-${lang}-details`;
  return (
    <div lang={lang} dir={lang === "ar" ? "rtl" : "ltr"} className={styles.side}>
      <Turn className={styles.mark} active={hovered}>
        <ShapeMark {...typeMarkers[item.type]} />
      </Turn>
      <p className={styles.meta}>
        <span className={styles.period} dir="ltr">
          {item.period}
        </span>
        <span>{ui(`experience.types.${item.type}`)[lang]}</span>
      </p>
      <h3 className={styles.org}>
        {item.link ? (
          <ExternalLink className={styles.orgLink} href={item.link}>
            {item.org[lang]} <span aria-hidden="true">↗</span>
          </ExternalLink>
        ) : (
          item.org[lang]
        )}
      </h3>
      <p className={styles.role}>{item.role[lang]}</p>
      <p className={styles.summary}>{item.summary[lang]}</p>
      <button
        type="button"
        className={styles.toggle}
        aria-expanded={open}
        aria-controls={detailsId}
        onClick={onToggle}
      >
        <span className={styles.sign} aria-hidden="true">
          {open ? "−" : "+"}
        </span>
        {ui(open ? "experience.hide" : "experience.show")[lang]}
      </button>
      <div id={detailsId} className={styles.details} hidden={!open}>
        <BulletList items={item.bullets.map((bullet) => bullet[lang])} />
        <TagList tags={item.tags} lang={lang} />
      </div>
    </div>
  );
}
