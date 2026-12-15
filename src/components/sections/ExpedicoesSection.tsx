import { Reveal, SplitHeading } from "@/animations";

export function ExpedicoesSection() {
  return (
    <section
      aria-labelledby="expedicoes-titulo"
      className="relative isolate min-h-142.5 border-b border-petrol/10 bg-mineral text-petrol sm:min-h-160 lg:min-h-[min(78svh,880px)]"
    >
      <img
        src="/img/parqueNacional.jpeg"
        alt=""
        aria-hidden="true"
        className="absolute inset-0 h-full w-full object-cover object-[center_43%]"
        loading="lazy"
      />
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,#F5F6F2_0%,rgba(245,246,242,0.72)_18%,rgba(245,246,242,0)_36%),linear-gradient(90deg,rgba(245,246,242,0.96)_0%,rgba(245,246,242,0.84)_34%,rgba(245,246,242,0.34)_68%,rgba(245,246,242,0.08)_100%),linear-gradient(0deg,#F5F6F2_0%,rgba(245,246,242,0.12)_38%,rgba(245,246,242,0.22)_100%)]" />

      <div className="container-editorial relative z-10 flex min-h-142.5 items-end pb-14 pt-40 sm:min-h-160 sm:pb-16 lg:min-h-[min(78svh,880px)] lg:pb-24">
        <div className="max-w-3xl">
          <Reveal variante="fade" duration={0.9}>
            <div
              className="mb-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-[10px] uppercase tracking-[0.18em] text-forest-mat"
              style={{ fontFamily: "var(--mono)" }}
            >
              <span>01 / Expedições guiadas</span>
              <span className="hidden sm:block h-px w-10 bg-forest-mat/40" />
              <span className="text-petrol/65">03° 51′ S · Ubajara, Ceará</span>
            </div>
          </Reveal>
          <SplitHeading
            id="expedicoes-titulo"
            className="text-[clamp(3.5rem,8vw,7.5rem)] font-semibold leading-[0.88] tracking-[-0.065em] text-petrol"
            style={{ fontFamily: "var(--grotesca)" }}
            stagger={0.12}
          >
            O céu é só
            <br />
            <em className="font-normal text-forest-mat">o começo.</em>
          </SplitHeading>
          <Reveal variante="up" delay={0.2}>
            <p className="mt-7 max-w-xl text-sm leading-relaxed text-petrol/80 sm:text-base">
              Do alto do Parque Nacional às águas escondidas entre os paredões, cada passeio revela
              um jeito diferente de atravessar a Ibiapaba. Escolha seu próximo caminho.
            </p>
          </Reveal>
        </div>

        <p
          className="absolute bottom-6 right-6 hidden text-right text-[9px] uppercase tracking-[0.16em] text-petrol/65 md:block lg:bottom-10 lg:right-10"
          style={{ fontFamily: "var(--mono)" }}
        >
          Parque Nacional · Ubajara
          <br />
          Acima das nuvens
        </p>
      </div>
    </section>
  );
}
