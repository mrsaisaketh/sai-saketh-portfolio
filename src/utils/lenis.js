import Lenis from '@studio-freight/lenis';

let activeLenis = null;

export const initLenis = () => {
  const lenis = new Lenis({
    duration: 1.2,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    direction: 'vertical',
    gestureDirection: 'vertical',
    smooth: true,
    mouseMultiplier: 1,
    smoothTouch: false,
    touchMultiplier: 2,
    infinite: false,
  });

  activeLenis = lenis;
  let rafId = null;

  function raf(time) {
    lenis.raf(time);
    rafId = requestAnimationFrame(raf);
  }

  rafId = requestAnimationFrame(raf);

  return {
    destroy: () => {
      if (rafId !== null) {
        cancelAnimationFrame(rafId);
      }
      if (activeLenis === lenis) {
        activeLenis = null;
      }
      lenis.destroy();
    },
  };
};

export const scrollToSection = (sectionId) => {
  if (typeof window === 'undefined') return;

  if (!sectionId) {
    if (activeLenis) {
      activeLenis.scrollTo(0);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
    return;
  }

  const target = document.getElementById(sectionId);
  if (!target) return;

  if (activeLenis) {
    activeLenis.scrollTo(target);
  } else {
    target.scrollIntoView({ behavior: 'smooth' });
  }
};
