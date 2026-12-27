import { lazy, Suspense, useEffect } from "react";
import { BrowserRouter, Navigate, Route, Routes, useLocation, useParams } from "react-router-dom";
import { WhatsAppFloat } from "@/components/layout/WhatsAppFloat";
import { HomePage } from "@/pages/HomePage";
import { NotFoundPage } from "@/pages/NotFoundPage";
import { scrollToHash } from "@/utils/smooth-scroll";

const PasseiosPage = lazy(() =>
  import("@/pages/PasseiosPage").then(({ PasseiosPage }) => ({ default: PasseiosPage })),
);
const CidadePage = lazy(() =>
  import("@/pages/CidadePage").then(({ CidadePage }) => ({ default: CidadePage })),
);
const BondinhoTrail = lazy(() =>
  import("@/components/effects/BondinhoTrail").then(({ BondinhoTrail }) => ({
    default: BondinhoTrail,
  })),
);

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

function SiteRoutes() {
  const { pathname } = useLocation();

  return (
    <Suspense fallback={null}>
      <ScrollManager />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/passeios" element={<PasseiosPage />} />
        <Route path="/passeios/:cidade" element={<CidadePage />} />
        <Route path="/roteiros" element={<RedirecionarPasseios />} />
        <Route path="/roteiros/:cidade" element={<RedirecionarPasseios />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
      <WhatsAppFloat />
      {pathname !== "/" && (
        <Suspense fallback={null}>
          <BondinhoTrail />
        </Suspense>
      )}
    </Suspense>
  );
}

export function App() {
  return (
    <BrowserRouter>
      <SiteRoutes />
    </BrowserRouter>
  );
}

export default App;
