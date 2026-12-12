import { MotionConfig } from "motion/react";
import { lazy, Suspense, useState } from "react";
import useHistoryScreen from "./hooks/useHistoryScreen.js";
import ScreenTransition from "./animations/ScreenTransition.jsx";
import SiteVisuals from "./animations/SiteVisuals.jsx";
import Bi from "./components/Bi.jsx";
import Nav from "./components/Nav.jsx";
import { ui } from "./i18n/ui.js";
import editorStyles from "./livecode/Editor.module.css";
import { heroPatch } from "./livecode/heroPatch.js";
import { projectPatch } from "./livecode/projectPatch.js";
import { VisualFeed } from "./livecode/VisualFeed.js";
import About from "./sections/about/About.jsx";
import Contact from "./sections/contact/Contact.jsx";
import ExperienceSection from "./sections/experience/ExperienceSection.jsx";
import Hero from "./sections/hero/Hero.jsx";
import ProjectsSection from "./sections/projects/ProjectsSection.jsx";
import styles from "./App.module.css";

// The code editor (CodeMirror, and Prettier on demand) loads only when someone opens it.
const Editor = lazy(() => import("./livecode/Editor.jsx"));
const editorTitle = ui("editor.title");

export default function App() {
  // What Hydra runs, and the code the hero shows. The editor changes both; they stay after "Go back".
  const [live, setLive] = useState({ run: heroPatch, source: heroPatch });
  const [draft, setDraft] = useState(heroPatch);
  // The browser's Back button closes the editor, like its own Go back button.
  const [editing, openEditor, closeEditor] = useHistoryScreen("editor");
  const [error, setError] = useState(null);
  // A project image fed into the background while a project is hovered or focused.
  const [feed, setFeed] = useState(null);

  return (
    <MotionConfig reducedMotion="user">
      <a className="skip-link" href="#main">
        <Bi text={ui("nav.skip")} />
      </a>
      <SiteVisuals
        patch={feed ? projectPatch : live.run}
        image={feed}
        full={editing}
        onError={setError}
      />
      <Nav />
      <main
        id="main"
        inert={editing}
        className={editing ? `${styles.main} ${styles.away}` : styles.main}
      >
        <VisualFeed value={setFeed}>
          <Hero code={live.source} onEdit={openEditor} />
          <About />
          <ProjectsSection />
          <ExperienceSection />
          <Contact />
        </VisualFeed>
      </main>
      <ScreenTransition
        open={editing}
        label={`${editorTitle.en} · ${editorTitle.ar}`}
        className={editorStyles.screen}
        onClose={closeEditor}
      >
        <Suspense fallback={null}>
          <Editor
            draft={draft}
            onDraft={setDraft}
            onRun={(run, source) => setLive({ run, source })}
            error={error}
            onBack={closeEditor}
          />
        </Suspense>
      </ScreenTransition>
    </MotionConfig>
  );
}
