import Pair from "../components/Pair.jsx";
import { pick } from "../i18n/ui.js";
import ar from "../i18n/ar/digitalDoodle.json";
import en from "../i18n/en/digitalDoodle.json";
import Columns from "./blocks/Columns.jsx";
import Gallery from "./blocks/Gallery.jsx";
import Panel from "./blocks/Panel.jsx";
import Paragraphs from "./blocks/Paragraphs.jsx";
import VideoEmbed from "./blocks/VideoEmbed.jsx";
import WriteupSection from "./blocks/WriteupSection.jsx";

const text = { en, ar };
const UPLOADS = "https://intro.nyuadim.com/wp-content/uploads/2021/12";
const imageFiles = [
  "drawing-768x574.png",
  "IMG_4442-768x576.png",
  "IMG_4452-768x576.png",
];
const images = imageFiles.map((file, index) => ({
  src: `${UPLOADS}/${file}`,
  alt: en.images[index],
}));
const showcaseVideos = ["657146942", "657147229", "657145943"];

export default function DigitalDoodle() {
  return (
    <>
      <Paragraphs items={pick(text, "intro")} />
      <Gallery images={images} />

      <WriteupSection title={pick(text, "implementationTitle")}>
        <Paragraphs items={pick(text, "implementation")} />
      </WriteupSection>

      <WriteupSection title={pick(text, "lessonsTitle")}>
        {en.lessons.map((lesson, index) => (
          <Pair key={lesson.title} text={pick(text, ["lessons", index])}>
            {(entry) => (
              <Panel title={entry.title}>
                <p>{entry.text}</p>
              </Panel>
            )}
          </Pair>
        ))}
      </WriteupSection>

      <WriteupSection title={pick(text, "showcaseTitle")}>
        <Paragraphs items={pick(text, "showcase")} />
        <Columns>
          {showcaseVideos.map((id) => (
            <VideoEmbed
              key={id}
              src={`https://player.vimeo.com/video/${id}`}
              title={en.videoTitle}
            />
          ))}
        </Columns>
      </WriteupSection>
    </>
  );
}
