import ExternalLink from "../components/ExternalLink.jsx";
import Pair from "../components/Pair.jsx";
import { pick } from "../i18n/ui.js";
import Panel from "./blocks/Panel.jsx";
import Paragraphs from "./blocks/Paragraphs.jsx";
import Quote from "./blocks/Quote.jsx";
import WriteupSection from "./blocks/WriteupSection.jsx";

export default function SlenderManTeam({ text }) {
  const team = pick(text, "team");

  return (
    <WriteupSection title={pick(team, "title")}>
      <Pair text={team}>
        {(t) => (
          <Panel title="Fatema Nassar">
            <Quote text={t.fatemaQuote} />
            <p>{t.fatemaFocus}</p>
            <p>{t.fatemaChallenges}</p>
          </Panel>
        )}
      </Pair>
      <Pair text={team}>
        {(t) => (
          <Panel title="Andres Ugartechea">
            <Quote text={t.andresQuote} />
            <p>{t.andresFocus}</p>
            <p>
              {t.andresChallenges}{" "}
              <ExternalLink href="https://github.com/ml5js/ml5-library/issues/383">
                {t.iosLink}
              </ExternalLink>
              .
            </p>
          </Panel>
        )}
      </Pair>
      <Paragraphs items={pick(team, "next")} />
    </WriteupSection>
  );
}
