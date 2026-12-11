import ProjectCard from "./ProjectCard.jsx";
import styles from "./ProjectList.module.css";

export default function ProjectList({ id, projects }) {
  return (
    <div id={`panel-${id}`} role="tabpanel" aria-labelledby={`tab-${id}`}>
      <ul className={styles.grid}>
        {projects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </ul>
    </div>
  );
}
