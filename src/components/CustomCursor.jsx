import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

export default function CustomCursor() {
  const [pos, setPos] = useState({ x: -100, y: -100 });
  const [hovered, setHovered] = useState(false);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const finePointer = window.matchMedia?.('(pointer: fine)').matches;
    const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (!finePointer || reducedMotion) return undefined;

    const handleMove = (e) => {
      setPos({ x: e.clientX, y: e.clientY });
      setEnabled(true);
    };
    const handleOver = (e) => {
      const target = e.target;
      const isInteractive =
        target instanceof Element &&
        Boolean(target.closest('button, a, input, textarea, [role="button"]'));
      setHovered(isInteractive);
    };
    const handleLeave = () => setEnabled(false);

    window.addEventListener('mousemove', handleMove, { passive: true });
    window.addEventListener('mouseover', handleOver, { passive: true });
    document.addEventListener('mouseleave', handleLeave);

    return () => {
      window.removeEventListener('mousemove', handleMove);
      window.removeEventListener('mouseover', handleOver);
      document.removeEventListener('mouseleave', handleLeave);
    };
  }, []);

  if (!enabled) return null;

  return (
    <motion.div
      aria-hidden="true"
      className="fixed top-0 left-0 w-9 h-9 rounded-full border border-[#6366F1]/40 dark:border-indigo-400/50 bg-[#6366F1]/5 pointer-events-none z-50 hidden md:block"
      animate={{
        x: pos.x - 18,
        y: pos.y - 18,
        scale: hovered ? 1.45 : 1,
        borderColor: hovered ? 'rgba(139, 92, 246, 0.7)' : 'rgba(99, 102, 241, 0.35)',
      }}
      transition={{ type: 'spring', stiffness: 420, damping: 28, mass: 0.25 }}
    />
  );
}
