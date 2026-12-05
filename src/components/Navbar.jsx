import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Code2, Send, Sun, Moon, FileText } from 'lucide-react';
import { getResolvedScheme, subscribeThemeChanges, toggleColorScheme } from '../utils/theme';

const navLinks = [
  { name: 'About', href: '#about' },
  { name: 'Services', href: '#services' },
  { name: 'Skills', href: '#skills' },
  { name: 'Projects', href: '#projects' },
  { name: 'Achievements', href: '#achievements' },
  { name: 'Contact', href: '#contact' },
];

export default function Navbar({ onOpenResume }) {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState('about');
  const [menuOpen, setMenuOpen] = useState(false);
  const [theme, setTheme] = useState(() => getResolvedScheme());

  useEffect(() => {
    return subscribeThemeChanges(setTheme);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 36);
      const scrollPos = window.scrollY + 200;
      for (const link of navLinks) {
        const id = link.href.substring(1);
        const el = document.getElementById(id);
        if (el && scrollPos >= el.offsetTop && scrollPos < el.offsetTop + el.offsetHeight) {
          setActive(id);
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
          ? 'py-3 bg-white/85 dark:bg-[#07110C]/85 backdrop-blur-xl border-b border-[#1B4332]/15 dark:border-[#1B4332]/50 shadow-sm'
          : 'py-5 bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
        <a href="#" className="flex items-center gap-2.5 group shrink-0">
          <div className="w-10 h-10 rounded-xl bg-[#0B1913] border border-[#2D6A4F]/60 flex items-center justify-center group-hover:border-[#52B788] transition-colors shadow-sm">
            <Code2 className="w-5 h-5 text-[#74C69D]" />
          </div>
          <div className="flex flex-col">
            <span className="font-display font-extrabold text-lg tracking-wider text-slate-900 dark:text-white group-hover:text-[#1B4332] dark:group-hover:text-[#74C69D] transition-colors">
              SAI <span className="text-[#1B4332] dark:text-[#52B788]">SAKETH</span>
            </span>
            <span className="text-[10px] font-mono text-slate-500 dark:text-slate-400 tracking-widest uppercase">
              Full-Stack &amp; AI
            </span>
          </div>
        </a>

        <nav
          aria-label="Primary"
          className="hidden lg:flex items-center gap-1 bg-white/95 dark:bg-[#0B1913]/90 p-1.5 rounded-full border border-[#1B4332]/15 dark:border-[#2D6A4F]/50 backdrop-blur-md shadow-sm"
        >
          {navLinks.map((link) => {
            const isActive = active === link.href.substring(1);
            return (
              <a
                key={link.name}
                href={link.href}
                className={`relative px-4 py-2 text-sm font-medium transition-colors rounded-full ${
                  isActive
                    ? 'text-white font-semibold'
                    : 'text-slate-600 dark:text-slate-300 hover:text-[#1B4332] dark:hover:text-[#74C69D]'
                }`}
              >
                {isActive && (
                  <motion.div
                    layoutId="activeNavTab"
                    className="absolute inset-0 bg-gradient-to-r from-[#1B4332] to-[#2D6A4F] border border-[#2D6A4F] rounded-full z-0 shadow-sm"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
                <span className="relative z-10">{link.name}</span>
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={handleToggleTheme}
            aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
            title={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
            className="p-2.5 rounded-xl bg-white dark:bg-[#0B1913] border border-[#1B4332]/20 dark:border-[#2D6A4F]/60 text-[#1B4332] dark:text-[#74C69D] hover:border-[#1B4332] hover:bg-[#F2F8F4] dark:hover:bg-[#12291F] transition-colors shadow-sm"
          >
            {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>

          <div className="hidden md:flex items-center gap-2">
            <a
              href="#contact"
              className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#1B4332] to-[#2D6A4F] text-white font-bold text-xs uppercase tracking-wider hover:opacity-95 shadow-glow-primary flex items-center gap-2 transition-opacity"
            >
              <Send className="w-3.5 h-3.5" /> Hire / Contact
            </a>
            <button
              type="button"
              onClick={onOpenResume}
              className="px-4 py-2.5 rounded-xl bg-[#0B1913] border border-[#2D6A4F]/60 text-[#D8F3DC] font-bold text-xs uppercase tracking-wider hover:bg-[#1B4332] hover:border-[#52B788] hover:text-white shadow-sm flex items-center gap-1.5 transition-colors"
            >
              <FileText className="w-3.5 h-3.5 text-[#74C69D]" /> Resume
            </button>
          </div>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            className="lg:hidden p-2.5 rounded-xl bg-white dark:bg-[#0B1913] border border-[#1B4332]/20 dark:border-[#2D6A4F]/60 text-[#1B4332] dark:text-[#74C69D] shadow-sm"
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
            <div className="px-6 py-5 space-y-2">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="block text-sm font-medium text-slate-700 dark:text-slate-200 hover:text-[#1B4332] dark:hover:text-[#74C69D] py-2.5 border-b border-[#1B4332]/10 dark:border-[#1B4332]/40"
                >
                  {link.name}
                </a>
              ))}
              <div className="grid grid-cols-2 gap-2.5 pt-2">
                <a
                  href="#contact"
                  onClick={() => setMenuOpen(false)}
                  className="text-center py-3 rounded-xl bg-gradient-to-r from-[#1B4332] to-[#2D6A4F] text-white font-bold text-xs uppercase tracking-wider shadow-glow-primary flex items-center justify-center gap-1.5"
                >
                  <Send className="w-3.5 h-3.5" /> Contact
                </a>
                <button
                  type="button"
                  onClick={() => {
                    setMenuOpen(false);
                    onOpenResume?.();
                  }}
                  className="text-center py-3 rounded-xl bg-[#0B1913] border border-[#2D6A4F]/60 text-[#D8F3DC] font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-1.5"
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
