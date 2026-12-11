import { Activity, startTransition, useState } from "react";
import Modal from "../../components/Modal.jsx";
import Section from "../../components/Section.jsx";
import { projects, projectsByCategory } from "../../data/projects.js";
import useHashModal from "../../hooks/useHashModal.js";
import { ui } from "../../i18n/ui.js";
import ProjectDetail from "./ProjectDetail.jsx";
import ProjectList from "./ProjectList.jsx";
import ProjectTabs from "./ProjectTabs.jsx";

const tabIds = ["code", "art"];
const title = ui("projects.title");

export default function ProjectsSection() {
  const [tab, setTab] = useState("code");
  const modal = useHashModal();
  const openProject = projects.find((project) => project.id === modal.id);

  return (
    <Section id="projects" title={title}>
      <ProjectTabs
        tabIds={tabIds}
        active={tab}
        onChange={(next) => startTransition(() => setTab(next))}
      />
      {tabIds.map((id) => (
        <Activity key={id} mode={id === tab ? "visible" : "hidden"}>
          <ProjectList id={id} projects={projectsByCategory[id]} />
        </Activity>
      ))}

      {openProject ? (
        <Modal label={openProject.title.en} onClose={modal.close}>
          <ProjectDetail project={openProject} />
        </Modal>
      ) : null}
    </Section>
  );
}
