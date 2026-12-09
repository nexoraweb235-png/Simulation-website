import { useEffect } from 'react';
import { HashRouter, Route, Routes, useLocation } from 'react-router-dom';
import { Layout } from './components/Layout';
import { CatalogPage } from './pages/CatalogPage';
import { HomePage } from './pages/HomePage';
import { LocationPage } from './pages/LocationPage';
import { RfqPage } from './pages/RfqPage';

function ScrollHandler() {
  const { pathname, state } = useLocation();

  useEffect(() => {
    const routeState = state as { scrollTo?: string } | null;
    if (!routeState?.scrollTo) {
      window.scrollTo(0, 0);
    }
  }, [pathname, state]);

  return null;
}

export default function App() {
  return (
    <HashRouter>
      <ScrollHandler />
      <Layout>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/katalog" element={<CatalogPage />} />
          <Route path="/penawaran" element={<RfqPage />} />
          <Route path="/lokasi" element={<LocationPage />} />
          <Route path="*" element={<HomePage />} />
        </Routes>
      </Layout>
    </HashRouter>
  );
}
