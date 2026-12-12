import { AnimatePresence } from "motion/react";
import OverlayScreen from "./OverlayScreen.jsx";

// Shows a OverlayScreen while `open`, keeping it mounted through its closing wipe.
export default function ScreenTransition({ open, ...props }) {
  return <AnimatePresence>{open ? <OverlayScreen {...props} /> : null}</AnimatePresence>;
}
