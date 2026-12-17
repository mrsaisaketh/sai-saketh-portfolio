import React, { useState, useEffect, useCallback, Suspense, lazy } from 'react';
import { MotionConfig } from 'framer-motion';
import { PortfolioProvider } from './context/PortfolioContext';
import { initLenis, scrollToSection } from './utils/lenis';
import { recordPortfolioVisit } from './services/visitorTracker';
import BackgroundCanvas from './components/BackgroundCanvas';
import CustomCursor from './components/CustomCursor';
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
import ResumeModal from './components/ResumeModal';

const OwnerAnalyticsModal = lazy(() => import('./components/OwnerAnalyticsModal'));
const AdminPage = lazy(() => import('./components/AdminPage'));

function isAdminPath() {
  if (typeof window === 'undefined') return false;
  return window.location.pathname.replace(/\/+$/, '') === '/admin';
}

function hasOwnerUrlTrigger() {
  if (typeof window === 'undefined') return false;
  const params = new URLSearchParams(window.location.search);
  return window.location.hash === '#owner' || params.get('owner') === '1';
}

export default function App() {
  const [isAdminRoute, setIsAdminRoute] = useState(() => isAdminPath());
  const [ownerModalOpen, setOwnerModalOpen] = useState(() => hasOwnerUrlTrigger());
  const [mountOwnerModal, setMountOwnerModal] = useState(() => hasOwnerUrlTrigger());
  const [resumeModalOpen, setResumeModalOpen] = useState(false);

  const navigateHome = useCallback(() => {
    if (window.location.pathname !== '/') {
      window.history.pushState(null, '', '/');
    }
    setIsAdminRoute(false);
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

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
    const onPopState = () => {
      setIsAdminRoute(isAdminPath());
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  useEffect(() => {
    if (!isAdminRoute) {
      recordPortfolioVisit();
    }
  }, [isAdminRoute]);

  useEffect(() => {
    const onHashChange = () => {
      if (hasOwnerUrlTrigger()) {
        openOwnerModal();
        return;
      }
      const hash = window.location.hash;
      if (hash && hash !== '#owner') {
        const targetId = hash.slice(1);
        if (targetId) {
          scrollToSection(targetId);
        }
        window.history.replaceState(null, '', window.location.pathname + window.location.search);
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
    if (isAdminRoute) return undefined;
    const lenis = initLenis();

    const stripSectionHash = () => {
      const hash = window.location.hash;
      if (hash && hash !== '#owner') {
        const targetId = hash.slice(1);
        if (targetId) {
          scrollToSection(targetId);
        }
        window.history.replaceState(null, '', window.location.pathname + window.location.search);
      }
    };

    stripSectionHash();
    return () => lenis.destroy();
  }, [isAdminRoute]);

  return (
    <PortfolioProvider>
      <MotionConfig reducedMotion="user">
        {isAdminRoute ? (
          <Suspense fallback={null}>
            <AdminPage onNavigateHome={navigateHome} />
          </Suspense>
        ) : (
          <div className="relative min-h-screen bg-white dark:bg-[#07110C] text-slate-900 dark:text-slate-100 selection:bg-[#1B4332]/15 selection:text-[#1B4332] dark:selection:bg-[#52B788]/20 dark:selection:text-[#95D5B2] transition-colors duration-300">
            <ScrollProgress />
            <CustomCursor />
            <BackgroundCanvas />
            <Navbar onOpenResume={() => setResumeModalOpen(true)} />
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

            <ResumeModal isOpen={resumeModalOpen} onClose={() => setResumeModalOpen(false)} />

            {mountOwnerModal && (
              <Suspense fallback={null}>
                <OwnerAnalyticsModal isOpen={ownerModalOpen} onClose={closeOwnerModal} />
              </Suspense>
            )}
          </div>
        )}
      </MotionConfig>
    </PortfolioProvider>
  );
}
