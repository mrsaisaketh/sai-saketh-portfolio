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
  Send,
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

const featuredLinks = [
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
    <footer className="relative z-10 bg-white dark:bg-[#07110C] pt-6 pb-10 px-4 sm:px-6 lg:px-8 transition-colors duration-300">
      <div className="max-w-7xl mx-auto">
        <div className="relative rounded-3xl bg-[#0B1913] border border-[#2D6A4F]/60 text-[#E8F5EE] shadow-2xl overflow-hidden">
          {/* Ambient Mellow Green Glow */}
          <div
            aria-hidden="true"
            className="absolute -top-28 -right-24 w-72 h-72 rounded-full bg-gradient-to-br from-[#2D6A4F]/30 to-[#40916C]/15 blur-3xl pointer-events-none"
          />
          <div
            aria-hidden="true"
            className="absolute -bottom-28 -left-24 w-72 h-72 rounded-full bg-gradient-to-tr from-[#1B4332]/40 to-transparent blur-3xl pointer-events-none"
          />

          <div className="relative z-10 p-7 sm:p-10 lg:p-12 space-y-10">
            {/* Top CTA Banner */}
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 pb-8 border-b border-[#2D6A4F]/45">
              <div className="space-y-2 max-w-xl">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#12291F] border border-[#2D6A4F]/60 text-[11px] font-mono text-[#95D5B2]">
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#52B788] opacity-75" />
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-[#52B788]" />
                  </span>
                  <span>Open to Software Engineering, Full-Stack &amp; AI Roles</span>
                </div>
                <h2 className="text-2xl sm:text-3xl font-black font-display text-white tracking-tight">
                  Ready to build something impactful together?
                </h2>
              </div>

              <div className="flex flex-wrap items-center gap-3 shrink-0">
                <a
                  href="#contact"
                  className="px-5 py-3 rounded-xl bg-gradient-to-r from-[#2D6A4F] to-[#40916C] text-white font-bold text-xs uppercase tracking-wider hover:opacity-95 shadow-glow-primary inline-flex items-center gap-2 transition-opacity"
                >
                  <Send className="w-3.5 h-3.5" /> Start a Conversation
                </a>
                <button
                  type="button"
                  onClick={onOpenResume}
                  className="px-5 py-3 rounded-xl bg-[#12291F] border border-[#2D6A4F]/70 text-[#D8F3DC] font-bold text-xs uppercase tracking-wider hover:bg-[#1B4332] hover:border-[#52B788] hover:text-white inline-flex items-center gap-2 transition-colors"
                >
                  <FileText className="w-3.5 h-3.5 text-[#74C69D]" /> View Resume
                </button>
              </div>
            </div>

            {/* Main 4-Column Footer Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-10">
              {/* Brand Column */}
              <div className="lg:col-span-4 space-y-4">
                <a href="#" className="inline-flex items-center gap-2.5 group">
                  <div className="w-10 h-10 rounded-xl bg-[#12291F] border border-[#2D6A4F]/70 flex items-center justify-center text-[#74C69D] group-hover:border-[#52B788] transition-colors">
                    <Code2 className="w-5 h-5" />
                  </div>
                  <div className="flex flex-col">
                    <span className="font-display font-extrabold text-lg tracking-wider text-white">
                      SAI <span className="text-[#74C69D]">SAKETH</span>
                    </span>
                    <span className="text-[10px] font-mono text-[#95D5B2]/80 tracking-widest uppercase">
                      Full-Stack, AI &amp; IoT
                    </span>
                  </div>
                </a>

                <p className="text-xs text-[#B7E4C7]/80 leading-relaxed max-w-sm">
                  B.Tech CSE engineer at NSRIT building full-stack web apps, real-time computer vision &amp; Gen AI agents, blockchain security tools, and IoT systems.
                </p>

                <div className="flex items-center gap-2.5 pt-1">
                  <a
                    href={personalInfo.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2.5 rounded-xl bg-[#12291F] border border-[#2D6A4F]/60 text-[#D8F3DC] hover:text-white hover:border-[#52B788] hover:bg-[#1B4332] transition-colors"
                    aria-label="GitHub"
                  >
                    <Github className="w-4 h-4" />
                  </a>
                  <a
                    href={personalInfo.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2.5 rounded-xl bg-[#12291F] border border-[#2D6A4F]/60 text-[#D8F3DC] hover:text-white hover:border-[#52B788] hover:bg-[#1B4332] transition-colors"
                    aria-label="LinkedIn"
                  >
                    <Linkedin className="w-4 h-4" />
                  </a>
                  <a
                    href={`mailto:${personalInfo.email}`}
                    className="p-2.5 rounded-xl bg-[#12291F] border border-[#2D6A4F]/60 text-[#D8F3DC] hover:text-white hover:border-[#52B788] hover:bg-[#1B4332] transition-colors"
                    aria-label="Email"
                  >
                    <Mail className="w-4 h-4" />
                  </a>
                </div>
              </div>

              {/* Quick Navigation */}
              <div className="lg:col-span-2 space-y-3.5">
                <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-[#74C69D]">
                  Navigation
                </h3>
                <nav aria-label="Footer navigation" className="flex flex-col gap-2.5 text-xs text-[#D8F3DC]/85">
                  {quickLinks.map((item) => (
                    <a
                      key={item.name}
                      href={item.href}
                      className="hover:text-white hover:translate-x-0.5 transition-all inline-flex items-center gap-1.5"
                    >
                      <span className="w-1 h-1 rounded-full bg-[#52B788]" />
                      <span>{item.name}</span>
                    </a>
                  ))}
                </nav>
              </div>

              {/* Featured Work & Resume */}
              <div className="lg:col-span-3 space-y-3.5">
                <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-[#74C69D]">
                  Highlights &amp; Resume
                </h3>
                <ul className="flex flex-col gap-2.5 text-xs text-[#D8F3DC]/85">
                  {featuredLinks.map((item) => (
                    <li key={item.name}>
                      <a
                        href={item.href}
                        className="hover:text-white transition-colors inline-flex items-center gap-1.5"
                      >
                        <ArrowUpRight className="w-3.5 h-3.5 text-[#52B788] shrink-0" />
                        <span>{item.name}</span>
                      </a>
                    </li>
                  ))}
                  <li className="pt-1">
                    <a
                      href={personalInfo.resumeUrl}
                      download="Sai_Saketh_Resume.pdf"
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#12291F] border border-[#2D6A4F]/60 text-[#95D5B2] hover:text-white hover:border-[#52B788] font-mono text-[11px] transition-colors"
                    >
                      <Download className="w-3.5 h-3.5" />
                      <span>Download Resume PDF</span>
                    </a>
                  </li>
                </ul>
              </div>

              {/* Contact Info */}
              <div className="lg:col-span-3 space-y-3.5">
                <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-[#74C69D]">
                  Direct Contact
                </h3>
                <div className="space-y-2.5 text-xs text-[#D8F3DC]/85">
                  <a
                    href={`mailto:${personalInfo.email}`}
                    className="flex items-center gap-2.5 hover:text-white transition-colors"
                  >
                    <Mail className="w-4 h-4 text-[#74C69D] shrink-0" />
                    <span className="truncate">{personalInfo.email}</span>
                  </a>
                  <a
                    href={`tel:${personalInfo.phone}`}
                    className="flex items-center gap-2.5 hover:text-white transition-colors"
                  >
                    <Phone className="w-4 h-4 text-[#74C69D] shrink-0" />
                    <span>{personalInfo.phone}</span>
                  </a>
                  <div className="flex items-start gap-2.5">
                    <MapPin className="w-4 h-4 text-[#74C69D] shrink-0 mt-0.5" />
                    <span>{personalInfo.location}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom Legal & Back-to-Top Bar */}
            <div className="pt-6 border-t border-[#2D6A4F]/45 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-[#95D5B2]/80">
              <p onClick={handleCopyrightTap} className="select-none text-center sm:text-left">
                © {new Date().getFullYear()} {personalInfo.fullName}. All rights reserved.
              </p>

              <div className="flex items-center gap-4">
                <span className="hidden md:inline text-[#B7E4C7]/70">
                  Engineered with React, Vite &amp; Tailwind CSS
                </span>
                <button
                  type="button"
                  onClick={scrollToTop}
                  className="px-3.5 py-2 rounded-xl bg-[#12291F] border border-[#2D6A4F]/60 text-[#95D5B2] hover:border-[#52B788] hover:text-white hover:bg-[#1B4332] flex items-center gap-1.5 text-xs font-mono transition-colors"
                  aria-label="Scroll to top"
                >
                  <span>BACK TO TOP</span>
                  <ArrowUp className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
