import { AnimatePresence } from "motion/react";
import ModalScreen from "./ModalScreen.jsx";

// Shows a ModalScreen while `open`, keeping it mounted through its closing wipe.
export default function ScreenTransition({ open, ...props }) {
  return <AnimatePresence>{open ? <ModalScreen {...props} /> : null}</AnimatePresence>;
}
