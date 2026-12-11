import Bi from "../../components/Bi.jsx";
import ShapeMark from "../../components/ShapeMark.jsx";
import { categoryShape, projectsByCategory } from "../../data/projects.js";
import { ui } from "../../i18n/ui.js";
import styles from "./ProjectTabs.module.css";

const arrowSteps = { ArrowRight: 1, ArrowLeft: -1 };

export default function ProjectTabs({ tabIds, active, onChange }) {
  function moveWithArrows(event) {
    const step = arrowSteps[event.key];
    if (!step) return;
    const next = tabIds[(tabIds.indexOf(active) + step + tabIds.length) % tabIds.length];
    onChange(next);
    document.getElementById(`tab-${next}`).focus();
  }

  return (
    <div className={styles.tabs} role="tablist" aria-label={ui("projects.tabsLabel").en}>
      {tabIds.map((id) => (
        <button
          key={id}
          id={`tab-${id}`}
          type="button"
          role="tab"
          aria-selected={id === active}
          aria-controls={`panel-${id}`}
          tabIndex={id === active ? 0 : -1}
          className={styles.tab}
          onClick={() => onChange(id)}
          onKeyDown={moveWithArrows}
        >
          <ShapeMark shape={categoryShape[id]} filled={id === active} />
          <Bi text={ui(`projects.tabs.${id}`)} />
          <span className={styles.count}>{projectsByCategory[id].length}</span>
        </button>
      ))}
    </div>
  );
}
