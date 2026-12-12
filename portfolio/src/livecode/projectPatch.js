import { ui } from "../i18n/ui.js";

const feed = ui("live.feed");

// Runs while a project is hovered or focused: its image (loaded into s0 by HydraCanvas) warped
// gently and mapped into the palette. Trusted code, like heroPatch.
export const projectPatch = `// ${feed.en} · ${feed.ar}
src(s0)
  .modulate(noise(3, 0.1), 0.06)
  .modulateScale(osc(8, 0.05, 0), 0.12)
  .scrollX(0, 0.008)
  .luma(0.08)
  .palette()
  .out()`;
