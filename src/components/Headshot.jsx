import { useState } from "react";
import { motion, useScroll, useTransform, useReducedMotion } from "motion/react";
import headshotImg from "../assets/headshot.png";

const MotionDiv = motion.div;

// Black and white by default, colour on hover, slight parallax on scroll.
export default function Headshot({ size = 520, parallax = true }) {
  const reduce = useReducedMotion();
  const [hover, setHover] = useState(false);
  const { scrollY } = useScroll();
  const move = parallax && !reduce;
  const y = useTransform(scrollY, [0, 800], [0, move ? -60 : 0]);
  const scale = useTransform(scrollY, [0, 800], [1, move ? 1.06 : 1]);

  return (
    <MotionDiv
      className="headshot"
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      style={{ y, scale, width: "100%", maxWidth: size, aspectRatio: "1 / 1", borderRadius: 24, overflow: "hidden", border: "1px solid rgba(255,255,255,0.1)", boxShadow: "0 24px 80px rgba(0,0,0,0.45)" }}
    >
      <img
        src={headshotImg}
        alt="Nicholas Wittig"
        style={{ width: "100%", height: "100%", objectFit: "cover", display: "block", filter: hover ? "grayscale(0) contrast(1)" : "grayscale(1) contrast(1.08)", transition: "filter 0.6s ease" }}
      />
    </MotionDiv>
  );
}
