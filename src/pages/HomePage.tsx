import { useEffect } from "react";
import { PageShell } from "@/components/layout/PageShell";
import { HeroSection } from "@/components/hero/HeroSection";
import { PasseiosSection } from "@/components/sections/PasseiosSection";
import { SerraSection } from "@/components/sections/SerraSection";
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
      {/* 1. Hero Interativo com Bondinho 3D descendo a serra no scroll */}
      <HeroSection />

      {/* 2. Passeios Reais da Empresa (Destino direto do botão 'Ver passeios') */}
      <PasseiosSection />

      {/* 3. O Destino: As 4 Cidades da Ibiapaba e seus atrativos */}
      <SerraSection />

      {/* 4. Diferenciais da Empresa (Guia Nativo, 11 anos, 30k viajantes) e Como Funciona */}
      <DiferenciaisSection />

      {/* 5. Depoimentos Reais de Viajantes */}
      <DepoimentosSection />

      {/* 6. Conexões Locais & Parceiros da Serra */}
      <ParceirosSection />

      {/* 7. Chamada Final para Ação e Contato */}
      <CtaFinalSection />
    </PageShell>
  );
}

export default HomePage;
