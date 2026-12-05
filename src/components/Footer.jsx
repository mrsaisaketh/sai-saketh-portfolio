import React from 'react';
import { Github, Linkedin, Mail, Code2, ArrowUpRight } from 'lucide-react';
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

export default function Footer() {
  return (
    <footer className="relative z-10 bg-white dark:bg-[#07110C] border-t border-[#1B4332]/15 dark:border-[#2D6A4F]/40 py-14 overflow-hidden shadow-sm transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10">
          {/* Column 1: Brand & Socials */}
          <div className="lg:col-span-5 space-y-4">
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
          <div className="lg:col-span-3 space-y-3.5">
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

          {/* Column 3: Featured Work */}
          <div className="lg:col-span-4 space-y-3.5">
            <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-[#1B4332] dark:text-[#74C69D]">
              Featured Work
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
          </div>
        </div>
      </div>
    </footer>
  );
}
