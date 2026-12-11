import ar from "./ar/ui.json";
import en from "./en/ui.json";

const strings = { en, ar };

function read(node, keys) {
  return keys.reduce((value, key) => value?.[key], node);
}

// The { en, ar } pair at `path` inside a { en, ar } text object. `path` is "a.b" or ["a", "b"]
// (use the array form when a key contains a dot, like "p5.js").
export function pick(text, path, fallback) {
  const keys = Array.isArray(path) ? path : path.split(".");
  return { en: read(text.en, keys) ?? fallback, ar: read(text.ar, keys) ?? fallback };
}

// The { en, ar } pair at `path` in ui.json, e.g. ui("nav.projects").
export function ui(path, fallback) {
  return pick(strings, path, fallback);
}
