import { motion, useTransform } from "motion/react";

// One word of ScrollWords, lit while `progress` passes through its [start, end] slice.
export default function ScrollWord({ progress, start, end, children }) {
  const opacity = useTransform(progress, [start, end], [0.18, 1]);
  return <motion.span style={{ opacity }}>{children}</motion.span>;
}
