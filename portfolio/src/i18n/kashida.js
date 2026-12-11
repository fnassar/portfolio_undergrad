const TATWEEL = "ـ";
// Letters that never join to the letter after them, so no tatweel can follow them.
const nonJoining = new Set([..."اأإآدذرزوؤةىء"]);

// For each word, the last joint before its final letter: where a calligrapher would stretch it.
function kashidaSlots(chars) {
  const slots = [];
  let wordSlot = -1;
  chars.forEach((char, index) => {
    const next = chars[index + 1];
    if (char === " ") return;
    if (next && next !== " " && !nonJoining.has(char)) wordSlot = index;
    if ((!next || next === " ") && wordSlot >= 0) {
      slots.push(wordSlot);
      wordSlot = -1;
    }
  });
  return slots;
}

// Inserts `count` real tatweel characters, shared out between words in turn.
export function stretchArabic(text, count) {
  const chars = [...text];
  const slots = kashidaSlots(chars);
  if (!slots.length || count <= 0) return text;
  const extra = new Map();
  for (let index = 0; index < count; index++) {
    const slot = slots[index % slots.length];
    extra.set(slot, (extra.get(slot) ?? 0) + 1);
  }
  return chars
    .map((char, index) => char + TATWEEL.repeat(extra.get(index) ?? 0))
    .join("");
}
