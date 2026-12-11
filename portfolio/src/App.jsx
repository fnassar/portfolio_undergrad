import { MotionConfig } from "motion/react";
import SiteVisuals from "./animations/SiteVisuals.jsx";
import Bi from "./components/Bi.jsx";
import Nav from "./components/Nav.jsx";
import { ui } from "./i18n/ui.js";
import { heroPatch } from "./livecode/heroPatch.js";
import About from "./sections/about/About.jsx";
import Contact from "./sections/contact/Contact.jsx";
import ExperienceSection from "./sections/experience/ExperienceSection.jsx";
import Hero from "./sections/hero/Hero.jsx";
import ProjectsSection from "./sections/projects/ProjectsSection.jsx";
import styles from "./App.module.css";

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <a className="skip-link" href="#main">
        <Bi text={ui("nav.skip")} />
      </a>
      <SiteVisuals patch={heroPatch} />
      <Nav />
      <main id="main" className={styles.main}>
        <Hero />
        <ProjectsSection />
        <ExperienceSection />
        <About />
        <Contact />
      </main>
    </MotionConfig>
  );
}
