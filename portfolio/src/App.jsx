import { MotionConfig } from "motion/react";
import GridLines from "./animations/GridLines.jsx";
import Nav from "./components/Nav.jsx";
import About from "./sections/about/About.jsx";
import Contact from "./sections/contact/Contact.jsx";
import ExperienceSection from "./sections/experience/ExperienceSection.jsx";
import Hero from "./sections/hero/Hero.jsx";
import ProjectsSection from "./sections/projects/ProjectsSection.jsx";

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <GridLines />
      <Nav />
      <main>
        <Hero />
        <ProjectsSection />
        <ExperienceSection />
        <About />
        <Contact />
      </main>
    </MotionConfig>
  );
}
