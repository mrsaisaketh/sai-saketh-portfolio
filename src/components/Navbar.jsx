import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Send, Sun, Moon, FileText } from 'lucide-react';
import { getResolvedScheme, subscribeThemeChanges, toggleColorScheme } from '../utils/theme';
import { scrollToSection } from '../utils/lenis';

const navLinks = [
  { name: 'About', id: 'about' },
  { name: 'Capabilities', id: 'services' },
  { name: 'Stack', id: 'skills' },
  { name: 'Work', id: 'projects' },
  { name: 'Honors', id: 'achievements' },
  { name: 'Contact', id: 'contact' },
];

export default function Navbar({ onOpenResume }) {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState('');
  const [menuOpen, setMenuOpen] = useState(false);
  const [theme, setTheme] = useState(() => getResolvedScheme());

  useEffect(() => {
    return subscribeThemeChanges(setTheme);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 36);
      if (window.scrollY < 160) {
        setActive('');
        return;
      }
      const scrollPos = window.scrollY + 220;
      for (const link of navLinks) {
        const el = document.getElementById(link.id);
        if (el && scrollPos >= el.offsetTop && scrollPos < el.offsetTop + el.offsetHeight) {
          setActive(link.id);
          break;
        }
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleToggleTheme = () => {
    const next = toggleColorScheme();
    setTheme(next);
  };

  const isDark = theme === 'dark';

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'py-3 bg-white/90 dark:bg-[#07110C]/90 backdrop-blur-xl border-b border-[#1B4332]/12 dark:border-[#2D6A4F]/40'
          : 'py-5 bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
        <button
          type="button"
          onClick={() => scrollToSection()}
          className="flex items-center gap-3 group shrink-0 text-left"
        >
          <div className="w-9 h-9 rounded-lg bg-[#0B1913] border border-[#2D6A4F]/60 flex items-center justify-center font-display font-black text-xs tracking-tighter text-[#74C69D] group-hover:border-[#52B788] transition-colors">
            SS
          </div>
          <div className="flex flex-col leading-none">
            <span className="font-display font-extrabold text-base tracking-wide text-slate-900 dark:text-white">
              M. Sai Saketh
            </span>
            <span className="text-[10px] font-mono text-[#2D6A4F] dark:text-[#74C69D] tracking-widest uppercase mt-1">
              SWE &amp; AI Portfolio
            </span>
          </div>
        </button>

        <nav
          aria-label="Primary"
          className="hidden lg:flex items-center gap-1 border border-[#1B4332]/15 dark:border-[#2D6A4F]/40 bg-white/90 dark:bg-[#0B1913]/85 px-2 py-1 rounded-xl backdrop-blur-md"
        >
          {navLinks.map((link) => {
            const isActive = active === link.id;
            return (
              <button
                key={link.name}
                type="button"
                onClick={() => scrollToSection(link.id)}
                className={`relative px-3.5 py-1.5 text-xs font-mono uppercase tracking-wider transition-colors rounded-lg ${
                  isActive
                    ? 'text-white font-semibold'
                    : 'text-slate-600 dark:text-slate-300 hover:text-[#1B4332] dark:hover:text-[#74C69D]'
                }`}
              >
                {isActive && (
                  <motion.div
                    layoutId="activeNavTab"
                    className="absolute inset-0 bg-[#1B4332] dark:bg-[#2D6A4F] rounded-lg z-0"
                    transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                  />
                )}
                <span className="relative z-10">{link.name}</span>
              </button>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleToggleTheme}
            aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
            title={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
            className="p-2 rounded-lg bg-white dark:bg-[#0B1913] border border-[#1B4332]/20 dark:border-[#2D6A4F]/50 text-[#1B4332] dark:text-[#74C69D] hover:bg-[#F2F8F4] dark:hover:bg-[#12291F] transition-colors"
          >
            {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>

          <div className="hidden md:flex items-center gap-2">
            <button
              type="button"
              onClick={() => scrollToSection('contact')}
              className="px-4 py-2 rounded-lg bg-[#1B4332] hover:bg-[#2D6A4F] text-white font-semibold text-xs uppercase tracking-wider flex items-center gap-1.5 transition-colors"
            >
              <Send className="w-3.5 h-3.5" /> Contact
            </button>
            <button
              type="button"
              onClick={onOpenResume}
              className="px-4 py-2 rounded-lg bg-[#0B1913] border border-[#2D6A4F]/60 text-[#D8F3DC] font-semibold text-xs uppercase tracking-wider hover:bg-[#1B4332] hover:text-white flex items-center gap-1.5 transition-colors"
            >
              <FileText className="w-3.5 h-3.5 text-[#74C69D]" /> Resume
            </button>
          </div>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            className="lg:hidden p-2 rounded-lg bg-white dark:bg-[#0B1913] border border-[#1B4332]/20 dark:border-[#2D6A4F]/50 text-[#1B4332] dark:text-[#74C69D]"
            aria-label="Toggle navigation menu"
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-white/95 dark:bg-[#07110C]/95 backdrop-blur-2xl border-b border-[#1B4332]/15 dark:border-[#2D6A4F]/50 overflow-hidden shadow-lg"
          >
            <div className="px-6 py-5 space-y-1.5">
              {navLinks.map((link) => (
                <button
                  key={link.name}
                  type="button"
                  onClick={() => {
                    setMenuOpen(false);
                    scrollToSection(link.id);
                  }}
                  className="block w-full text-left text-xs font-mono uppercase tracking-wider text-slate-700 dark:text-slate-200 hover:text-[#1B4332] dark:hover:text-[#74C69D] py-2.5 border-b border-[#1B4332]/10 dark:border-[#1B4332]/40"
                >
                  {link.name}
                </button>
              ))}
              <div className="grid grid-cols-2 gap-2.5 pt-3">
                <button
                  type="button"
                  onClick={() => {
                    setMenuOpen(false);
                    scrollToSection('contact');
                  }}
                  className="text-center py-2.5 rounded-lg bg-[#1B4332] text-white font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-1.5"
                >
                  <Send className="w-3.5 h-3.5" /> Contact
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setMenuOpen(false);
                    onOpenResume?.();
                  }}
                  className="text-center py-2.5 rounded-lg bg-[#0B1913] border border-[#2D6A4F]/60 text-[#D8F3DC] font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-1.5"
                >
                  <FileText className="w-3.5 h-3.5 text-[#74C69D]" /> Resume
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
