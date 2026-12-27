import { useLayoutEffect, useRef, type HTMLAttributes, type ReactNode } from "react";
import { gsap } from "gsap";
import { DUR, EASE, useScrollPlugins } from "./presets";

type Variante = "up" | "fade" | "scale" | "mask";

type RevealProps = {
  children: ReactNode;
  delay?: number;
  variante?: Variante;
  duration?: number;
  /** Deslocamento vertical inicial (px) usado na variante "up". */
  y?: number;
  /** Quando definido (> 0), anima os filhos diretos em cascata. */
  stagger?: number;
  start?: string;
} & Omit<HTMLAttributes<HTMLDivElement>, "children">;

/**
 * Revela um bloco (ou seus filhos em cascata) quando entra na viewport,
 * usando o mesmo easing da hero.
 */
export function Reveal({
  children,
  className,
  variante = "up",
  delay = 0,
  duration,
  y = 30,
  stagger,
  start = "top 88%",
  ...rest
}: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const plugins = useScrollPlugins(ref);

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el || !plugins) return;
    const { ScrollTrigger } = plugins;

    const filhos = stagger ? Array.from(el.children) : null;
    const alvos = filhos && filhos.length > 0 ? filhos : el;
    const comum = { autoAlpha: 1, duration: duration ?? DUR.base, ease: EASE.out, delay };

    let tween: ReturnType<typeof gsap.fromTo>;
    if (variante === "scale") {
      tween = gsap.fromTo(
        alvos,
        { autoAlpha: 0, scale: 0.94 },
        { ...comum, scale: 1, stagger: filhos ? stagger : 0, paused: true },
      );
    } else if (variante === "mask") {
      tween = gsap.fromTo(
        alvos,
        { clipPath: "inset(0% 0% 100% 0%)" },
        {
          ...comum,
          ease: EASE.soft,
          clipPath: "inset(0% 0% 0% 0%)",
          stagger: filhos ? stagger : 0,
          paused: true,
        },
      );
    } else if (variante === "fade") {
      tween = gsap.fromTo(
        alvos,
        { autoAlpha: 0 },
        { ...comum, stagger: filhos ? stagger : 0, paused: true },
      );
    } else {
      tween = gsap.fromTo(
        alvos,
        { autoAlpha: 0, y },
        { ...comum, y: 0, stagger: filhos ? stagger : 0, paused: true },
      );
    }

    const st = ScrollTrigger.create({
      trigger: el,
      start,
      once: true,
      onEnter: () => tween.play(),
    });

    return () => {
      st.kill();
      tween.kill();
    };
  }, [plugins, variante, delay, duration, y, stagger, start]);

  return (
    <div ref={ref} className={className} {...rest}>
      {children}
    </div>
  );
}
