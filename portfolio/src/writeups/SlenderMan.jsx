import ExternalLink from "../components/ExternalLink.jsx";
import Pair from "../components/Pair.jsx";
import { pick } from "../i18n/ui.js";
import ar from "../i18n/ar/slenderMan.json";
import en from "../i18n/en/slenderMan.json";
import BulletList from "./blocks/BulletList.jsx";
import CodeBlock from "./blocks/CodeBlock.jsx";
import Gallery from "./blocks/Gallery.jsx";
import Panel from "./blocks/Panel.jsx";
import Paragraphs from "./blocks/Paragraphs.jsx";
import WriteupSection from "./blocks/WriteupSection.jsx";
import SlenderManBuild from "./SlenderManBuild.jsx";

const text = { en, ar };
const DIR = "/images/IM/docs/slenderman";
const uiFlowFiles = ["one", "two", "five", "three", "six", "seven", "eight", "wireframe"];
const testingFiles = ["test1", "test2", "test3", "test4", "test5"];
const mobileQuery = `@media only screen and (max-width: 850px) {
  /* Mobile-specific styles */
}`;
const uiFlow = uiFlowFiles.map((name, index) => ({
  src: `${DIR}/${name}.png`,
  caption: pick(text, ["design", "uiFlow", index]),
}));
const testingPhotos = testingFiles.map((name, index) => ({
  src: `${DIR}/${name}.jpeg`,
  alt: `${en.testing.photoAlt} ${index + 1}`,
}));

export default function SlenderMan() {
  return (
    <>
      <WriteupSection title={pick(text, "description.title")}>
        <Pair text={text}>
          {(t) => (
            <p>
              {t.description.beforeLink}{" "}
              <ExternalLink href="https://en.wikipedia.org/wiki/Slender_Man">
                {t.description.creepypastaLink}
              </ExternalLink>{" "}
              {t.description.betweenLinks}{" "}
              <ExternalLink href="https://ml5js.org/">ML5.js</ExternalLink>{" "}
              {t.description.afterLink}
            </p>
          )}
        </Pair>
        <Paragraphs items={pick(text, "description.players")} />
      </WriteupSection>

      <WriteupSection title={pick(text, "design.title")}>
        <Paragraphs items={pick(text, "design.intro")} />
        <CodeBlock code={mobileQuery} />
        <Gallery images={uiFlow} columns={4} />
      </WriteupSection>

      <WriteupSection title={pick(text, "testing.title")}>
        <Pair text={text}>
          {(t) => (
            <Panel title={t.testing.processTitle}>
              <p>{t.testing.process}</p>
            </Panel>
          )}
        </Pair>
        <Gallery images={testingPhotos} columns={5} />
        <Pair text={text}>
          {(t) => (
            <Panel title={t.testing.feedbackTitle}>
              <BulletList items={t.testing.feedback} />
            </Panel>
          )}
        </Pair>
      </WriteupSection>

      <SlenderManBuild text={text} />
    </>
  );
}
