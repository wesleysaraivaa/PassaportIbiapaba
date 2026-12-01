import { useEffect } from "react";
import { BrowserRouter, Route, Routes, useLocation } from "react-router-dom";
import { BondinhoTrail } from "@/components/effects/BondinhoTrail";
import { WhatsAppFloat } from "@/components/layout/WhatsAppFloat";
import { CidadePage } from "@/pages/CidadePage";
import { HomePage } from "@/pages/HomePage";
import { NotFoundPage } from "@/pages/NotFoundPage";
import { RoteirosPage } from "@/pages/RoteirosPage";
import { smoothScrollToHash } from "@/utils/smooth-scroll";

function ScrollManager() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const attempt = () => smoothScrollToHash(hash);
      if (attempt()) return;

      const raf = requestAnimationFrame(attempt);
      return () => cancelAnimationFrame(raf);
    }

    window.scrollTo({ top: 0 });
  }, [pathname, hash]);

  return null;
}

export function App() {
  return (
    <BrowserRouter>
      <ScrollManager />
      <BondinhoTrail />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/roteiros" element={<RoteirosPage />} />
        <Route path="/roteiros/:cidade" element={<CidadePage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
      <WhatsAppFloat />
    </BrowserRouter>
  );
}

export default App;
