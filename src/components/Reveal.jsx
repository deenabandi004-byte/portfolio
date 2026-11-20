import { motion, useReducedMotion } from "motion/react";
import { EASE } from "../styles/tokens.js";

const MotionDiv = motion.div;

// Rises in the first time it scrolls into view. Plain div under reduced motion.
export default function Reveal({ children, delay = 0, style, className }) {
  const reduce = useReducedMotion();
  if (reduce) return <div style={style} className={className}>{children}</div>;
  return (
    <MotionDiv
      className={className}
      style={style}
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
      transition={{ duration: 0.65, delay: delay / 1000, ease: EASE }}
    >
      {children}
    </MotionDiv>
  );
}
