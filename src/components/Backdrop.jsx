import { motion, useScroll, useTransform, useReducedMotion } from "motion/react";

const MotionDiv = motion.div;

// Fixed field behind the page: three colour washes that drift and trade
// places with scroll.
export default function Backdrop() {
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const y1 = useTransform(scrollYProgress, [0, 1], ["-10%", "45%"]);
  const x1 = useTransform(scrollYProgress, [0, 1], ["-6%", "14%"]);
  const y2 = useTransform(scrollYProgress, [0, 1], ["30%", "-25%"]);
  const x2 = useTransform(scrollYProgress, [0, 1], ["8%", "-14%"]);
  const y3 = useTransform(scrollYProgress, [0, 1], ["60%", "5%"]);
  const still = { y: 0, x: 0 };

  const blob = (extra) => ({ position: "absolute", borderRadius: "50%", filter: "blur(70px)", willChange: "transform", ...extra });

  return (
    <div aria-hidden="true" style={{ position: "fixed", inset: 0, zIndex: 0, pointerEvents: "none", overflow: "hidden", background: "#FAFAFB" }}>
      <MotionDiv style={{ ...blob({ width: "60vw", height: "60vw", left: "-16vw", top: "-8vw", background: "radial-gradient(circle, rgba(15,28,46,0.30) 0%, rgba(15,28,46,0) 66%)" }), ...(reduce ? still : { y: y1, x: x1 }) }} />
      <MotionDiv style={{ ...blob({ width: "54vw", height: "54vw", right: "-16vw", top: "14vh", background: "radial-gradient(circle, rgba(166,25,46,0.30) 0%, rgba(166,25,46,0) 66%)" }), ...(reduce ? still : { y: y2, x: x2 }) }} />
      <MotionDiv style={{ ...blob({ width: "48vw", height: "48vw", left: "22vw", bottom: "-22vw", background: "radial-gradient(circle, rgba(72,104,160,0.30) 0%, rgba(72,104,160,0) 66%)" }), ...(reduce ? still : { y: y3 }) }} />
    </div>
  );
}
