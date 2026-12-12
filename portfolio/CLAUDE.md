# Portfolio: code standard

Vite + React 19 single-page portfolio. Animation library: **Motion** (`motion/react`). The whole app sits in `<MotionConfig reducedMotion="user">`.

## Commands

- `npm run dev`: dev server at http://localhost:5173
- `npm run build`: production build into `dist/`
- `npm run lint`: ESLint (must pass)
- `npm run format`: Prettier

## Rules

1. **Clean code.** Comments only where something is non-obvious. No commented-out code and no `console.log`.
2. **Small components.** One component per file, under ~120 lines. A file past that gets split into named subcomponents. Never define a component inside another component.
3. **No trivial wrapper functions.**
   - A one-line function is inlined at the call site (`onClick={() => setOpen(false)}`).
   - No nested helpers unless they need closure state.
   - Shared logic goes in `src/hooks/` or a top-level function.
4. **Simplest approach first.**
   - Plain props.
   - Data lives in `src/data/` and markup maps over it.
   - No `useMemo`/`useCallback` for cheap work.
   - Derive values during render, not in effects.
   - Ternaries for conditional JSX.
5. **Styling.**
   - CSS Modules (`Component.module.css`) next to the component.
   - Tokens live in `src/styles/tokens.css`, and it is the **only** place colors live. Modules use the tokens (`--bg`, `--fg`, `--fg-muted`, `--accent`, `--line`, and the derived ones), never raw hex/rgb/hsl.
   - Sizes: rem for type, spacing, radii and components; %, fr, ch, vw/dvh/svh, cqi for layout. Only 1px hairlines stay in px.
   - Use the fluid scales: `--step--2 … --step-6` for type, `--space-3xs … --space-3xl` for spacing. No one-off clamps.
   - Prefer intrinsic layouts (grid `auto-fill`/`minmax`, flex-wrap) and container queries. Media queries are written in `em`.
   - Inline `style` only for truly dynamic values.
6. **Animations and art live in `src/animations/` only.** Sections pass data in through props. They never contain animation logic.
7. **Performance.** Follow `.claude/skills/vercel-react-best-practices` (repo root):
   - Lazy-load write-ups.
   - Import directly from source files, never through barrel files.
   - Animate a wrapper `div`, not the `<svg>`.
   - Keep fast-changing values in Motion values or refs, not in state.
8. **Naming.** PascalCase for component files, camelCase for hooks and data files.

## Structure

```
src/
  main.jsx, App.jsx
  styles/       tokens.css, global.css
  data/         projects.js, experience.js, socials.js
  sections/     hero, about, projects, experience, contact
  components/   reusable UI with no art in it (Nav, Modal, Section, SectionHeading, Bi, Pair, ShapeMark, TagList, LinkButton)
  writeups/     project write-ups, built from writeups/blocks/*
  animations/   all motion and art (SiteVisuals, HydraCanvas, ScrollSettle, TextReveal, useTyping)
  livecode/     the live-coding layer: heroPatch, CodeLayer, Prompt, commands, Editor (+ editorRun)
  hooks/        shared hooks (useHashModal, useKashida)
  i18n/         en/ and ar/ JSON text, ui.js (ui/pick), kashida.js
```

## Languages: always both, never a switch

English and Arabic are shown together everywhere, as equals, like a bilingual edition. There is no language toggle and the page is never flipped to RTL.

- **UI text** lives in `src/i18n/en/ui.json` and `src/i18n/ar/ui.json`. Read it as an `{ en, ar }` pair with `ui("nav.projects")`.
- **Project and experience text** lives in the data files as `{ en, ar }` pairs.
- **Write-up text** lives in `src/i18n/{en,ar}/<writeup>.json`. Use `pick(text, "path")` (or `pick(text, ["a", 0])`) to get a pair. The write-up component only holds layout.
- **Rendering a pair:**
  - `<Bi text={pair} />`: one line, "English · العربية" (shown once if both are the same).
  - `<Pair text={pair}>{(value) => …}</Pair>`: side by side when the container is wide, English then Arabic when narrow. Use one Pair per paragraph (`Paragraphs` does this) so the two languages stay aligned.
  - `<SectionHeading>`: "English ——— العربية" with real tatweel (kashida) stretching the Arabic, via `useKashida`.
- **Rule:** never hard-code visible text in a component. Add it to both languages.
- **`lang="ar"` and `dir="rtl"` go only on Arabic elements.** `Bi` and `Pair` do this for you.
  - Use logical CSS (`margin-inline-start`, `text-align: start`) so each half lays out in its own direction.
  - Never put letter-spacing on Arabic: it breaks the joins. `global.css` forces it to 0 on `:lang(ar)`.
- **Fonts:** `--font-display` (Kufam) for names and headings. `--font-body`, `--font-mono` and `--font-code` are Ubuntu Sans Mono (the Linux terminal face) for text and code; Arabic falls through to `--font-arabic` (IBM Plex Sans Arabic).

## Geometry

- Square = code, triangle = art. `<ShapeMark shape="square|triangle" filled double />` draws them, as small accent marks only (tabs, the project index, the experience timeline). `double` adds a smaller copy inside.
- `categoryShape` in `data/projects.js` maps a project category to its shape. `typeMarkers` in `data/experience.js` maps an experience type to its marker (square or triangle, single or double). Shape marks turn once when pointed at, or when their row, folder or job is (`animations/Turn.jsx`); timeline markers also fill while their job is hovered or focused.

## Sections

- **Order:** hero, About, Projects, Experience, Contact (the nav and the prompt's commands follow it).
- **About:** fits one screen. The lead is a statement lit word by word on scroll (`animations/ScrollWords.jsx`), English and Arabic side by side; the other paragraphs are `//` comments in an `about.js` frame.
- **Projects:** desktop with a mouse (64em+, `useMediaQuery`) gets `ProjectRing`: English and Arabic titles on mirrored drums (`animations/TitleRing.jsx`) that make one full turn over the section's scroll, with `./code/` and `./art/` labels between the groups. Phones, tablets and touch get `ProjectIndex`: an `ls`-style list whose folders collapse and whose rows open on tap (or hover, or keyboard focus). Scrolling is always native, never captured. Pointing at or focusing a project feeds its image into the Hydra background (`useProjectFeed`, `livecode/projectPatch.js`).
- **Experience:** 52em and up: mirrored columns, each language with its own spine on its starting edge and its own "Show details" button (both open the same entry). Narrower: one card per job with English and Arabic paired line by line (`TimelineCompact`).
- **Nav:** highlights the section crossing the middle of the screen (`useActiveSection`, `aria-current="location"`).
- **Contact:** a full screen.
- No decorative background art besides the Hydra background below.

## Live coding

- **Background:** `SiteVisuals` (in `App`) is a fixed Hydra canvas behind the whole site. Its strength follows the scroll: faint at the top, full once the hero settles, then a dimmer reading level under the sections (kept for text contrast). Sections have no background of their own.
- **Hero:** a pinned stage over that background with the running patch typed out (`CodeLayer`), the names and a prompt. It scrolls away with the hero.
- **Patches are trusted strings we write** (`livecode/heroPatch.js`). The same string is shown and run. Comments are `// English · العربية`, with the text from `ui.json` (`live.*`). Every patch ends in `.palette()`, which maps brightness from `--bg` to `--accent`, so the visuals never leave the palette.
- **The prompt never evaluates input.** `livecode/commands.js` matches `name()` against a whitelist (`help`, `projects`, `experience`, `about`, `contact`, `edit`). New commands go there, with their messages in both languages.
- **The editor (`edit()`) is the one place free-form code runs**: the visitor's own code, in their own browser, on the same Hydra instance. It is held in `App` state only. Never load editor code from the URL, storage or anywhere shareable. The editor opens under the site nav (`OverlayScreen`), which stays usable; a nav link closes it. "Go back" (the button, Esc, or the browser's Back via `useHistoryScreen`) keeps whatever last ran as the background, and the hero shows that code.
- The editor is CodeMirror 6 (`livecode/CodeEditor.jsx`, setup and theme in `editorSetup.js`, colors only as token `var()`s) with Hydra-aware autocomplete, and Prettier for formatting (`formatCode.js`). Both are lazy: the editor chunk loads on `edit()` (or when the prompt is focused) and Prettier on the first format.
- Screen-wide keys are caught on the window in `Editor.jsx` (`matchKey` in `editorRun.js`), before CodeMirror sees them: Ctrl/⌘+Shift+Enter run all, +Enter run line, Alt+Enter run block, Ctrl/⌘+Shift+H hide the code, Ctrl/⌘+Alt+F (also Shift+Alt+F, Ctrl+Shift+F) format. Everything else (Ctrl/⌘+/ comment, find, multi-cursor, Tab indent) is CodeMirror's own keymap. Key labels follow the platform (`withKeys`, `editorKeys`).
- `hydra-synth` is imported lazily on idle and must stay out of the main chunk. It pauses with the tab; with reduced motion it draws one still frame. `vite.config.js` defines `global` for it.
- Names travel with `ScrollSettle`: mark elements `data-settle="n"` (their order when stacked in the center). It exposes `--settle` (0 → 1) to CSS.

## Editing content

- **Projects:** `src/data/projects.js` (titles and summaries are `{ en, ar }`).
- **Experience:** `src/data/experience.js` (`type` picks the timeline marker).
