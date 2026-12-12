import { useState } from "react";
import Turn from "../../animations/Turn.jsx";
import Bi from "../../components/Bi.jsx";
import ShapeMark from "../../components/ShapeMark.jsx";
import TagList from "../../components/TagList.jsx";
import { categoryShape } from "../../data/projects.js";
import { projectHash } from "../../hooks/useHashModal.js";
import { ui } from "../../i18n/ui.js";
import styles from "./ProjectIndex.module.css";

// One line of `ls`. Tapping (or clicking) it opens a preview under it with a link to the write-up;
// tapping again closes it. The list keeps only one row open (`open`, `onToggle`). With a mouse it also previews while pointed at. Its image feeds the
// background meanwhile.
export default function ProjectRow({ project, number, feed, open, onToggle }) {
  const previewId = `preview-${project.id}`;
  const label = ui(open ? "projects.less" : "projects.more");
  const [hovered, setHovered] = useState(false);

  return (
    <li
      className={styles.item}
      data-open={open}
      {...feed}
      onPointerEnter={(event) => {
        feed.onPointerEnter(event);
        setHovered(true);
      }}
      onPointerLeave={(event) => {
        feed.onPointerLeave(event);
        setHovered(false);
      }}
    >
      <button
        type="button"
        className={styles.row}
        aria-expanded={open}
        aria-controls={previewId}
        onClick={() => {
          onToggle();
          project.loadWriteup?.();
        }}
      >
        <span className={styles.number}>{String(number).padStart(2, "0")}</span>
        <Turn className={styles.mark} active={hovered}>
          <ShapeMark shape={categoryShape[project.category]} />
        </Turn>
        <span lang="en" className={styles.title}>
          {project.title.en}
        </span>
        <span lang="ar" dir="rtl" className={`${styles.title} ${styles.ar}`}>
          {project.title.ar}
        </span>
        <span className="visually-hidden">{`${label.en} · ${label.ar}`}</span>
      </button>
      <div id={previewId} className={styles.preview}>
        <div className={styles.previewInner}>
          <img className={styles.thumb} src={project.image} alt="" loading="lazy" />
          <p lang="en" className={styles.summary}>
            {project.summary.en}
          </p>
          <p lang="ar" dir="rtl" className={styles.summary}>
            {project.summary.ar}
          </p>
          <div className={styles.extra}>
            <TagList tags={project.tags} />
            <a className={styles.open} href={projectHash(project.id)}>
              <Bi text={ui("projects.open")} />
            </a>
          </div>
        </div>
      </div>
    </li>
  );
}
