import React, { useState, useEffect, useCallback, Suspense, lazy } from 'react';
import { AnimatePresence } from 'framer-motion';
import { initLenis } from './utils/lenis';
import { recordPortfolioVisit } from './services/visitorTracker';
import BackgroundCanvas from './components/BackgroundCanvas';
import CustomCursor from './components/CustomCursor';
import LoadingScreen from './components/LoadingScreen';
import ScrollProgress from './components/ScrollProgress';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Achievements from './components/Achievements';
import Contact from './components/Contact';
import Footer from './components/Footer';

const OwnerAnalyticsModal = lazy(() => import('./components/OwnerAnalyticsModal'));

function hasOwnerUrlTrigger() {
  if (typeof window === 'undefined') return false;
  const params = new URLSearchParams(window.location.search);
  return window.location.hash === '#owner' || params.get('owner') === '1';
}

export default function App() {
  const [loading, setLoading] = useState(true);
  const [ownerModalOpen, setOwnerModalOpen] = useState(() => hasOwnerUrlTrigger());
  const [mountOwnerModal, setMountOwnerModal] = useState(() => hasOwnerUrlTrigger());

  const openOwnerModal = useCallback(() => {
    setMountOwnerModal(true);
    setOwnerModalOpen(true);
  }, []);

  const closeOwnerModal = useCallback(() => {
    setOwnerModalOpen(false);
    if (window.location.hash === '#owner') {
      window.history.replaceState(null, '', window.location.pathname + window.location.search);
    }
  }, []);

  useEffect(() => {
    recordPortfolioVisit();
  }, []);

  useEffect(() => {
    const onHashChange = () => {
      if (hasOwnerUrlTrigger()) {
        openOwnerModal();
      }
    };

    const onKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.shiftKey && e.key.toLowerCase() === 'a') {
        e.preventDefault();
        setMountOwnerModal(true);
        setOwnerModalOpen((prev) => !prev);
      }
    };

    window.addEventListener('hashchange', onHashChange);
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('hashchange', onHashChange);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [openOwnerModal]);

  useEffect(() => {
    if (!loading) {
      const lenis = initLenis();
      return () => lenis.destroy();
    }
  }, [loading]);

  return (
    <div className="relative min-h-screen bg-[#F8FAFC] text-slate-900 selection:bg-[#6366F1]/20 selection:text-[#6366F1]">
      <AnimatePresence mode="wait">
        {loading && <LoadingScreen onComplete={() => setLoading(false)} />}
      </AnimatePresence>

      {!loading && (
        <>
          <ScrollProgress />
          <CustomCursor />
          <BackgroundCanvas />
          <Navbar />
          <main className="relative z-10">
            <Hero />
            <About />
            <Services />
            <Skills />
            <Projects />
            <Achievements />
            <Contact />
          </main>
          <Footer onOwnerTrigger={openOwnerModal} />
        </>
      )}

      {mountOwnerModal && (
        <Suspense fallback={null}>
          <OwnerAnalyticsModal isOpen={ownerModalOpen} onClose={closeOwnerModal} />
        </Suspense>
      )}
    </div>
  );
}
