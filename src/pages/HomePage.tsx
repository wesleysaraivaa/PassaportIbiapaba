import { useEffect } from "react";
import { PageShell } from "@/components/layout/PageShell";
import { HeroSection } from "@/components/hero/HeroSection";
import { ExpedicoesSection } from "@/components/sections/ExpedicoesSection";
import { RoteirosProntosSection } from "@/components/sections/RoteirosProntosSection";
import { SerraSection } from "@/components/sections/SerraSection";
import { PasseiosSection } from "@/components/sections/PasseiosSection";
import { DiferenciaisSection } from "@/components/sections/DiferenciaisSection";
import { DepoimentosSection } from "@/components/sections/DepoimentosSection";
import { ParceirosSection } from "@/components/sections/ParceirosSection";
import { CtaFinalSection } from "@/components/sections/CtaFinalSection";

export function HomePage() {
  useEffect(() => {
    document.title = "Passaport Ibiapaba — Roteiros Guiados na Serra da Ibiapaba · Ubajara, CE";
    document
      .querySelector('meta[name="description"]')
      ?.setAttribute(
        "content",
        "Conheça a Serra da Ibiapaba com guias nativos de Ubajara. Passeios pelo Parque Nacional, Gruta de Ubajara, cachoeiras, mirantes e as quatro cidades serranas.",
      );
  }, []);

  return (
    <PageShell>
      <HeroSection />
      <ExpedicoesSection />
      <RoteirosProntosSection />
      <SerraSection />
      <PasseiosSection />
      <DiferenciaisSection />
      <DepoimentosSection />
      <ParceirosSection />
      <CtaFinalSection />
    </PageShell>
  );
}

export default HomePage;
