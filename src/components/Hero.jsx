import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { TypeAnimation } from 'react-type-animation';
import {
  Github,
  Linkedin,
  Mail,
  ArrowDownRight,
  Terminal,
  Copy,
  Check,
  Sparkles,
  Trophy,
  Cpu,
} from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';
import MagneticButton from './MagneticButton';
import { scrollToSection } from '../utils/lenis';

const coreStack = ['React', 'Node.js', 'Python', 'Gen AI', 'WebRTC', 'Docker'];

export default function Hero() {
  const { profile } = usePortfolio();
  const [copied, setCopied] = useState(false);

  const nameParts = String(profile.name || 'SAI SAKETH').trim().split(/\s+/);
  const firstName = nameParts.length > 1 ? nameParts.slice(0, -1).join(' ') : nameParts[0];
  const lastName = nameParts.length > 1 ? nameParts[nameParts.length - 1] : '';

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback ignored if clipboard permissions are blocked.
    }
  };

  return (
    <section className="relative min-h-screen pt-32 pb-20 flex items-center justify-center overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          <div className="lg:col-span-7 space-y-7 text-left">
            {profile.availableForHire && (
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-[#0B1913] border border-[#2D6A4F]/60 text-xs font-mono text-[#B7E4C7] shadow-sm"
              >
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#52B788] opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-[#52B788]" />
                </span>
                <span>Available for Full-Stack &amp; AI Roles</span>
              </motion.div>
            )}

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.08 }}
              className="space-y-3"
            >
              <p className="text-slate-600 dark:text-slate-400 font-mono text-xs sm:text-sm tracking-widest uppercase flex items-center gap-2">
                <Terminal className="w-4 h-4 text-[#1B4332] dark:text-[#52B788]" />
                <span>Hello, World! I am</span>
              </p>
              <h1 className="text-5xl sm:text-6xl lg:text-7xl font-black font-display tracking-tight text-slate-900 dark:text-white leading-[0.98] uppercase">
                {firstName}{' '}
                {lastName && (
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#1B4332] via-[#2D6A4F] to-[#40916C] dark:from-[#52B788] dark:via-[#74C69D] dark:to-[#95D5B2]">
                    {lastName}
                  </span>
                )}
              </h1>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.16 }}
              className="min-h-[3rem] text-lg sm:text-2xl font-mono text-slate-700 dark:text-slate-300 flex items-center gap-3"
            >
              <span className="text-[#1B4332] dark:text-[#52B788] font-bold">&gt;</span>
              <TypeAnimation
                sequence={[
                  'Full-Stack Web Developer',
                  2000,
                  'Generative AI & ML Specialist',
                  2000,
                  'Cybersecurity & Blockchain Enthusiast',
                  2000,
                  'Ideathon 1st Rank Winner',
                  2000,
                ]}
                wrapper="span"
                speed={50}
                repeat={Infinity}
                className="text-slate-900 dark:text-white font-semibold"
              />
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.24 }}
              className="text-slate-600 dark:text-slate-300 text-base sm:text-lg max-w-2xl leading-relaxed"
            >
              {profile.bio}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.32 }}
              className="flex flex-wrap items-center gap-4 pt-2"
            >
              <MagneticButton onClick={() => scrollToSection('projects')}>
                <span className="px-7 py-3.5 rounded-xl bg-gradient-to-r from-[#1B4332] to-[#2D6A4F] text-white font-bold text-sm tracking-wider uppercase shadow-glow-primary flex items-center gap-2 hover:opacity-95 transition-opacity">
                  Explore Projects <ArrowDownRight className="w-4 h-4" />
                </span>
              </MagneticButton>
              <MagneticButton onClick={() => scrollToSection('contact')}>
                <span className="px-7 py-3.5 rounded-xl bg-white dark:bg-[#0B1913] border border-[#1B4332]/25 dark:border-[#2D6A4F]/60 text-[#1B4332] dark:text-[#D8F3DC] font-semibold text-sm shadow-sm hover:border-[#1B4332] hover:bg-[#F2F8F4] dark:hover:bg-[#12291F] flex items-center gap-2 transition-colors">
                  <Mail className="w-4 h-4 text-[#2D6A4F] dark:text-[#74C69D]" /> Contact Me
                </span>
              </MagneticButton>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="flex flex-wrap items-center gap-4 pt-5 border-t border-[#1B4332]/15 dark:border-[#2D6A4F]/40"
            >
              <span className="text-xs font-mono text-slate-500 dark:text-slate-400 uppercase tracking-widest">
                Connect:
              </span>
              <div className="flex items-center gap-2.5">
                <a
                  href={profile.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2.5 rounded-xl bg-[#0B1913] border border-[#2D6A4F]/50 text-[#D8F3DC] hover:text-white hover:border-[#52B788] shadow-sm transition-colors"
                  aria-label="GitHub"
                >
                  <Github className="w-5 h-5" />
                </a>
                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2.5 rounded-xl bg-[#0B1913] border border-[#2D6A4F]/50 text-[#D8F3DC] hover:text-white hover:border-[#52B788] shadow-sm transition-colors"
                  aria-label="LinkedIn"
                >
                  <Linkedin className="w-5 h-5" />
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-2 px-3.5 py-2.5 rounded-xl bg-[#0B1913] border border-[#2D6A4F]/50 text-xs font-mono text-[#D8F3DC] hover:border-[#52B788] hover:text-white shadow-sm transition-colors"
                  aria-label="Copy email address"
                >
                  {copied ? <Check className="w-3.5 h-3.5 text-[#74C69D]" /> : <Copy className="w-3.5 h-3.5 text-[#74C69D]" />}
                  <span>{copied ? 'Email copied!' : profile.email}</span>
                </button>
              </div>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-5 relative flex justify-center"
          >
            <div className="relative w-full max-w-md rounded-3xl bg-[#0B1913] border border-[#2D6A4F]/60 p-5 sm:p-6 shadow-2xl space-y-5 overflow-hidden text-[#E8F5EE]">
              <div className="absolute -top-24 -right-24 w-48 h-48 rounded-full bg-gradient-to-br from-[#2D6A4F]/35 to-[#40916C]/20 blur-2xl pointer-events-none" />

              {profile.profilePhotoUrl && (
                <div className="flex items-center gap-4 p-3.5 rounded-2xl bg-[#12291F]/90 border border-[#2D6A4F]/60 relative z-10 shadow-sm">
                  <img
                    src={profile.profilePhotoUrl}
                    alt={profile.fullName}
                    className="w-20 h-20 rounded-2xl object-cover border-2 border-[#52B788] shrink-0 shadow-md"
                  />
                  <div className="min-w-0 space-y-0.5">
                    <p className="text-base font-extrabold text-white font-display truncate">
                      {profile.fullName}
                    </p>
                    <p className="text-xs font-mono text-[#95D5B2] truncate">
                      {profile.title}
                    </p>
                  </div>
                </div>
              )}

              {/* Code Window */}
              <div className="rounded-2xl bg-[#06100C] text-[#D8F3DC] border border-[#1B4332] overflow-hidden shadow-inner">
                <div className="flex items-center justify-between px-4 py-2.5 bg-[#0A1712] border-b border-[#1B4332]/80">
                  <div className="flex gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-[#40916C]" />
                    <span className="w-2.5 h-2.5 rounded-full bg-[#52B788]" />
                    <span className="w-2.5 h-2.5 rounded-full bg-[#95D5B2]" />
                  </div>
                  <span className="text-[11px] font-mono text-[#95D5B2]/80">developer.config.ts</span>
                </div>

                <div className="p-4 font-mono text-xs leading-6 overflow-x-auto">
                  <p><span className="text-[#52B788]">const</span> <span className="text-[#B7E4C7]">developer</span> = &#123;</p>
                  <p className="pl-4"><span className="text-[#74C69D]">name</span>: <span className="text-[#D8F3DC]">"{profile.fullName}"</span>,</p>
                  <p className="pl-4"><span className="text-[#74C69D]">degree</span>: <span className="text-[#D8F3DC]">"B.Tech CSE @ NSRIT"</span>,</p>
                  <p className="pl-4"><span className="text-[#74C69D]">focus</span>: [<span className="text-[#95D5B2]">"Full-Stack"</span>, <span className="text-[#95D5B2]">"Gen AI"</span>],</p>
                  <p className="pl-4"><span className="text-[#74C69D]">award</span>: <span className="text-[#95D5B2]">"1st Rank Ideathon"</span>,</p>
                  <p className="pl-4"><span className="text-[#74C69D]">status</span>: <span className="text-[#52B788]">"Ready to Build"</span></p>
                  <p>&#125;;</p>
                </div>
              </div>

              {/* Core Stack Strip */}
              <div className="space-y-2 relative z-10">
                <div className="flex items-center justify-between text-[11px] font-mono text-[#95D5B2]/80">
                  <span className="flex items-center gap-1.5 uppercase tracking-wider">
                    <Cpu className="w-3.5 h-3.5 text-[#52B788]" /> Core Stack
                  </span>
                  <span className="text-[#74C69D] flex items-center gap-1">
                    <Sparkles className="w-3 h-3" /> Active
                  </span>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {coreStack.map((item) => (
                    <span
                      key={item}
                      className="px-2.5 py-1 rounded-lg bg-[#12291F] border border-[#2D6A4F]/60 text-[11px] font-mono text-[#D8F3DC]"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>

              {/* Bento Highlights */}
              <div className="grid grid-cols-2 gap-3 relative z-10">
                <div className="p-3.5 rounded-2xl bg-gradient-to-br from-[#1B4332]/70 to-[#0F241A] border border-[#2D6A4F]/60">
                  <div className="flex items-center justify-between text-[10px] font-mono text-[#95D5B2]/80 mb-1">
                    <span>IDEATHON</span>
                    <Trophy className="w-3.5 h-3.5 text-[#74C69D]" />
                  </div>
                  <p className="text-base font-extrabold text-[#D8F3DC] font-display">1st Place</p>
                </div>
                <div className="p-3.5 rounded-2xl bg-gradient-to-br from-[#2D6A4F]/50 to-[#0F241A] border border-[#40916C]/50">
                  <p className="text-[10px] font-mono text-[#95D5B2]/80 mb-1">HACKATHONS</p>
                  <p className="text-base font-extrabold text-[#D8F3DC] font-display">10+ National</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
