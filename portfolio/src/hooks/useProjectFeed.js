import { useContext } from "react";
import { VisualFeed } from "../livecode/VisualFeed.js";

// Props for anything that stands for a project: pointing at it or focusing it feeds the project's
// image into the background; leaving it hands the background back.
export default function useProjectFeed() {
  const setFeed = useContext(VisualFeed);
  return (project) => ({
    onPointerEnter: () => setFeed(project.image),
    onPointerLeave: () => setFeed(null),
    onFocus: () => setFeed(project.image),
    onBlur: () => setFeed(null),
  });
}
