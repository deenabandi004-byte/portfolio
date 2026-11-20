import { motion, useScroll, useSpring } from "motion/react";

const MotionDiv = motion.div;

// Thin cardinal line along the bottom of the nav that fills as you read.
export default function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 24, mass: 0.3 });
  return <MotionDiv aria-hidden="true" style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: 2, background: "var(--cardinal)", transformOrigin: "0 50%", scaleX }} />;
}
