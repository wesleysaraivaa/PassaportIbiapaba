import { useEffect } from "react";
import { BrowserRouter, Navigate, Route, Routes, useLocation, useParams } from "react-router-dom";
import { BondinhoTrail } from "@/components/effects/BondinhoTrail";
import { WhatsAppFloat } from "@/components/layout/WhatsAppFloat";
import { CidadePage } from "@/pages/CidadePage";
import { HomePage } from "@/pages/HomePage";
import { NotFoundPage } from "@/pages/NotFoundPage";
import { PasseiosPage } from "@/pages/PasseiosPage";
import { scrollToHash } from "@/utils/smooth-scroll";

function ScrollManager() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const attempt = () => scrollToHash(hash, "instant");
      if (attempt()) return;

      const raf = requestAnimationFrame(attempt);
      return () => cancelAnimationFrame(raf);
    }

    window.scrollTo({ top: 0 });
  }, [pathname, hash]);

  return null;
}

function RedirecionarPasseios() {
  const { cidade } = useParams();
  const { search, hash } = useLocation();
  const pathname = cidade ? `/passeios/${encodeURIComponent(cidade)}` : "/passeios";

  return <Navigate to={{ pathname, search, hash }} replace />;
}

export function App() {
  return (
    <BrowserRouter>
      <ScrollManager />
      <BondinhoTrail />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/passeios" element={<PasseiosPage />} />
        <Route path="/passeios/:cidade" element={<CidadePage />} />
        <Route path="/roteiros" element={<RedirecionarPasseios />} />
        <Route path="/roteiros/:cidade" element={<RedirecionarPasseios />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
      <WhatsAppFloat />
    </BrowserRouter>
  );
}

export default App;
