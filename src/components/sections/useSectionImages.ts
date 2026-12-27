import { useRef } from "react";
import { useInView } from "framer-motion";

export function useSectionImages() {
  const ref = useRef<HTMLElement>(null);
  const near = useInView(ref, { margin: "600px 0px", once: true });
  return { ref, near };
}
