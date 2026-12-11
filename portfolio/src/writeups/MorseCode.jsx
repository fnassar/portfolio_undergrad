import { pick } from "../i18n/ui.js";
import ar from "../i18n/ar/morseCode.json";
import en from "../i18n/en/morseCode.json";
import Gallery from "./blocks/Gallery.jsx";
import Paragraphs from "./blocks/Paragraphs.jsx";
import VideoEmbed from "./blocks/VideoEmbed.jsx";
import WriteupSection from "./blocks/WriteupSection.jsx";

const text = { en, ar };
const imageFiles = ["morse_code_sample.png", "morse_code_1.jpeg", "morse_code_3.jpeg"];
const images = imageFiles.map((file, index) => ({
  src: `/images/IM/docs/${file}`,
  alt: en.images[index],
}));

export default function MorseCode() {
  return (
    <>
      <WriteupSection title={pick(text, "presentationTitle")}>
        <VideoEmbed
          src="https://www.youtube.com/embed/O0EYutk1-MQ"
          title={en.videoTitle}
        />
        <Gallery images={images} />
      </WriteupSection>

      <WriteupSection title={pick(text, "backgroundTitle")}>
        <Paragraphs items={pick(text, "background")} />
      </WriteupSection>

      <WriteupSection title={pick(text, "codeTitle")}>
        <Paragraphs items={pick(text, "code")} />
      </WriteupSection>
    </>
  );
}
