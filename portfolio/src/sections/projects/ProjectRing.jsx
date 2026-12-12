import { useInView } from "motion/react";
import { useContext, useEffect, useRef, useState } from "react";
import Crossfade from "../../animations/Crossfade.jsx";
import TitleRing from "../../animations/TitleRing.jsx";
import useScrollIndex, { scrollToIndex } from "../../animations/useScrollIndex.js";
import { categoryShape, projectsByCategory } from "../../data/projects.js";
import { VisualFeed } from "../../livecode/VisualFeed.js";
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
// card shows that folder's first project. The facing project feeds the background; pointing at another
// title previews that one. The Arabic drum mirrors the English one, so screen readers
// skip it (the card carries the Arabic).
export default function ProjectRing() {
  const trackRef = useRef(null);
  const { progress, index } = useScrollIndex(trackRef, slots.length);
  const project = slots[index].project ?? slots[index + 1].project;
  const setFeed = useContext(VisualFeed);
  // While the ring is on screen, the facing project feeds the background; a title (or the card)
  // under the pointer or focus previews its own project instead.
  const onScreen = useInView(trackRef, { margin: "-40% 0px -40% 0px" });
  const [previewed, setPreviewed] = useState(null);
  const image = previewed ?? (onScreen ? project.image : null);

  // Sent once the ring settles on a project (not for every title flying past), so fast scrolling
  // doesn't reload the background on every step.
  useEffect(() => {
    const timer = setTimeout(() => setFeed(image), 180);
    return () => clearTimeout(timer);
  }, [image, setFeed]);

  useEffect(() => () => setFeed(null), [setFeed]);

  const cardFeed = {
    onPointerEnter: () => setPreviewed(project.image),
    onPointerLeave: () => setPreviewed(null),
    onFocus: () => setPreviewed(project.image),
    onBlur: () => setPreviewed(null),
  };
  // Folder labels are skipped over, in the direction of travel; the drum wraps around.
  const pick = (position, step) => {
    let target = (position + slots.length) % slots.length;
    if (!slots[target].project) target = (target + step + slots.length) % slots.length;
    scrollToIndex(trackRef.current, target, slots.length);
  };
  const hover = (position) =>
    setPreviewed(position === null ? null : slots[position].project.image);

  return (
    <div ref={trackRef} className={styles.track} style={{ "--count": slots.length }}>
      <div className={styles.pinned}>
        <TitleRing
          faces={english}
          progress={progress}
          active={index}
          lang="en"
          onPick={pick}
          onHover={hover}
        />
        <Crossfade id={project.id} className={styles.center}>
          <ProjectCard project={project} feed={cardFeed} />
        </Crossfade>
        <TitleRing
          faces={arabic}
          progress={progress}
          active={index}
          lang="ar"
          onPick={pick}
          onHover={hover}
          hidden
        />
      </div>
    </div>
  );
}
