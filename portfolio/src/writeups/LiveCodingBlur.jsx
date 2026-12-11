import { pick } from "../i18n/ui.js";
import ar from "../i18n/ar/liveCodingBlur.json";
import en from "../i18n/en/liveCodingBlur.json";
import Paragraphs from "./blocks/Paragraphs.jsx";
import VideoEmbed from "./blocks/VideoEmbed.jsx";
import WriteupSection from "./blocks/WriteupSection.jsx";

const text = { en, ar };

export default function LiveCodingBlur() {
  return (
    <>
      <Paragraphs items={pick(text, "intro")} />
      <VideoEmbed src="https://www.youtube.com/embed/JBx1zRjg2ns" title={en.videoTitle} />

      <WriteupSection title={pick(text, "hydraTitle")}>
        <Paragraphs items={pick(text, "hydra")} />
      </WriteupSection>

      <WriteupSection title={pick(text, "tidalTitle")}>
        <Paragraphs items={pick(text, "tidal")} />
      </WriteupSection>
    </>
  );
}
