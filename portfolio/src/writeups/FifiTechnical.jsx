import Pair from "../components/Pair.jsx";
import { pick } from "../i18n/ui.js";
import BulletList from "./blocks/BulletList.jsx";
import CodeBlock from "./blocks/CodeBlock.jsx";
import Collapsible from "./blocks/Collapsible.jsx";
import Paragraphs from "./blocks/Paragraphs.jsx";
import WriteupSection from "./blocks/WriteupSection.jsx";

const wheelsCode = `if (rc_values[RC_CH2] > 1600) {
  forward(map(rc_values[RC_CH2], 1600, 2100, 0, 255));
}
else if (rc_values[RC_CH2] < 1400) reverse(map(rc_values[RC_CH2], 1400, 900, 0, 255));
else if (rc_values[RC_CH1] > 1600) right(map(rc_values[RC_CH1], 1600, 2100, 0, 255));
else if (rc_values[RC_CH1] < 1400) left(map(rc_values[RC_CH1], 1400, 900, 0, 255));
else stop();`;

const statesCode = `char* theStates[] = {
  "0 robot nothing",
  "1 robot line1",
  ...
  "18 stop",
};`;

export default function FifiTechnical({ text }) {
  return (
    <WriteupSection title={pick(text, "techTitle")}>
      <Collapsible title={pick(text, "wheelsTitle")} open>
        <Paragraphs items={pick(text, "wheels")} />
        <CodeBlock code={wheelsCode} />
      </Collapsible>
      <Collapsible title={pick(text, "transmitterTitle")}>
        <Paragraphs items={pick(text, "transmitter")} />
        <CodeBlock code={statesCode} />
      </Collapsible>
      <Collapsible title={pick(text, "receiverTitle")}>
        <Paragraphs items={pick(text, "receiver")} />
        <Pair text={pick(text, "receiverParts")}>
          {(parts) => <BulletList items={parts} />}
        </Pair>
      </Collapsible>
    </WriteupSection>
  );
}
