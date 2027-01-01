import React, { useEffect, useState } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import { Navbar } from './components/Navbar';
import { BottomNav } from './components/BottomNav';
import { FloatingActions } from './components/FloatingActions';
import { Footer } from './components/Footer';
import { PWABanner } from './components/PWABanner';
import { usePWAInstall } from './hooks/usePWAInstall';
import { HomePage } from './pages/HomePage';
import { Showroom } from './components/Showroom';
import { AboutPage } from './pages/AboutPage';
import { ServicesPage } from './pages/ServicesPage';
import { ServiceDetailPage } from './pages/ServiceDetailPage';
import { House360 } from './components/House360';
import { ContactPage } from './pages/ContactPage';
import { NotFoundPage } from './pages/NotFoundPage';

function ScrollToTopOnRoute() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) {
      const target = document.getElementById(hash.replace('#', ''));
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
        return;
      }
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname, hash]);
  return null;
}

function AppShell() {
  const pwa = usePWAInstall();
  const [bannerDismissed, setBannerDismissed] = useState(false);

  const handleInstall = async () => {
    const result = await pwa.promptInstall();
    if (result === 'accepted') setBannerDismissed(true);
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#263746] overflow-x-hidden">
      <ScrollToTopOnRoute />
      <PWABanner
        isOnline={pwa.isOnline}
        canInstall={pwa.canInstall}
        showIOSGuide={pwa.showIOSGuide}
        onDismissIOSGuide={() => pwa.setShowIOSGuide(false)}
        onInstall={handleInstall}
        bannerDismissed={bannerDismissed}
        onDismissBanner={() => setBannerDismissed(true)}
      />
      <Navbar canInstall={pwa.canInstall} onInstallClick={handleInstall} />

      <main className="flex-1">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/services" element={<ServicesPage />} />
          <Route path="/services/:slug" element={<ServiceDetailPage />} />
          <Route path="/projects" element={<Showroom key="c" domain="catalog" />} />
          <Route path="/elevations" element={<Showroom key="e" domain="elevation" />} />
          <Route path="/floor-plans" element={<Showroom key="f" domain="floor" />} />
          <Route path="/preview-360" element={<div className="py-8 bg-[#EFFBF9] min-h-[80vh]"><House360 /></div>} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>

      <div className="pb-mobile-nav">
        <Footer />
      </div>

      <FloatingActions />
      <BottomNav />
    </div>
  );
}

export function App() {
  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <AppShell />
      </BrowserRouter>
    </MotionConfig>
  );
}

export default App;
