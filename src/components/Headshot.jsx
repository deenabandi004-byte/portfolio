import { useState } from "react";
import { motion, useScroll, useTransform, useReducedMotion } from "motion/react";
import headshotImg from "../assets/headshot.png";

const MotionDiv = motion.div;

// Soft edges so the photo sits in the page instead of on it.
const MASK = "radial-gradient(ellipse 62% 66% at 50% 42%, #000 46%, rgba(0,0,0,0.55) 72%, transparent 100%)";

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
      style={{ y, scale, width: "100%", maxWidth: size, aspectRatio: "1 / 1", overflow: "hidden", WebkitMaskImage: MASK, maskImage: MASK }}
    >
      <img
        src={headshotImg}
        alt="Nicholas Wittig"
        style={{ width: "100%", height: "100%", objectFit: "cover", display: "block", filter: hover ? "grayscale(0) contrast(1)" : "grayscale(1) contrast(1.08)", transition: "filter 0.6s ease" }}
      />
    </MotionDiv>
  );
}
