import { ui } from "../i18n/ui.js";

const name = ui("hero.name");
const note = (key) => {
  const { en, ar } = ui(`live.${key}`);
  return `// ${en} · ${ar}`;
};

// The hero's Hydra patch. This exact string is both typed on screen and run, so what you read is what draws.
// It is trusted code written here; visitor input never reaches it (see commands.js).
export const heroPatch = `// ${name.en} · ${name.ar}
${note("intro")}

const curiosity = 0.9
const debugging = 0.65 ${note("debugging")}

shape(4, 0.32, 0.01) ${note("square")}
  .repeat(3, 2)
  .rotate(0, 0.02)
  .add(shape(3, 0.25, 0.01).scrollY(0.5).rotate(0, -0.03), 0.7) ${note("triangle")}
  .modulate(noise(2, 0.05), curiosity * 0.12)
  .modulateScale(osc(4, 0.02), debugging * 0.25)
  .palette() ${note("palette")}
  .out()`;
