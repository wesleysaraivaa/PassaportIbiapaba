import type { ReactNode } from "react";
import { Parallax, Reveal, SplitHeading } from "@/animations";

export function PageHero({
  eyebrow,
  index,
  title,
  subtitle,
  image,
  meta,
}: {
  eyebrow?: string;
  index?: string;
  title: ReactNode;
  subtitle?: string;
  image: string;
  meta?: { label: string; value: string }[];
}) {
  return (
    <section className="relative pt-16">
      <div className="container-editorial pt-12 lg:pt-20">
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-end">
          <div className="lg:col-span-7">
            {(eyebrow || index) && (
              <Reveal variante="fade">
                <div className="flex items-center gap-4 mb-8">
                  {index && <span className="font-mono text-xs text-forest-mat">{index}</span>}
                  {index && eyebrow && <span className="h-px w-10 bg-border" />}
                  {eyebrow && <span className="eyebrow">{eyebrow}</span>}
                </div>
              </Reveal>
            )}
            <SplitHeading
              as="h1"
              className="display-serif text-petrol text-6xl sm:text-7xl lg:text-[8.5rem]"
              stagger={0.13}
            >
              {title}
            </SplitHeading>
            {subtitle && (
              <Reveal variante="up" delay={0.35}>
                <p className="mt-10 text-muted-foreground text-lg max-w-xl leading-relaxed">
                  {subtitle}
                </p>
              </Reveal>
            )}
          </div>

          {meta && (
            <Reveal variante="up" delay={0.45} className="lg:col-span-4 lg:col-start-9 lg:pb-4">
              <dl className="grid grid-cols-2 gap-x-6 gap-y-5 border-t border-border pt-6">
                {meta.map((m) => (
                  <div key={m.label}>
                    <dt className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
                      {m.label}
                    </dt>
                    <dd className="mt-1.5 font-serif text-xl">{m.value}</dd>
                  </div>
                ))}
              </dl>
            </Reveal>
          )}
        </div>
      </div>

      <div className="container-editorial mt-16 lg:mt-24">
        <Parallax
          speed={14}
          scale={1.12}
          className="relative aspect-video lg:aspect-21/9 overflow-hidden"
        >
          <div className="absolute inset-0">
            <img src={image} alt="" className="h-full w-full object-cover" />
          </div>
          <div className="absolute inset-0 bg-linear-to-t from-ink/25 to-transparent" />
        </Parallax>
      </div>
    </section>
  );
}
