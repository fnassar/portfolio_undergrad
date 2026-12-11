import ExternalLink from "../../components/ExternalLink.jsx";
import styles from "./TimelineItem.module.css";

// One language's half of a timeline entry.
export default function TimelineSide({ item, lang }) {
  return (
    <>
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
    </>
  );
}
