import { ui } from "../i18n/ui.js";

// The only things the prompt can do. Input is matched against `name()` and looked up here;
// it is never evaluated. (Free-form code is only run from the editor that `edit()` opens.)
const sections = ["about", "projects", "experience", "contact"];
const pattern = /^\s*([a-z]+)\s*\(\s*\)\s*;?\s*$/i;

export function runCommand(input) {
  const name = pattern.exec(input)?.[1].toLowerCase();

  if (name === "help") return { message: ui("live.help") };
  if (name === "edit") return { message: ui("live.edit"), action: "edit" };

  if (sections.includes(name)) {
    const smooth = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const section = document.getElementById(name);
    section.scrollIntoView({ behavior: smooth ? "smooth" : "auto" });
    // The prompt is covered once the page scrolls, so keyboard focus moves along to the section.
    section.focus({ preventScroll: true });
    const going = ui("live.going");
    const title = ui(`${name}.title`);
    return { message: { en: `${going.en} ${title.en}`, ar: `${going.ar} ${title.ar}` } };
  }

  return { message: ui("live.unknown"), error: true };
}
