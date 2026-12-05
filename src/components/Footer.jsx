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
    <footer className="relative z-10 bg-white dark:bg-slate-950 border-t border-slate-200 dark:border-slate-800/80 pt-12 pb-10 overflow-hidden shadow-sm transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8 pb-8 border-b border-slate-200 dark:border-slate-800">
          <div className="space-y-2.5">
            <a href="#" className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex items-center justify-center text-[#6366F1] dark:text-indigo-400">
                <Code2 className="w-4 h-4" />
              </div>
              <span className="font-display font-extrabold text-lg tracking-wider text-slate-900 dark:text-white">
                SAI <span className="text-[#6366F1] dark:text-indigo-400">SAKETH</span>
              </span>
            </a>
            <p className="text-slate-500 dark:text-slate-400 text-xs max-w-sm leading-relaxed">
              Full-Stack Developer, AI Specialist, Cybersecurity &amp; Blockchain Enthusiast.
            </p>
          </div>

          <nav aria-label="Footer navigation" className="flex flex-wrap gap-x-6 gap-y-2 text-xs font-medium text-slate-600 dark:text-slate-400">
            {quickLinks.map((item) => (
              <a key={item.name} href={item.href} className="hover:text-[#6366F1] dark:hover:text-indigo-400 transition-colors">
                {item.name}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2.5">
            <a href={personalInfo.github} target="_blank" rel="noopener noreferrer" className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 hover:text-[#6366F1] hover:border-[#6366F1]/40 transition-colors" aria-label="GitHub">
              <Github className="w-4 h-4" />
            </a>
            <a href={personalInfo.linkedin} target="_blank" rel="noopener noreferrer" className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 hover:text-[#8B5CF6] hover:border-[#8B5CF6]/40 transition-colors" aria-label="LinkedIn">
              <Linkedin className="w-4 h-4" />
            </a>
            <a href={`mailto:${personalInfo.email}`} className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 hover:text-[#6366F1] hover:border-[#6366F1]/40 transition-colors" aria-label="Email">
              <Mail className="w-4 h-4" />
            </a>
            <button type="button" onClick={scrollToTop} className="px-3 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-[#6366F1] dark:text-indigo-400 hover:border-[#6366F1]/40 flex items-center gap-1.5 text-xs font-mono transition-colors" aria-label="Scroll to top">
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
