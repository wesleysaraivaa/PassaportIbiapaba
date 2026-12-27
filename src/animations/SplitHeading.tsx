import {
  useLayoutEffect,
  useRef,
  type CSSProperties,
  type ElementType,
  type HTMLAttributes,
  type ReactNode,
} from "react";
import { gsap } from "gsap";
import { DUR, EASE, useScrollPlugins } from "./presets";

type SplitHeadingProps = {
  children: ReactNode;
  as?: ElementType;
  className?: string;
  style?: CSSProperties;
  delay?: number;
  duration?: number;
  stagger?: number;
  start?: string;
} & Omit<HTMLAttributes<HTMLElement>, "children" | "className" | "style">;

/**
 * Título com revelação linha a linha (mesma assinatura de movimento da hero):
 * cada linha sobe por trás de uma máscara com easing expo.
 */
export function SplitHeading({
  children,
  as: Tag = "h2",
  className,
  style,
  delay = 0,
  duration = DUR.base,
  stagger = 0.11,
  start = "top 88%",
  ...rest
}: SplitHeadingProps) {
  const ref = useRef<HTMLElement>(null);
  const plugins = useScrollPlugins(ref);

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el || !plugins) return;
    const { ScrollTrigger, SplitText } = plugins;

    let split: InstanceType<typeof SplitText> | null = null;
    let anim: ReturnType<typeof gsap.from> | null = null;
    let st: ReturnType<typeof ScrollTrigger.create> | null = null;
    let revelado = false;

    try {
      split = SplitText.create(el, {
        type: "lines",
        mask: "lines",
        linesClass: "split-linha",
        autoSplit: true,
        onSplit: (self) => {
          st?.kill();
          anim?.kill();
          if (revelado) {
            gsap.set(self.lines, { yPercent: 0 });
            return;
          }
          anim = gsap.from(self.lines, {
            yPercent: 130,
            duration,
            ease: EASE.out,
            stagger,
            delay,
            paused: true,
          });
          st = ScrollTrigger.create({
            trigger: el,
            start,
            once: true,
            onEnter: () => {
              revelado = true;
              anim?.play();
            },
          });
        },
      });
    } catch {
      split = null;
      anim = null;
      st = null;
    }

    return () => {
      st?.kill();
      anim?.kill();
      split?.revert();
    };
  }, [plugins, delay, duration, stagger, start]);

  return (
    <Tag ref={ref} className={className} style={style} {...rest}>
      {children}
    </Tag>
  );
}
