import { useState } from "react";
import Turn from "../../animations/Turn.jsx";
import Bi from "../../components/Bi.jsx";
import Section from "../../components/Section.jsx";
import ShapeMark from "../../components/ShapeMark.jsx";
import { experience, typeMarkers } from "../../data/experience.js";
import useMediaQuery from "../../hooks/useMediaQuery.js";
import { ui } from "../../i18n/ui.js";
import styles from "./ExperienceSection.module.css";
import TimelineItem from "./TimelineItem.jsx";

const title = ui("experience.title");
const typesInUse = [...new Set(experience.map((item) => item.type))];

export default function ExperienceSection() {
  // Mirrored columns need room for two; narrower screens pair the languages inside one card.
  const mirrored = useMediaQuery("(min-width: 52em)");
  const [hoveredType, setHoveredType] = useState(null);
  return (
    <Section id="experience" title={title}>
      <ul className={styles.legend}>
        {typesInUse.map((type) => (
          <li
            key={type}
            onPointerEnter={() => setHoveredType(type)}
            onPointerLeave={() => setHoveredType(null)}
          >
            <Turn className={styles.mark} active={hoveredType === type}>
              <ShapeMark {...typeMarkers[type]} />
            </Turn>
            <Bi text={ui(`experience.types.${type}`)} />
          </li>
        ))}
      </ul>
      <ol className={styles.timeline}>
        {experience.map((item) => (
          <TimelineItem key={item.id} item={item} mirrored={mirrored} />
        ))}
      </ol>
    </Section>
  );
}
