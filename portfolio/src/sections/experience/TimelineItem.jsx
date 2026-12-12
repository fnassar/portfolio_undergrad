import { useState } from "react";
import TimelineSide from "./TimelineSide.jsx";
import styles from "./TimelineItem.module.css";

// One job, mirrored: English on the left, Arabic on the right. Each language has its own
// "Show details" button; both open the same entry.
export default function TimelineItem({ item }) {
  const [open, setOpen] = useState(false);
  const toggle = () => setOpen(!open);

  return (
    <li className={styles.item}>
      <TimelineSide item={item} lang="en" open={open} onToggle={toggle} />
      <TimelineSide item={item} lang="ar" open={open} onToggle={toggle} />
    </li>
  );
}
