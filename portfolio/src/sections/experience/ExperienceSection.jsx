import Bi from "../../components/Bi.jsx";
import Section from "../../components/Section.jsx";
import ShapeMark from "../../components/ShapeMark.jsx";
import { experience, typeMarkers } from "../../data/experience.js";
import { ui } from "../../i18n/ui.js";
import styles from "./ExperienceSection.module.css";
import TimelineItem from "./TimelineItem.jsx";

const title = ui("experience.title");
const typesInUse = [...new Set(experience.map((item) => item.type))];

export default function ExperienceSection() {
  return (
    <Section id="experience" title={title}>
      <ul className={styles.legend}>
        {typesInUse.map((type) => (
          <li key={type}>
            <ShapeMark {...typeMarkers[type]} />
            <Bi text={ui(`experience.types.${type}`)} />
          </li>
        ))}
      </ul>
      <ol className={styles.timeline}>
        {experience.map((item) => (
          <TimelineItem key={item.id} item={item} />
        ))}
      </ol>
    </Section>
  );
}
