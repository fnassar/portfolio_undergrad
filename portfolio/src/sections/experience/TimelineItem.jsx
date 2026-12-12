import { useState } from "react";
import TimelineCompact from "./TimelineCompact.jsx";
import TimelineSide from "./TimelineSide.jsx";
import styles from "./TimelineItem.module.css";

// One job. Wide: mirrored, English on the left and Arabic on the right, each with its own
// "Show details" (both open the same entry). Narrow: one card with the languages paired per line.
// Pointing at the job (or focusing inside it) fills and turns its markers.
export default function TimelineItem({ item, mirrored }) {
  const [open, setOpen] = useState(false);
  const [hovered, setHovered] = useState(false);
  const toggle = () => setOpen(!open);
  const shared = { item, open, onToggle: toggle, hovered };

  return (
    <li
      className={styles.item}
      onPointerEnter={() => setHovered(true)}
      onPointerLeave={() => setHovered(false)}
    >
      {mirrored ? (
        <>
          <TimelineSide {...shared} lang="en" />
          <TimelineSide {...shared} lang="ar" />
        </>
      ) : (
        <TimelineCompact {...shared} />
      )}
    </li>
  );
}
