import ExternalLink from "../components/ExternalLink.jsx";
import Pair from "../components/Pair.jsx";
import { pick } from "../i18n/ui.js";
import BulletList from "./blocks/BulletList.jsx";
import Gallery from "./blocks/Gallery.jsx";
import Panel from "./blocks/Panel.jsx";
import WriteupSection from "./blocks/WriteupSection.jsx";
import styles from "./blocks/blocks.module.css";
import SlenderManTeam from "./SlenderManTeam.jsx";

const pageNames = [
  "alone",
  "cant_run",
  "dont_look",
  "follows",
  "forest",
  "help_me",
  "no_eyes",
  "nonono",
];

export default function SlenderManBuild({ text }) {
  const pageDesigns = pageNames.map((name, index) => ({
    src: `/images/IM/docs/slenderman/pages/${name}.JPEG`,
    alt: `${text.en.tech.pageAlt} ${index + 1}`,
  }));

  return (
    <>
      <WriteupSection title={pick(text, "future.title")}>
        <Pair text={text}>
          {(t) => (
            <Panel title={t.future.expansionTitle}>
              <BulletList items={t.future.expansion} />
            </Panel>
          )}
        </Pair>
        <Pair text={text}>
          {(t) => (
            <Panel title={t.future.technicalTitle}>
              <BulletList items={t.future.technical} />
            </Panel>
          )}
        </Pair>
      </WriteupSection>

      <WriteupSection title={pick(text, "tech.title")}>
        <Pair text={text}>
          {(t) => (
            <Panel title={t.tech.socketTitle}>
              <BulletList items={t.tech.socket} />
            </Panel>
          )}
        </Pair>
        <Pair text={text}>
          {(t) => (
            <Panel title={t.tech.ml5Title}>
              <p>
                {t.tech.resources}{" "}
                <ExternalLink href="https://learn.ml5js.org/#/">
                  {t.tech.docsLink}
                </ExternalLink>
                {" · "}
                <ExternalLink href="https://thecodingtrain.com/learning/ml5/">
                  {t.tech.tutorialsLink}
                </ExternalLink>
              </p>
              <BulletList ordered items={t.tech.steps} />
            </Panel>
          )}
        </Pair>
        <Pair
          as="h4"
          cell="span"
          className={styles.subheading}
          text={pick(text, "tech.pagesTitle")}
        >
          {(title) => title}
        </Pair>
        <Gallery images={pageDesigns} columns={4} />
      </WriteupSection>

      <SlenderManTeam text={text} />
    </>
  );
}
