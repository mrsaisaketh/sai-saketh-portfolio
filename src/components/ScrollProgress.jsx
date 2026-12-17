import React from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';

export default function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 32,
    restDelta: 0.001,
  });

  return (
    <div className="fixed top-0 left-0 right-0 h-[2px] bg-transparent z-[70] pointer-events-none">
      <motion.div
        className="h-full origin-left bg-gradient-to-r from-[#1B4332] via-[#2D6A4F] to-[#52B788]"
        style={{ scaleX }}
      />
    </div>
  );
}
