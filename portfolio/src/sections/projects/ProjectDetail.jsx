import { lazy, Suspense } from "react";
import Bi from "../../components/Bi.jsx";
import LinkButton from "../../components/LinkButton.jsx";
import Pair from "../../components/Pair.jsx";
import ShapeMark from "../../components/ShapeMark.jsx";
import TagList from "../../components/TagList.jsx";
import { categoryShape, projects } from "../../data/projects.js";
import { ui } from "../../i18n/ui.js";
import styles from "./ProjectDetail.module.css";

const writeups = Object.fromEntries(
  projects
    .filter((project) => project.loadWriteup)
    .map((project) => [project.id, lazy(project.loadWriteup)]),
);

export default function ProjectDetail({ project }) {
  const Writeup = writeups[project.id];
  const withLabel = ui("projects.with");
  const team = project.team
    ? {
        en: `${withLabel.en} ${new Intl.ListFormat("en").format(project.team)}`,
        ar: `${withLabel.ar} ${new Intl.ListFormat("ar").format(project.team)}`,
      }
    : null;

  return (
    <article className={styles.detail}>
      <header className={styles.header}>
        <p className={styles.kind}>
          <ShapeMark shape={categoryShape[project.category]} filled />
          <Bi text={ui(`projects.tabs.${project.category}`)} />
        </p>
        <Pair as="h2" cell="span" className={styles.title} text={project.title}>
          {(title) => title}
        </Pair>
        {team ? (
          <Pair text={team} className={styles.team}>
            {(line) => <p>{line}</p>}
          </Pair>
        ) : null}
        <TagList tags={project.tags} />
        {project.links.length ? (
          <div className={styles.links}>
            {project.links.map((link) => (
              <LinkButton key={link.href} href={link.href}>
                <Bi text={ui(["links", link.label], link.label)} />
              </LinkButton>
            ))}
          </div>
        ) : null}
      </header>

      {Writeup ? (
        <Suspense
          fallback={
            <Bi as="p" className={styles.loading} text={ui("projects.loading")} />
          }
        >
          <Writeup />
        </Suspense>
      ) : (
        <>
          <img className={styles.image} src={project.image} alt="" />
          <Pair text={project.summary}>{(summary) => <p>{summary}</p>}</Pair>
        </>
      )}
    </article>
  );
}
