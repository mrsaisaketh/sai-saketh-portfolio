import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { TypeAnimation } from 'react-type-animation';
import {
  Github,
  Linkedin,
  Mail,
  ArrowUpRight,
  Copy,
  Check,
  MapPin,
  GraduationCap,
  Award,
  Layers,
} from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';
import MagneticButton from './MagneticButton';
import { scrollToSection } from '../utils/lenis';

const focusTags = ['React & Node.js', 'Python & Gen AI', 'OpenCV & IoT', 'Cybersecurity & Blockchain'];

export default function Hero() {
  const { profile } = usePortfolio();
  const [copied, setCopied] = useState(false);

  const nameParts = String(profile.name || 'Sai Saketh').trim().split(/\s+/);
  const firstName = nameParts.length > 1 ? nameParts.slice(0, -1).join(' ') : nameParts[0];
  const lastName = nameParts.length > 1 ? nameParts[nameParts.length - 1] : '';

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard blocked
    }
  };

  return (
    <section className="relative pt-32 pb-20 lg:pt-36 lg:pb-24 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Editorial Intro */}
          <div className="lg:col-span-7 space-y-6">
            <div className="flex flex-wrap items-center gap-3">
              {profile.availableForHire && (
                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-lg bg-[#0B1913] border border-[#2D6A4F]/60 text-[11px] font-mono text-[#B7E4C7]"
                >
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#52B788] opacity-75" />
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-[#52B788]" />
                  </span>
                  <span>OPEN TO ROLES</span>
                </motion.div>
              )}
              <span className="inline-flex items-center gap-1.5 text-xs font-mono text-slate-500 dark:text-slate-400">
                <MapPin className="w-3.5 h-3.5 text-[#2D6A4F] dark:text-[#74C69D]" />
                {profile.location}
              </span>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.06 }}
              className="space-y-3"
            >
              <h1 className="text-5xl sm:text-6xl lg:text-[4.5rem] font-black font-display tracking-tight text-slate-900 dark:text-white leading-[0.95] uppercase">
                {firstName}{' '}
                {lastName && (
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#1B4332] via-[#2D6A4F] to-[#40916C] dark:from-[#52B788] dark:to-[#95D5B2]">
                    {lastName}
                  </span>
                )}
              </h1>

              <div className="min-h-[2.2rem] text-lg sm:text-xl font-mono text-[#1B4332] dark:text-[#95D5B2] flex items-center gap-2.5">
                <span className="text-[#40916C] font-bold">/</span>
                <TypeAnimation
                  sequence={[
                    'Full-Stack Software Engineer',
                    2200,
                    'Generative AI & Computer Vision',
                    2200,
                    'IoT & Embedded Systems Builder',
                    2200,
                    '1st Place National Ideathon Winner',
                    2200,
                  ]}
                  wrapper="span"
                  speed={52}
                  repeat={Infinity}
                  className="font-semibold"
                />
              </div>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.12 }}
              className="text-slate-600 dark:text-slate-300 text-base sm:text-lg max-w-2xl leading-relaxed"
            >
              {profile.bio}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.18 }}
              className="flex flex-wrap items-center gap-3 pt-1"
            >
              <MagneticButton onClick={() => scrollToSection('projects')}>
                <span className="px-6 py-3.5 rounded-xl bg-[#1B4332] hover:bg-[#2D6A4F] text-white font-bold text-xs uppercase tracking-wider shadow-glow-primary flex items-center gap-2 transition-colors">
                  Explore Selected Work <ArrowUpRight className="w-4 h-4" />
                </span>
              </MagneticButton>
              <MagneticButton onClick={() => scrollToSection('contact')}>
                <span className="px-6 py-3.5 rounded-xl bg-white dark:bg-[#0B1913] border border-[#1B4332]/25 dark:border-[#2D6A4F]/60 text-[#1B4332] dark:text-[#D8F3DC] font-semibold text-xs uppercase tracking-wider hover:bg-[#F2F8F4] dark:hover:bg-[#12291F] flex items-center gap-2 transition-colors">
                  <Mail className="w-4 h-4 text-[#2D6A4F] dark:text-[#74C69D]" /> Let&apos;s Talk
                </span>
              </MagneticButton>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.24 }}
              className="flex flex-wrap items-center gap-3 pt-5 border-t border-[#1B4332]/15 dark:border-[#2D6A4F]/40"
            >
              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-[#0B1913] border border-[#2D6A4F]/50 text-xs font-mono text-[#D8F3DC] hover:border-[#52B788] hover:text-white transition-colors"
              >
                <Github className="w-3.5 h-3.5 text-[#74C69D]" />
                <span>GitHub</span>
              </a>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-[#0B1913] border border-[#2D6A4F]/50 text-xs font-mono text-[#D8F3DC] hover:border-[#52B788] hover:text-white transition-colors"
              >
                <Linkedin className="w-3.5 h-3.5 text-[#74C69D]" />
                <span>LinkedIn</span>
              </a>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-[#F2F8F4] dark:bg-[#0B1913] border border-[#1B4332]/20 dark:border-[#2D6A4F]/50 text-xs font-mono text-[#1B4332] dark:text-[#D8F3DC] hover:border-[#2D6A4F] transition-colors"
                aria-label="Copy email address"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-[#2D6A4F]" /> : <Copy className="w-3.5 h-3.5 text-[#2D6A4F] dark:text-[#74C69D]" />}
                <span>{copied ? 'Copied!' : profile.email}</span>
              </button>
            </motion.div>
          </div>

          {/* Right Architectural Bento Card */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-5"
          >
            <div className="rounded-2xl bg-[#0B1913] border border-[#2D6A4F]/60 p-6 shadow-2xl text-[#E8F5EE] space-y-5">
              {/* Profile Identity Header */}
              <div className="flex items-center gap-4 pb-5 border-b border-[#2D6A4F]/40">
                {profile.profilePhotoUrl ? (
                  <img
                    src={profile.profilePhotoUrl}
                    alt={profile.fullName}
                    className="w-20 h-20 rounded-xl object-cover border-2 border-[#52B788] shrink-0"
                  />
                ) : (
                  <div className="w-20 h-20 rounded-xl bg-[#12291F] border border-[#2D6A4F]/70 flex items-center justify-center font-display font-black text-2xl text-[#74C69D] shrink-0">
                    SS
                  </div>
                )}
                <div className="min-w-0 space-y-1">
                  <p className="text-[11px] font-mono uppercase tracking-widest text-[#74C69D]">
                    Engineering Dossier
                  </p>
                  <h2 className="text-lg font-extrabold font-display text-white truncate">
                    {profile.fullName}
                  </h2>
                  <p className="text-xs text-[#B7E4C7]/90 flex items-center gap-1.5">
                    <GraduationCap className="w-3.5 h-3.5 text-[#74C69D] shrink-0" />
                    <span className="truncate">B.Tech CSE · NSRIT (2023–2027)</span>
                  </p>
                </div>
              </div>

              {/* 3-Cell Key Proof Strip */}
              <div className="grid grid-cols-3 divide-x divide-[#2D6A4F]/40 rounded-xl bg-[#06100C] border border-[#1B4332] py-3.5 text-center">
                <div className="px-2">
                  <p className="text-lg font-black font-display text-white">1st</p>
                  <p className="text-[10px] font-mono text-[#95D5B2]/80 uppercase">Ideathon</p>
                </div>
                <div className="px-2">
                  <p className="text-lg font-black font-display text-white">10+</p>
                  <p className="text-[10px] font-mono text-[#95D5B2]/80 uppercase">Hackathons</p>
                </div>
                <div className="px-2">
                  <p className="text-lg font-black font-display text-white">576+</p>
                  <p className="text-[10px] font-mono text-[#95D5B2]/80 uppercase">Led</p>
                </div>
              </div>

              {/* Core Focus Areas */}
              <div className="space-y-2.5">
                <p className="text-[11px] font-mono uppercase tracking-wider text-[#95D5B2]/80 flex items-center gap-1.5">
                  <Layers className="w-3.5 h-3.5 text-[#74C69D]" /> Core Engineering Focus
                </p>
                <div className="grid grid-cols-2 gap-2">
                  {focusTags.map((tag) => (
                    <div
                      key={tag}
                      className="px-3 py-2 rounded-lg bg-[#12291F] border border-[#2D6A4F]/50 text-[11px] font-mono text-[#D8F3DC] truncate"
                    >
                      {tag}
                    </div>
                  ))}
                </div>
              </div>

              {/* Highlight Strip */}
              <div className="flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-xl bg-[#12291F]/70 border border-[#2D6A4F]/40 text-xs">
                <span className="flex items-center gap-2 text-[#D8F3DC] font-medium">
                  <Award className="w-4 h-4 text-[#74C69D] shrink-0" />
                  3 Industry Internships
                </span>
                <span className="font-mono text-[11px] text-[#74C69D]">2025 – 2026</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
