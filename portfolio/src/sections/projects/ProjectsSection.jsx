import Modal from "../../components/Modal.jsx";
import Section from "../../components/Section.jsx";
import { projects } from "../../data/projects.js";
import useHashModal from "../../hooks/useHashModal.js";
import useMediaQuery from "../../hooks/useMediaQuery.js";
import { ui } from "../../i18n/ui.js";
import ProjectDetail from "./ProjectDetail.jsx";
import ProjectIndex from "./ProjectIndex.jsx";
import ProjectRing from "./ProjectRing.jsx";

const title = ui("projects.title");

// Large screens with a mouse get the turning ring; phones, tablets and touch get the list.
export default function ProjectsSection() {
  const wide = useMediaQuery("(min-width: 64em) and (hover: hover) and (pointer: fine)");
  const modal = useHashModal();
  const openProject = projects.find((project) => project.id === modal.id);

  return (
    <Section id="projects" title={title}>
      {wide ? <ProjectRing /> : <ProjectIndex />}
      {openProject ? (
        <Modal label={openProject.title.en} onClose={modal.close}>
          <ProjectDetail project={openProject} />
        </Modal>
      ) : null}
    </Section>
  );
}
