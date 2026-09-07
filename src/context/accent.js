import { createContext, useContext, useEffect } from "react";

export const AccentCtx = createContext({ accent: "#4F8EF7", setAccent: () => {} });

export function useAccent() {
  return useContext(AccentCtx);
}

// Reports `color` as the page accent when the element crosses the middle of the viewport.
export function useAccentOnView(ref, color) {
  const { setAccent } = useAccent();
  useEffect(() => {
    const el = ref.current;
    if (!el || !color) return;
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) setAccent(color); },
      { rootMargin: "-50% 0px -50% 0px", threshold: 0 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [ref, color, setAccent]);
}
