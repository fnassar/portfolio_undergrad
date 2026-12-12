import ScrollWords from "../../animations/ScrollWords.jsx";
import Pair from "../../components/Pair.jsx";
import Section from "../../components/Section.jsx";
import ShapeMark from "../../components/ShapeMark.jsx";
import { ui } from "../../i18n/ui.js";
import styles from "./About.module.css";

const lead = ui("about.lead");
const paragraphs = ui("about.paragraphs");

// One screen: the lead as a statement that lights up word by word, English and Arabic side by side,
// then the rest of the bio as comments in a code file.
export default function About() {
  return (
    <Section id="about" title={ui("about.title")}>
      <div className={styles.statement}>
        <ScrollWords text={lead.en} lang="en" className={`${styles.lead} ${styles.en}`} />
        <ScrollWords text={lead.ar} lang="ar" className={`${styles.lead} ${styles.ar}`} />
      </div>
      <figure className={styles.file}>
        <figcaption className={styles.tab}>
          <ShapeMark shape="square" filled />
          {ui("about.file").en}
        </figcaption>
        {paragraphs.en.map((paragraph, index) => (
          <Pair key={paragraph} text={{ en: paragraph, ar: paragraphs.ar[index] }}>
            {(text) => <p className={styles.comment}>{text}</p>}
          </Pair>
        ))}
      </figure>
    </Section>
  );
}
