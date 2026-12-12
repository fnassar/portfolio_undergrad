import Bi from "../../components/Bi.jsx";
import ShapeMark from "../../components/ShapeMark.jsx";
import { categoryShape } from "../../data/projects.js";
import { projectHash } from "../../hooks/useHashModal.js";
import { ui } from "../../i18n/ui.js";
import styles from "./ProjectCard.module.css";

// One project, compact enough to sit in a pinned screen: image, both titles, both summaries, a link.
// Pointing at or focusing anything in it feeds its image into the background.
export default function ProjectCard({ project, feed }) {
  return (
    <article className={styles.card} {...feed}>
      <img className={styles.image} src={project.image} alt="" />
      <p className={styles.kind}>
        <ShapeMark shape={categoryShape[project.category]} filled />
        <Bi text={ui(`projects.tabs.${project.category}`)} />
      </p>
      <h3 className={styles.title}>
        <span lang="en">{project.title.en}</span>
        <span lang="ar" dir="rtl">
          {project.title.ar}
        </span>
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
        onPointerEnter={project.loadWriteup}
        onFocus={project.loadWriteup}
      >
        <Bi text={ui("projects.open")} />
      </a>
    </article>
  );
}
