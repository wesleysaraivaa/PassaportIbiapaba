import { useEffect, useState, type RefObject } from "react";
import { useInView } from "framer-motion";

export const DEFAULT_EASE = "expo.out";
export const DEFAULT_DURATION = 1.1;

export function prefersReducedMotion() {
  return (
    typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

export function useScrollPlugins(ref: RefObject<HTMLElement | null>) {
  const near = useInView(ref, { margin: "320px 0px", once: true });
  const [plugins, setPlugins] = useState<typeof import("./plugins") | null>(null);

  useEffect(() => {
    if (!near || prefersReducedMotion()) return;
    let active = true;
    import("./plugins").then((module) => {
      if (!active) return;
      module.registerGsap();
      setPlugins(module);
    });
    return () => {
      active = false;
    };
  }, [near]);

  return plugins;
}
