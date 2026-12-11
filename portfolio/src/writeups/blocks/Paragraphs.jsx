import Pair from "../../components/Pair.jsx";

// One Pair per paragraph, so English and Arabic stay aligned paragraph by paragraph.
// `items` is { en, ar }, each a string or a list of strings.
export default function Paragraphs({ items }) {
  const english = [items.en].flat();
  const arabic = [items.ar].flat();

  return english.map((paragraph, index) => (
    <Pair key={paragraph} text={{ en: paragraph, ar: arabic[index] }}>
      {(text) => <p>{text}</p>}
    </Pair>
  ));
}
