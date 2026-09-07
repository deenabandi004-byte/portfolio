import { useState } from "react";
import { AccentCtx } from "./accent.js";

export function AccentProvider({ children }) {
  const [accent, setAccent] = useState("#4F8EF7");
  return <AccentCtx.Provider value={{ accent, setAccent }}>{children}</AccentCtx.Provider>;
}
