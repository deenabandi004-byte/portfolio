import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import TechPill from "./TechPill.jsx";
import Arrow from "./Arrow.jsx";
import { FONTS, BODY_TEXT, MONO_LABEL, EASE } from "../styles/tokens.js";

const MotionDiv = motion.div;

function Block({ label, children }) {
  return (
    <div>
      <h3 style={{ ...MONO_LABEL, margin: "0 0 10px" }}>{label}</h3>
      {children}
    </div>
  );
}

// Collapsed by default: problem, how it works, decisions, stack.
export default function Details({ details }) {
  const [open, setOpen] = useState(false);
  const reduce = useReducedMotion();
  if (!details) return null;
  return (
    <div>
      <button
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        style={{ all: "unset", cursor: "pointer", display: "inline-flex", alignItems: "center", gap: 10, padding: "12px 18px", borderRadius: 10, border: "1px solid var(--line-strong)", background: open ? "var(--surface)" : "transparent", fontFamily: FONTS.sans, fontSize: 14, fontWeight: 600, color: "var(--ink)", transition: "background 0.2s ease" }}
      >
        {open ? "Less" : "More about how it works"} <Arrow dir={open ? "up" : "down"} size={15} />
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <MotionDiv
            key="details"
            initial={reduce ? false : { height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={reduce ? undefined : { height: 0, opacity: 0 }}
            transition={{ duration: 0.45, ease: EASE }}
            style={{ overflow: "hidden" }}
          >
            <div className="details-grid" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "32px 48px", paddingTop: 32 }}>
              <Block label="Problem"><p style={BODY_TEXT}>{details.problem}</p></Block>
              <Block label="How it works"><p style={BODY_TEXT}>{details.how}</p></Block>
              {details.decisions?.length > 0 && (
                <div style={{ gridColumn: "1 / -1" }}>
                  <Block label="Key decisions">
                    <div style={{ display: "flex", flexDirection: "column" }}>
                      {details.decisions.map((d, i) => (
                        <div key={i} style={{ display: "flex", alignItems: "flex-start", gap: 16, padding: "12px 0", borderBottom: i < details.decisions.length - 1 ? "1px solid var(--line)" : "none" }}>
                          <span style={{ fontFamily: FONTS.sans, fontSize: 14, fontWeight: 600, color: "var(--faint)", minWidth: 22, paddingTop: 2, fontVariantNumeric: "tabular-nums" }}>{i + 1}</span>
                          <p style={{ ...BODY_TEXT, fontSize: 14, color: "var(--muted)", lineHeight: 1.65 }}>{d}</p>
                        </div>
                      ))}
                    </div>
                  </Block>
                </div>
              )}
              {details.stack?.length > 0 && (
                <div style={{ gridColumn: "1 / -1" }}>
                  <Block label="Stack"><div>{details.stack.map((t) => <TechPill key={t} name={t} />)}</div></Block>
                </div>
              )}
            </div>
          </MotionDiv>
        )}
      </AnimatePresence>
    </div>
  );
}
