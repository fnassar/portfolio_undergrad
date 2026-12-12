import { useRef } from "react";
import Crossfade from "../../animations/Crossfade.jsx";
import TitleRing from "../../animations/TitleRing.jsx";
import useScrollIndex, { scrollToIndex } from "../../animations/useScrollIndex.js";
import { categoryShape, projectsByCategory } from "../../data/projects.js";
import useProjectFeed from "../../hooks/useProjectFeed.js";
import { ui } from "../../i18n/ui.js";
import ProjectCard from "./ProjectCard.jsx";
import styles from "./ProjectRing.module.css";

// Around the drum: ./code/, the code projects, ./art/, the art projects.
const slots = ["code", "art"].flatMap((category) => [
  { category },
  ...projectsByCategory[category].map((project) => ({ category, project })),
]);

function faces(lang) {
  return slots.map(({ category, project }) => ({
    key: project ? project.id : category,
    folder: !project,
    shape: categoryShape[category],
    // The path stays left to right inside the Arabic label (U+2066/U+2069 isolate it).
    text: project
      ? project.title[lang]
      : `\u2066./${category}/\u2069 · ${ui(`projects.tabs.${category}`)[lang]}`,
  }));
}

const english = faces("en");
const arabic = faces("ar");

// Desktop: every title on two mirrored drums, English on the left and Arabic on the right, turning
// once around as the page scrolls; the project facing you sits between them. On a folder label the
// card shows that folder's first project. The Arabic drum mirrors the English one, so screen readers
// skip it (the card carries the Arabic).
export default function ProjectRing() {
  const trackRef = useRef(null);
  const { progress, index } = useScrollIndex(trackRef, slots.length);
  const feed = useProjectFeed();
  const project = slots[index].project ?? slots[index + 1].project;
  const pick = (position) => scrollToIndex(trackRef.current, position, slots.length);

  return (
    <div ref={trackRef} className={styles.track} style={{ "--count": slots.length }}>
      <div className={styles.pinned}>
        <TitleRing
          faces={english}
          progress={progress}
          active={index}
          lang="en"
          onPick={pick}
        />
        <Crossfade id={project.id} className={styles.center}>
          <ProjectCard project={project} feed={feed(project)} />
        </Crossfade>
        <TitleRing
          faces={arabic}
          progress={progress}
          active={index}
          lang="ar"
          onPick={pick}
          hidden
        />
      </div>
    </div>
  );
}
