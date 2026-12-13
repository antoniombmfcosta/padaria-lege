import React, { useEffect } from 'react';
import { HashRouter, Route, Routes, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import FabioMascot from './components/FabioMascot';
import Home from './pages/Home';
import HistoryPage from './pages/HistoryPage';
import MenuPage from './pages/MenuPage';
import CreatorsPage from './pages/CreatorsPage';
import LocationsPage from './pages/LocationsPage';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname]);
  return null;
}

export default function App() {
  return (
    <HashRouter>
      <ScrollToTop />
      <div className="app-shell">
        <Navbar />
        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/historia" element={<HistoryPage />} />
            <Route path="/cardapio" element={<MenuPage />} />
            <Route path="/criadores" element={<CreatorsPage />} />
            <Route path="/unidades" element={<LocationsPage />} />
            <Route path="*" element={<Home />} />
          </Routes>
        </main>
        <Footer />
        <FabioMascot />
      </div>
    </HashRouter>
  );
}
