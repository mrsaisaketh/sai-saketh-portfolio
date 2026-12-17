import React from 'react';
import { Github, Linkedin, Mail, Code2 } from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';
import { scrollToSection } from '../utils/lenis';

export default function Footer() {
  const { profile } = usePortfolio();
  const nameParts = String(profile.name || 'SAI SAKETH').trim().split(/\s+/);
  const firstName = nameParts.length > 1 ? nameParts.slice(0, -1).join(' ') : nameParts[0];
  const lastName = nameParts.length > 1 ? nameParts[nameParts.length - 1] : '';
  return (
    <footer className="relative z-10 bg-white dark:bg-[#07110C] border-t border-[#1B4332]/15 dark:border-[#2D6A4F]/40 py-10 overflow-hidden shadow-sm transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          {/* Brand */}
          <div className="space-y-2.5">
            <button
              type="button"
              onClick={() => scrollToSection()}
              className="inline-flex items-center gap-2.5 group text-left"
            >
              <div className="w-10 h-10 rounded-xl bg-[#0B1913] border border-[#2D6A4F]/60 flex items-center justify-center text-[#74C69D] group-hover:border-[#52B788] transition-colors shadow-sm">
                <Code2 className="w-5 h-5" />
              </div>
              <div className="flex flex-col">
                <span className="font-display font-extrabold text-lg tracking-wider text-slate-900 dark:text-white uppercase">
                  {firstName}{' '}
                  {lastName && <span className="text-[#1B4332] dark:text-[#52B788]">{lastName}</span>}
                </span>
                <span className="text-[10px] font-mono text-slate-500 dark:text-slate-400 tracking-widest uppercase">
                  {profile.title}
                </span>
              </div>
            </button>

            <p className="text-slate-600 dark:text-slate-300 text-xs max-w-md leading-relaxed">
              {profile.bio}
            </p>
          </div>

          {/* Social Links */}
          <div className="flex items-center gap-2.5 shrink-0">
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 rounded-xl bg-[#0B1913] border border-[#2D6A4F]/50 text-[#D8F3DC] hover:text-white hover:border-[#52B788] transition-colors shadow-sm"
              aria-label="GitHub"
            >
              <Github className="w-4 h-4" />
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 rounded-xl bg-[#0B1913] border border-[#2D6A4F]/50 text-[#D8F3DC] hover:text-white hover:border-[#52B788] transition-colors shadow-sm"
              aria-label="LinkedIn"
            >
              <Linkedin className="w-4 h-4" />
            </a>
            <a
              href={`mailto:${profile.email}`}
              className="p-2.5 rounded-xl bg-[#0B1913] border border-[#2D6A4F]/50 text-[#D8F3DC] hover:text-white hover:border-[#52B788] transition-colors shadow-sm"
              aria-label="Email"
            >
              <Mail className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
