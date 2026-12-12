import Bi from "../../components/Bi.jsx";
import ShapeMark from "../../components/ShapeMark.jsx";
import { categoryShape } from "../../data/projects.js";
import { projectHash } from "../../hooks/useHashModal.js";
import { ui } from "../../i18n/ui.js";
import styles from "./ProjectCard.module.css";

// One project, compact enough to sit in a pinned screen: image, both titles, both summaries, a link.
export default function ProjectCard({ project, feed, showArabicTitle = true }) {
  return (
    <article className={styles.card}>
      <img className={styles.image} src={project.image} alt="" />
      <p className={styles.kind}>
        <ShapeMark shape={categoryShape[project.category]} filled />
        <Bi text={ui(`projects.tabs.${project.category}`)} />
      </p>
      <h3 className={styles.title}>
        <span lang="en">{project.title.en}</span>
        {showArabicTitle ? (
          <span lang="ar" dir="rtl">
            {project.title.ar}
          </span>
        ) : null}
      </h3>
      <p lang="en" className={styles.summary}>
        {project.summary.en}
      </p>
      <p lang="ar" dir="rtl" className={styles.summary}>
        {project.summary.ar}
      </p>
      <a
        className={styles.open}
        href={projectHash(project.id)}
        {...feed}
        onPointerEnter={(event) => {
          feed.onPointerEnter(event);
          project.loadWriteup?.();
        }}
      >
        <Bi text={ui("projects.open")} />
      </a>
    </article>
  );
}
