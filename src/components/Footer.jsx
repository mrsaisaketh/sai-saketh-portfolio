import React from 'react';
import { Github, Linkedin, Mail, Phone, Code2 } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';

export default function Footer() {
  return (
    <footer className="relative z-10 bg-white dark:bg-[#07110C] border-t border-[#1B4332]/15 dark:border-[#2D6A4F]/40 py-12 overflow-hidden shadow-sm transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
          {/* Brand & Socials */}
          <div className="space-y-4">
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

            <p className="text-slate-600 dark:text-slate-300 text-xs max-w-md leading-relaxed">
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

          {/* Email & Mobile Number Only */}
          <div className="flex flex-col gap-3 text-xs text-slate-700 dark:text-slate-200 shrink-0">
            <a
              href={`mailto:${personalInfo.email}`}
              className="inline-flex items-center gap-2.5 hover:text-[#1B4332] dark:hover:text-[#74C69D] transition-colors"
            >
              <span className="w-8 h-8 rounded-lg bg-[#F2F8F4] dark:bg-[#0B1913] border border-[#1B4332]/20 dark:border-[#2D6A4F]/60 flex items-center justify-center text-[#1B4332] dark:text-[#74C69D] shrink-0">
                <Mail className="w-4 h-4" />
              </span>
              <span className="font-mono font-medium">{personalInfo.email}</span>
            </a>

            <a
              href={`tel:${personalInfo.phone}`}
              className="inline-flex items-center gap-2.5 hover:text-[#1B4332] dark:hover:text-[#74C69D] transition-colors"
            >
              <span className="w-8 h-8 rounded-lg bg-[#F2F8F4] dark:bg-[#0B1913] border border-[#1B4332]/20 dark:border-[#2D6A4F]/60 flex items-center justify-center text-[#1B4332] dark:text-[#74C69D] shrink-0">
                <Phone className="w-4 h-4" />
              </span>
              <span className="font-mono font-medium">{personalInfo.phone}</span>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
