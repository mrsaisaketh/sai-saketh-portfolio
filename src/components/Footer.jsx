import React, { useRef } from 'react';
import { ArrowUp, Github, Linkedin, Mail, Code2 } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';

const quickLinks = [
  { name: 'About', href: '#about' },
  { name: 'Services', href: '#services' },
  { name: 'Skills', href: '#skills' },
  { name: 'Projects', href: '#projects' },
  { name: 'Contact', href: '#contact' },
];

export default function Footer({ onOwnerTrigger }) {
  const tapStateRef = useRef({ count: 0, lastTap: 0 });
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  const handleCopyrightTap = () => {
    const now = Date.now();
    if (now - tapStateRef.current.lastTap > 2000) {
      tapStateRef.current.count = 1;
    } else {
      tapStateRef.current.count += 1;
    }
    tapStateRef.current.lastTap = now;

    if (tapStateRef.current.count >= 5) {
      tapStateRef.current.count = 0;
      onOwnerTrigger?.();
    }
  };

  return (
    <footer className="relative z-10 bg-white dark:bg-[#07110C] border-t border-[#1B4332]/15 dark:border-[#2D6A4F]/40 pt-12 pb-10 overflow-hidden shadow-sm transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8 pb-8 border-b border-[#1B4332]/15 dark:border-[#2D6A4F]/40">
          <div className="space-y-2.5">
            <a href="#" className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-[#0B1913] border border-[#2D6A4F]/60 flex items-center justify-center text-[#74C69D]">
                <Code2 className="w-4 h-4" />
              </div>
              <span className="font-display font-extrabold text-lg tracking-wider text-slate-900 dark:text-white">
                SAI <span className="text-[#1B4332] dark:text-[#52B788]">SAKETH</span>
              </span>
            </a>
            <p className="text-slate-500 dark:text-slate-400 text-xs max-w-sm leading-relaxed">
              Full-Stack Developer, AI Specialist, Cybersecurity &amp; Blockchain Enthusiast.
            </p>
          </div>

          <nav aria-label="Footer navigation" className="flex flex-wrap gap-x-6 gap-y-2 text-xs font-medium text-slate-600 dark:text-slate-400">
            {quickLinks.map((item) => (
              <a key={item.name} href={item.href} className="hover:text-[#1B4332] dark:hover:text-[#74C69D] transition-colors">
                {item.name}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2.5">
            <a href={personalInfo.github} target="_blank" rel="noopener noreferrer" className="p-2.5 rounded-xl bg-[#0B1913] border border-[#2D6A4F]/50 text-[#D8F3DC] hover:text-white hover:border-[#52B788] transition-colors" aria-label="GitHub">
              <Github className="w-4 h-4" />
            </a>
            <a href={personalInfo.linkedin} target="_blank" rel="noopener noreferrer" className="p-2.5 rounded-xl bg-[#0B1913] border border-[#2D6A4F]/50 text-[#D8F3DC] hover:text-white hover:border-[#52B788] transition-colors" aria-label="LinkedIn">
              <Linkedin className="w-4 h-4" />
            </a>
            <a href={`mailto:${personalInfo.email}`} className="p-2.5 rounded-xl bg-[#0B1913] border border-[#2D6A4F]/50 text-[#D8F3DC] hover:text-white hover:border-[#52B788] transition-colors" aria-label="Email">
              <Mail className="w-4 h-4" />
            </a>
            <button type="button" onClick={scrollToTop} className="px-3 py-2.5 rounded-xl bg-[#0B1913] border border-[#2D6A4F]/50 text-[#74C69D] hover:border-[#52B788] hover:text-white flex items-center gap-1.5 text-xs font-mono transition-colors" aria-label="Scroll to top">
              <span>TOP</span>
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between text-xs font-mono text-slate-500 dark:text-slate-400 gap-2">
          <p onClick={handleCopyrightTap} className="select-none">© {new Date().getFullYear()} Sai Saketh. All rights reserved.</p>
          <p>Engineered with React, Vite &amp; Tailwind CSS</p>
        </div>
      </div>
    </footer>
  );
}
