import React, { useRef } from 'react';
import {
  ArrowUp,
  Github,
  Linkedin,
  Mail,
  Phone,
  MapPin,
  Code2,
  FileText,
  Download,
  ArrowUpRight,
} from 'lucide-react';
import { personalInfo } from '../data/portfolioData';

const quickLinks = [
  { name: 'About', href: '#about' },
  { name: 'Services', href: '#services' },
  { name: 'Skills', href: '#skills' },
  { name: 'Projects', href: '#projects' },
  { name: 'Achievements', href: '#achievements' },
  { name: 'Contact', href: '#contact' },
];

const featuredProjects = [
  { name: 'CertiGuard (AI & Blockchain)', href: '#projects' },
  { name: 'NSRIT Bus Tracker (IoT)', href: '#projects' },
  { name: 'Javers-AI (Voice Agent)', href: '#projects' },
  { name: 'V-Mirror (Computer Vision)', href: '#projects' },
];

export default function Footer({ onOwnerTrigger, onOpenResume }) {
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
    <footer className="relative z-10 bg-white dark:bg-[#07110C] border-t border-[#1B4332]/15 dark:border-[#2D6A4F]/40 pt-14 pb-10 overflow-hidden shadow-sm transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main 4-Column Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 pb-10 border-b border-[#1B4332]/15 dark:border-[#2D6A4F]/40">
          {/* Column 1: Brand & Socials */}
          <div className="lg:col-span-4 space-y-4">
            <a href="#" className="inline-flex items-center gap-2.5 group">
              <div className="w-10 h-10 rounded-xl bg-[#0B1913] border border-[#2D6A4F]/60 flex items-center justify-center text-[#74C69D] group-hover:border-[#52B788] transition-colors shadow-sm">
                <Code2 className="w-5 h-5" />
              </div>
              <div className="flex flex-col">
                <span className="font-display font-extrabold text-lg tracking-wider text-slate-900 dark:text-white">
                  SAI <span className="text-[#1B4332] dark:text-[#52B788]">SAKETH</span>
                </span>
                <span className="text-[10px] font-mono text-slate-500 dark:text-slate-400 tracking-widest uppercase">
                  Full-Stack, AI &amp; IoT
                </span>
              </div>
            </a>

            <p className="text-slate-600 dark:text-slate-300 text-xs max-w-sm leading-relaxed">
              Full-Stack Developer, Generative AI &amp; IoT Engineer building scalable web applications, computer vision pipelines, and blockchain security systems.
            </p>

            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#F2F8F4] dark:bg-[#0B1913] border border-[#1B4332]/20 dark:border-[#2D6A4F]/60 text-[11px] font-mono text-[#1B4332] dark:text-[#95D5B2]">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#40916C] opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#2D6A4F] dark:bg-[#52B788]" />
              </span>
              <span>Available for Software &amp; AI Roles</span>
            </div>

            <div className="flex items-center gap-2.5 pt-1">
              <a
                href={personalInfo.github}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-xl bg-[#0B1913] border border-[#2D6A4F]/50 text-[#D8F3DC] hover:text-white hover:border-[#52B788] transition-colors shadow-sm"
                aria-label="GitHub"
              >
                <Github className="w-4 h-4" />
              </a>
              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-xl bg-[#0B1913] border border-[#2D6A4F]/50 text-[#D8F3DC] hover:text-white hover:border-[#52B788] transition-colors shadow-sm"
                aria-label="LinkedIn"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <a
                href={`mailto:${personalInfo.email}`}
                className="p-2.5 rounded-xl bg-[#0B1913] border border-[#2D6A4F]/50 text-[#D8F3DC] hover:text-white hover:border-[#52B788] transition-colors shadow-sm"
                aria-label="Email"
              >
                <Mail className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Column 2: Navigation */}
          <div className="lg:col-span-2 space-y-3.5">
            <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-[#1B4332] dark:text-[#74C69D]">
              Navigation
            </h3>
            <nav aria-label="Footer navigation" className="flex flex-col gap-2.5 text-xs font-medium text-slate-600 dark:text-slate-300">
              {quickLinks.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  className="hover:text-[#1B4332] dark:hover:text-[#74C69D] transition-colors inline-flex items-center gap-2"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-[#2D6A4F] dark:bg-[#52B788]" />
                  <span>{item.name}</span>
                </a>
              ))}
            </nav>
          </div>

          {/* Column 3: Featured Work & Resume */}
          <div className="lg:col-span-3 space-y-3.5">
            <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-[#1B4332] dark:text-[#74C69D]">
              Featured &amp; Resume
            </h3>
            <ul className="flex flex-col gap-2.5 text-xs font-medium text-slate-600 dark:text-slate-300">
              {featuredProjects.map((item) => (
                <li key={item.name}>
                  <a
                    href={item.href}
                    className="hover:text-[#1B4332] dark:hover:text-[#74C69D] transition-colors inline-flex items-center gap-1.5"
                  >
                    <ArrowUpRight className="w-3.5 h-3.5 text-[#2D6A4F] dark:text-[#74C69D] shrink-0" />
                    <span>{item.name}</span>
                  </a>
                </li>
              ))}
            </ul>
            <div className="flex flex-wrap items-center gap-2 pt-1">
              <button
                type="button"
                onClick={onOpenResume}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-[#0B1913] border border-[#2D6A4F]/60 text-[#D8F3DC] hover:bg-[#1B4332] hover:text-white text-[11px] font-mono font-semibold transition-colors shadow-sm"
              >
                <FileText className="w-3.5 h-3.5 text-[#74C69D]" />
                <span>View Resume</span>
              </button>
              <a
                href={personalInfo.resumeUrl}
                download="Sai_Saketh_Resume.pdf"
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-[#F2F8F4] dark:bg-[#12291F] border border-[#1B4332]/20 dark:border-[#2D6A4F]/60 text-[#1B4332] dark:text-[#B7E4C7] hover:border-[#2D6A4F] text-[11px] font-mono font-semibold transition-colors"
              >
                <Download className="w-3.5 h-3.5" />
                <span>PDF</span>
              </a>
            </div>
          </div>

          {/* Column 4: Direct Contact */}
          <div className="lg:col-span-3 space-y-3.5">
            <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-[#1B4332] dark:text-[#74C69D]">
              Direct Contact
            </h3>
            <div className="space-y-3 text-xs text-slate-600 dark:text-slate-300">
              <a
                href={`mailto:${personalInfo.email}`}
                className="flex items-center gap-2.5 hover:text-[#1B4332] dark:hover:text-[#74C69D] transition-colors"
              >
                <span className="w-7 h-7 rounded-lg bg-[#F2F8F4] dark:bg-[#0B1913] border border-[#1B4332]/20 dark:border-[#2D6A4F]/60 flex items-center justify-center text-[#1B4332] dark:text-[#74C69D] shrink-0">
                  <Mail className="w-3.5 h-3.5" />
                </span>
                <span className="truncate font-medium">{personalInfo.email}</span>
              </a>
              <a
                href={`tel:${personalInfo.phone}`}
                className="flex items-center gap-2.5 hover:text-[#1B4332] dark:hover:text-[#74C69D] transition-colors"
              >
                <span className="w-7 h-7 rounded-lg bg-[#F2F8F4] dark:bg-[#0B1913] border border-[#1B4332]/20 dark:border-[#2D6A4F]/60 flex items-center justify-center text-[#1B4332] dark:text-[#74C69D] shrink-0">
                  <Phone className="w-3.5 h-3.5" />
                </span>
                <span className="font-medium">{personalInfo.phone}</span>
              </a>
              <div className="flex items-start gap-2.5">
                <span className="w-7 h-7 rounded-lg bg-[#F2F8F4] dark:bg-[#0B1913] border border-[#1B4332]/20 dark:border-[#2D6A4F]/60 flex items-center justify-center text-[#1B4332] dark:text-[#74C69D] shrink-0">
                  <MapPin className="w-3.5 h-3.5" />
                </span>
                <span className="leading-relaxed">{personalInfo.location}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Copyright & Back to Top Bar */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between text-xs font-mono text-slate-500 dark:text-slate-400 gap-3">
          <p onClick={handleCopyrightTap} className="select-none text-center sm:text-left">
            © {new Date().getFullYear()} {personalInfo.fullName}. All rights reserved.
          </p>

          <div className="flex items-center gap-4">
            <span className="hidden md:inline">Engineered with React, Vite &amp; Tailwind CSS</span>
            <button
              type="button"
              onClick={scrollToTop}
              className="px-3.5 py-2 rounded-xl bg-[#0B1913] border border-[#2D6A4F]/50 text-[#74C69D] hover:border-[#52B788] hover:text-white flex items-center gap-1.5 text-xs font-mono transition-colors shadow-sm"
              aria-label="Scroll to top"
            >
              <span>TOP</span>
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
