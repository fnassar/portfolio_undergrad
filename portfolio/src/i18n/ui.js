import ar from "./ar/ui.json";
import en from "./en/ui.json";

// The { en, ar } pair at a dotted path in ui.json, e.g. ui("nav.projects").
export function ui(path) {
  const read = (strings) => path.split(".").reduce((node, key) => node[key], strings);
  return { en: read(en), ar: read(ar) };
}
