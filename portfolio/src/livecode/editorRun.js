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
  const context = lines.filter((line, index) => (index < start || index > end) && declaration.test(line));
  return [...context, ...lines.slice(start, end + 1)].join("\n");
}

// Hydra's own editor keys (https://hydra.ojack.xyz), the main ones. Cmd works for Ctrl on a Mac.
export const editorKeys = [
  { keys: ["Ctrl", "Shift", "Enter"], label: "editor.all", run: "all" },
  { keys: ["Ctrl", "Enter"], label: "editor.line", run: "line" },
  { keys: ["Alt", "Enter"], label: "editor.block", run: "block" },
  { keys: ["Ctrl", "Shift", "H"], label: "editor.hide" },
];

// Which of `editorKeys` a keydown is, if any.
export function matchKey(event) {
  const ctrl = event.ctrlKey || event.metaKey;
  if (event.key === "Enter" && ctrl && event.shiftKey) return "all";
  if (event.key === "Enter" && ctrl) return "line";
  if (event.key === "Enter" && event.altKey) return "block";
  if (ctrl && event.shiftKey && event.key.toLowerCase() === "h") return "hide";
  return null;
}

// Hydra's own references, linked from the editor's top corner.
export const hydraLinks = [
  { href: "https://hydra.ojack.xyz/api/", label: "editor.api" },
  { href: "https://hydra.ojack.xyz/docs/", label: "editor.docs" },
  { href: "https://hydra.ojack.xyz/", label: "editor.editorLink" },
];
