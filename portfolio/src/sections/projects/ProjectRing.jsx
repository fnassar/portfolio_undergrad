import { useRef } from "react";
import Crossfade from "../../animations/Crossfade.jsx";
import TitleRing from "../../animations/TitleRing.jsx";
import useScrollIndex, { scrollToIndex } from "../../animations/useScrollIndex.js";
import { projects } from "../../data/projects.js";
import useProjectFeed from "../../hooks/useProjectFeed.js";
import ProjectCard from "./ProjectCard.jsx";
import styles from "./ProjectRing.module.css";

const titles = {
  en: projects.map((project) => project.title.en),
  ar: projects.map((project) => project.title.ar),
};

// Layout 3: every title on two mirrored drums, English on the left and Arabic on the right, turning
// with the page scroll; the project facing you sits between them. The Arabic drum mirrors the
// English one, so it is hidden from screen readers (the card carries the Arabic).
export default function ProjectRing() {
  const trackRef = useRef(null);
  const { progress, index } = useScrollIndex(trackRef, projects.length);
  const feed = useProjectFeed();
  const pick = (position) => scrollToIndex(trackRef.current, position, projects.length);

  return (
    <div ref={trackRef} className={styles.track} style={{ "--count": projects.length }}>
      <div className={styles.pinned}>
        <TitleRing
          titles={titles.en}
          progress={progress}
          active={index}
          lang="en"
          onPick={pick}
        />
        <Crossfade id={projects[index].id} className={styles.center}>
          <ProjectCard
            project={projects[index]}
            feed={feed(projects[index])}
            showArabicTitle
          />
        </Crossfade>
        <TitleRing
          titles={titles.ar}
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
