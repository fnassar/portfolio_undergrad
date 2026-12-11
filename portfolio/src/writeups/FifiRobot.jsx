import ExternalLink from "../components/ExternalLink.jsx";
import Pair from "../components/Pair.jsx";
import { pick } from "../i18n/ui.js";
import ar from "../i18n/ar/fifiRobot.json";
import en from "../i18n/en/fifiRobot.json";
import BulletList from "./blocks/BulletList.jsx";
import Gallery from "./blocks/Gallery.jsx";
import Panel from "./blocks/Panel.jsx";
import Paragraphs from "./blocks/Paragraphs.jsx";
import VideoEmbed from "./blocks/VideoEmbed.jsx";
import WriteupSection from "./blocks/WriteupSection.jsx";
import FifiTechnical from "./FifiTechnical.jsx";

const text = { en, ar };
const buildFiles = ["cactus", "robot1", "robot2", "robot3", "robot4"];
const build = buildFiles.map((name, index) => ({
  src: `/images/IM/docs/fifi/${name}.jpg`,
  caption: pick(text, ["build", index]),
}));
const timelineLinks = [
  "https://www.youtube.com/watch?v=lRXLAeogv5U",
  "https://youtube.com/shorts/kRtGvE6MrPE",
];

export default function FifiRobot() {
  return (
    <>
      <Paragraphs items={pick(text, "intro")} />
      <VideoEmbed src="https://www.youtube.com/embed/Z11REMjYteA" title={en.videoTitle} />

      <WriteupSection title={pick(text, "timelineTitle")}>
        {en.timeline.map((entry, index) => (
          <Pair key={entry.date} text={pick(text, ["timeline", index])}>
            {(item) => (
              <Panel title={item.date}>
                <p>{item.text}</p>
                <ExternalLink href={timelineLinks[index]}>{item.link}</ExternalLink>
              </Panel>
            )}
          </Pair>
        ))}
      </WriteupSection>

      <WriteupSection title={pick(text, "conceptTitle")}>
        <Pair text={text}>
          {(t) => (
            <Panel title={t.charactersTitle}>
              <BulletList items={t.characters} />
            </Panel>
          )}
        </Pair>
        <Pair text={text}>
          {(t) => (
            <Panel title={t.scriptTitle}>
              <BulletList items={t.script} />
            </Panel>
          )}
        </Pair>
      </WriteupSection>

      <WriteupSection title={pick(text, "productionTitle")}>
        <Gallery images={build} />
        <Pair text={text}>
          {(t) => (
            <Panel title={t.challengesTitle}>
              <BulletList items={t.challenges} />
            </Panel>
          )}
        </Pair>
      </WriteupSection>

      <FifiTechnical text={text} />
    </>
  );
}
