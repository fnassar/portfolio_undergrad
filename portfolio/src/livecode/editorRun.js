const declaration = /^\s*(const|let|var)\s/;

// The part of `text` to run for Hydra's keys: "all", the "line" at `cursor`, or the "block" around it
// (lines up to the nearest blank ones). A line or block keeps the one-line `const` declarations from the
// rest of the code, so `curiosity * 0.12` still works when its block runs alone.
export function codeToRun(text, cursor, mode) {
  if (mode === "all") return text;
  const lines = text.split("\n");
  const row = text.slice(0, cursor).split("\n").length - 1;
  let start = row;
  let end = row;
  if (mode === "block") {
    while (start > 0 && lines[start - 1].trim()) start -= 1;
    while (end < lines.length - 1 && lines[end + 1].trim()) end += 1;
  }
  const context = lines.filter(
    (line, index) => (index < start || index > end) && declaration.test(line),
  );
  return [...context, ...lines.slice(start, end + 1)].join("\n");
}

// Key names as this visitor's keyboard prints them: ⌘ and ⌥ on Apple devices, Ctrl and Alt elsewhere.
const mac = /mac|iphone|ipad/i.test(
  navigator.userAgentData?.platform ?? navigator.platform,
);
const mod = mac ? "⌘" : "Ctrl";
const alt = mac ? "⌥" : "Alt";
const shortcuts = {
  hide: `${mod} + Shift + H`,
  focus: mac ? `Shift + ${alt} + M` : "Ctrl + M",
};

// Fills the {hide} and {focus} placeholders in an { en, ar } message with this platform's keys.
export function withKeys(text) {
  const fill = (value) =>
    value.replace(/\{(\w+)\}/g, (match, name) => shortcuts[name] ?? match);
  return { en: fill(text.en), ar: fill(text.ar) };
}

// The keys listed in the editor's corner: Hydra's own (https://hydra.ojack.xyz), then the usual code
// editor ones. Ctrl is ⌘ on a Mac.
export const editorKeys = [
  { keys: [mod, "Shift", "Enter"], label: "editor.all" },
  { keys: [mod, "Enter"], label: "editor.line" },
  { keys: [alt, "Enter"], label: "editor.block" },
  { keys: [mod, "Shift", "H"], label: "editor.hide" },
  { keys: [mod, alt, "F"], label: "editor.format" },
  { keys: [mod, "/"], label: "editor.comment" },
  { keys: [mod, "F"], label: "editor.search" },
];

// Which screen-wide command a keydown is, if any. Letters go by `code`, since ⌥ changes the key's text
// on a Mac. Formatting also answers to Shift + Alt + F (VS Code) and Ctrl + Shift + F (Hydra).
export function matchKey(event) {
  const ctrl = event.ctrlKey || event.metaKey;
  const { altKey, shiftKey, key, code } = event;
  if (key === "Enter" && ctrl && shiftKey) return "all";
  if (key === "Enter" && ctrl) return "line";
  if (key === "Enter" && altKey) return "block";
  if (code === "KeyH" && ctrl && shiftKey) return "hide";
  if (
    code === "KeyF" &&
    ((ctrl && altKey) || (shiftKey && altKey) || (ctrl && shiftKey))
  ) {
    return "format";
  }
  return null;
}

// Hydra's own references, linked from the editor's top corner.
export const hydraLinks = [
  { href: "https://hydra.ojack.xyz/api/", label: "editor.api" },
  { href: "https://hydra.ojack.xyz/docs/", label: "editor.docs" },
  { href: "https://hydra.ojack.xyz/", label: "editor.editorLink" },
];
