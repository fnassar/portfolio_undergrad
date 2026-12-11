import ShapeMark from "../../components/ShapeMark.jsx";
import { categoryShape } from "../../data/projects.js";
import { projectHash } from "../../hooks/useHashModal.js";
import styles from "./ProjectCard.module.css";

export default function ProjectCard({ project }) {
  return (
    <li className={styles.card}>
      <a
        className={styles.link}
        href={projectHash(project.id)}
        onPointerEnter={project.loadWriteup}
        onFocus={project.loadWriteup}
      >
        <img className={styles.image} src={project.image} alt="" loading="lazy" />
        <div className={styles.body}>
          <h3 className={styles.title}>
            <span lang="en" className={styles.en}>
              <ShapeMark shape={categoryShape[project.category]} />
              {project.title.en}
            </span>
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
        </div>
      </a>
    </li>
  );
}
