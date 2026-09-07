import { motion, useReducedMotion } from "motion/react";
import { EASE } from "../styles/tokens.js";

const MotionDiv = motion.div;

// Blur-to-sharp reveal on first view. Plain div under reduced motion.
export default function Reveal({ children, delay = 0, style, className }) {
  const reduce = useReducedMotion();
  if (reduce) return <div style={style} className={className}>{children}</div>;
  return (
    <MotionDiv
      className={className}
      initial={{ opacity: 0, y: 24, filter: "blur(8px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once: true, margin: "-8% 0px -8% 0px" }}
      transition={{ duration: 0.7, delay: delay / 1000, ease: EASE }}
      style={style}
    >
      {children}
    </MotionDiv>
  );
}
