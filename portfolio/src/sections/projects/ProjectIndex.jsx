import { useState } from "react";
import Turn from "../../animations/Turn.jsx";
import Bi from "../../components/Bi.jsx";
import ShapeMark from "../../components/ShapeMark.jsx";
import { categoryShape, projectsByCategory } from "../../data/projects.js";
import useProjectFeed from "../../hooks/useProjectFeed.js";
import { ui } from "../../i18n/ui.js";
import styles from "./ProjectIndex.module.css";
import ProjectRow from "./ProjectRow.jsx";

const categories = ["code", "art"];

// The projects as the output of `ls`: one folder per category, each folding open and shut.
// Opening a project closes whichever was open, in either folder.
export default function ProjectIndex() {
  const feed = useProjectFeed();
  const [openId, setOpenId] = useState(null);
  const [hoveredFolder, setHoveredFolder] = useState(null);
  return (
    <div className={styles.index}>
      <p className={styles.command} aria-hidden="true" translate="no">
        <span className={styles.prompt}>~/projects $</span> ls ./code ./art
      </p>
      {categories.map((category) => (
        <details key={category} className={styles.folderBlock} open>
          <summary
            className={styles.folder}
            onPointerEnter={() => setHoveredFolder(category)}
            onPointerLeave={() => setHoveredFolder(null)}
          >
            <Turn className={styles.mark} active={hoveredFolder === category}>
              <ShapeMark shape={categoryShape[category]} filled />
            </Turn>
            <span className={styles.path} translate="no">
              ./{category}/
            </span>
            <Bi text={ui(`projects.tabs.${category}`)} />
            <span className={styles.count}>{projectsByCategory[category].length}</span>
          </summary>
          <ol className={styles.rows}>
            {projectsByCategory[category].map((project, index) => (
              <ProjectRow
                key={project.id}
                project={project}
                number={index + 1}
                feed={feed(project)}
                open={openId === project.id}
                onToggle={() => setOpenId(openId === project.id ? null : project.id)}
              />
            ))}
          </ol>
        </details>
      ))}
    </div>
  );
}
