import Turn from "../../animations/Turn.jsx";
import Bi from "../../components/Bi.jsx";
import ExternalLink from "../../components/ExternalLink.jsx";
import Pair from "../../components/Pair.jsx";
import ShapeMark from "../../components/ShapeMark.jsx";
import TagList from "../../components/TagList.jsx";
import { typeMarkers } from "../../data/experience.js";
import { ui } from "../../i18n/ui.js";
import BulletList from "../../writeups/blocks/BulletList.jsx";
import styles from "./TimelineItem.module.css";

// One job on a narrow screen: a single spine and card, with English and Arabic paired field by field
// (the Arabic of each line right under its English), instead of the whole job twice.
export default function TimelineCompact({ item, open, onToggle, hovered }) {
  const detailsId = `${item.id}-details`;
  const bullets = {
    en: item.bullets.map((bullet) => bullet.en),
    ar: item.bullets.map((bullet) => bullet.ar),
  };

  return (
    <div className={styles.side}>
      <Turn className={styles.mark} active={hovered}>
        <ShapeMark {...typeMarkers[item.type]} />
      </Turn>
      <p className={styles.meta}>
        <span className={styles.period}>{item.period}</span>
        <Bi text={ui(`experience.types.${item.type}`)} />
      </p>
      <h3 className={styles.org}>
        {item.link ? (
          <ExternalLink className={styles.orgLink} href={item.link}>
            <span lang="en">{item.org.en}</span> <span aria-hidden="true">↗</span>
          </ExternalLink>
        ) : (
          <span lang="en">{item.org.en}</span>
        )}
        <span lang="ar" dir="rtl" className={styles.pairAr}>
          {item.org.ar}
        </span>
      </h3>
      <p className={styles.role}>
        <span lang="en">{item.role.en}</span>
        <span lang="ar" dir="rtl" className={styles.pairAr}>
          {item.role.ar}
        </span>
      </p>
      <p className={styles.summary}>
        <span lang="en">{item.summary.en}</span>
        <span lang="ar" dir="rtl" className={styles.pairAr}>
          {item.summary.ar}
        </span>
      </p>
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
        <Bi text={ui(open ? "experience.hide" : "experience.show")} />
      </button>
      <div id={detailsId} className={styles.details} hidden={!open}>
        <Pair text={bullets}>{(list) => <BulletList items={list} />}</Pair>
        <TagList tags={item.tags} />
      </div>
    </div>
  );
}
