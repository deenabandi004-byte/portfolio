import { useRef, useState } from "react";
import { motion, useReducedMotion } from "motion/react";

const MotionDiv = motion.div;

// Card wrapper: a radial highlight that follows the cursor, plus a small tilt.
export default function Spotlight({ children, color = "#4F8EF7", style = {}, className }) {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const [pos, setPos] = useState({ x: 50, y: 50, on: false });

  const onMove = (e) => {
    const r = ref.current.getBoundingClientRect();
    setPos({ x: ((e.clientX - r.left) / r.width) * 100, y: ((e.clientY - r.top) / r.height) * 100, on: true });
  };
  const tilt = reduce || !pos.on ? { rotateX: 0, rotateY: 0 } : { rotateX: (50 - pos.y) / 25, rotateY: (pos.x - 50) / 25 };

  return (
    <MotionDiv
      ref={ref}
      className={className}
      onMouseMove={onMove}
      onMouseLeave={() => setPos((p) => ({ ...p, on: false }))}
      animate={tilt}
      transition={{ type: "spring", stiffness: 200, damping: 20 }}
      style={{ position: "relative", transformStyle: "preserve-3d", ...style }}
    >
      <div
        style={{
          position: "absolute", inset: 0, borderRadius: "inherit", pointerEvents: "none",
          opacity: pos.on && !reduce ? 1 : 0, transition: "opacity 0.3s",
          background: `radial-gradient(240px circle at ${pos.x}% ${pos.y}%, ${color}22, transparent 70%)`,
        }}
      />
      {children}
    </MotionDiv>
  );
}
