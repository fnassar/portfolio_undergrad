import Pair from "../../components/Pair.jsx";
import Section from "../../components/Section.jsx";
import { ui } from "../../i18n/ui.js";
import Paragraphs from "../../writeups/blocks/Paragraphs.jsx";
import styles from "./About.module.css";

export default function About() {
  return (
    <Section id="about" title={ui("about.title")}>
      <Pair text={ui("about.lead")} className={styles.lead}>
        {(lead) => <p>{lead}</p>}
      </Pair>
      <div className={styles.body}>
        <Paragraphs items={ui("about.paragraphs")} />
      </div>
    </Section>
  );
}
