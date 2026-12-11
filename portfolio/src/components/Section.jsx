import SectionHeading from "./SectionHeading.jsx";
import styles from "./Section.module.css";

export default function Section({ id, title, className, children }) {
  return (
    <section
      id={id}
      className={className ? `${styles.section} ${className}` : styles.section}
      aria-labelledby={`${id}-title`}
      tabIndex={-1}
    >
      <SectionHeading id={`${id}-title`} title={title} />
      {children}
    </section>
  );
}
