import { useState } from "react";
import { motion, useScroll, useTransform, useReducedMotion } from "motion/react";
import headshotImg from "../assets/headshot.png";

const MotionDiv = motion.div;

// Soft edges so the photo sits in the page instead of on it.
const MASK = "radial-gradient(ellipse 58% 60% at 50% 40%, #000 22%, rgba(0,0,0,0.85) 42%, rgba(0,0,0,0.45) 62%, rgba(0,0,0,0.12) 82%, transparent 100%)";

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
        style={{ width: "100%", height: "100%", objectFit: "cover", display: "block", filter: hover ? "grayscale(0) contrast(1) brightness(1)" : "grayscale(1) contrast(1.05) brightness(0.92)", transition: "filter 0.6s ease" }}
      />
    </MotionDiv>
  );
}
