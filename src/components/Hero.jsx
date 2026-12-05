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
import { personalInfo } from '../data/portfolioData';
import MagneticButton from './MagneticButton';

const coreStack = ['React', 'Node.js', 'Python', 'Gen AI', 'WebRTC', 'Docker'];

export default function Hero() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(personalInfo.email);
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
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-white/90 dark:bg-slate-900/90 border border-slate-200 dark:border-slate-800 text-xs font-mono text-[#6366F1] dark:text-indigo-400 shadow-sm backdrop-blur-md"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
              </span>
              <span>Available for Full-Stack &amp; AI Roles</span>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.08 }}
              className="space-y-3"
            >
              <p className="text-slate-500 dark:text-slate-400 font-mono text-xs sm:text-sm tracking-widest uppercase flex items-center gap-2">
                <Terminal className="w-4 h-4 text-[#6366F1] dark:text-indigo-400" />
                <span>Hello, World! I am</span>
              </p>
              <h1 className="text-5xl sm:text-6xl lg:text-7xl font-black font-display tracking-tight text-slate-900 dark:text-white leading-[0.98]">
                SAI{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#6366F1] via-[#8B5CF6] to-indigo-500">
                  SAKETH
                </span>
              </h1>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.16 }}
              className="min-h-[3rem] text-lg sm:text-2xl font-mono text-slate-700 dark:text-slate-300 flex items-center gap-3"
            >
              <span className="text-[#6366F1] dark:text-indigo-400 font-bold">&gt;</span>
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
              {personalInfo.bio}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.32 }}
              className="flex flex-wrap items-center gap-4 pt-2"
            >
              <MagneticButton href="#projects">
                <span className="px-7 py-3.5 rounded-xl bg-gradient-to-r from-[#6366F1] to-[#8B5CF6] text-white font-bold text-sm tracking-wider uppercase shadow-glow-primary flex items-center gap-2 hover:opacity-95 transition-opacity">
                  Explore Projects <ArrowDownRight className="w-4 h-4" />
                </span>
              </MagneticButton>
              <MagneticButton href="#contact">
                <span className="px-7 py-3.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-100 font-semibold text-sm shadow-sm hover:border-[#6366F1]/50 flex items-center gap-2 transition-colors">
                  <Mail className="w-4 h-4 text-[#6366F1] dark:text-indigo-400" /> Contact Me
                </span>
              </MagneticButton>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="flex flex-wrap items-center gap-4 pt-5 border-t border-slate-200/80 dark:border-slate-800"
            >
              <span className="text-xs font-mono text-slate-500 dark:text-slate-400 uppercase tracking-widest">
                Connect:
              </span>
              <div className="flex items-center gap-2.5">
                <a
                  href={personalInfo.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 hover:text-[#6366F1] dark:hover:text-indigo-400 hover:border-[#6366F1]/40 shadow-sm transition-colors"
                  aria-label="GitHub"
                >
                  <Github className="w-5 h-5" />
                </a>
                <a
                  href={personalInfo.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 hover:text-[#8B5CF6] dark:hover:text-violet-400 hover:border-[#8B5CF6]/40 shadow-sm transition-colors"
                  aria-label="LinkedIn"
                >
                  <Linkedin className="w-5 h-5" />
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-2 px-3.5 py-2.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-xs font-mono text-slate-700 dark:text-slate-300 hover:border-[#6366F1]/40 hover:text-[#6366F1] dark:hover:text-indigo-400 shadow-sm transition-colors"
                  aria-label="Copy email address"
                >
                  {copied ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copied ? 'Email copied!' : personalInfo.email}</span>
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
            <div className="relative w-full max-w-md rounded-3xl bg-white/95 dark:bg-slate-900/90 border border-slate-200/90 dark:border-slate-800 p-5 sm:p-6 backdrop-blur-xl shadow-2xl space-y-5 overflow-hidden">
              <div className="absolute -top-24 -right-24 w-48 h-48 rounded-full bg-gradient-to-br from-[#6366F1]/20 to-[#8B5CF6]/20 blur-2xl pointer-events-none" />

              {/* Code Window */}
              <div className="rounded-2xl bg-slate-950 text-slate-200 border border-slate-800 overflow-hidden shadow-inner">
                <div className="flex items-center justify-between px-4 py-2.5 bg-slate-900/90 border-b border-slate-800">
                  <div className="flex gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-rose-500/90" />
                    <span className="w-2.5 h-2.5 rounded-full bg-amber-400/90" />
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-400/90" />
                  </div>
                  <span className="text-[11px] font-mono text-slate-400">developer.config.ts</span>
                </div>

                <div className="p-4 font-mono text-xs leading-6 overflow-x-auto">
                  <p><span className="text-violet-400">const</span> <span className="text-sky-300">developer</span> = &#123;</p>
                  <p className="pl-4"><span className="text-indigo-300">name</span>: <span className="text-emerald-300">"{personalInfo.fullName}"</span>,</p>
                  <p className="pl-4"><span className="text-indigo-300">degree</span>: <span className="text-emerald-300">"B.Tech CSE @ NSRIT"</span>,</p>
                  <p className="pl-4"><span className="text-indigo-300">focus</span>: [<span className="text-amber-300">"Full-Stack"</span>, <span className="text-amber-300">"Gen AI"</span>],</p>
                  <p className="pl-4"><span className="text-indigo-300">award</span>: <span className="text-amber-300">"1st Rank Ideathon"</span>,</p>
                  <p className="pl-4"><span className="text-indigo-300">status</span>: <span className="text-emerald-400">"Ready to Build"</span></p>
                  <p>&#125;;</p>
                </div>
              </div>

              {/* Core Stack Strip */}
              <div className="space-y-2 relative z-10">
                <div className="flex items-center justify-between text-[11px] font-mono text-slate-500 dark:text-slate-400">
                  <span className="flex items-center gap-1.5 uppercase tracking-wider">
                    <Cpu className="w-3.5 h-3.5 text-[#6366F1] dark:text-indigo-400" /> Core Stack
                  </span>
                  <span className="text-emerald-600 dark:text-emerald-400 flex items-center gap-1">
                    <Sparkles className="w-3 h-3" /> Active
                  </span>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {coreStack.map((item) => (
                    <span
                      key={item}
                      className="px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-800/90 border border-slate-200 dark:border-slate-700 text-[11px] font-mono text-slate-700 dark:text-slate-200"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>

              {/* Bento Highlights */}
              <div className="grid grid-cols-2 gap-3 relative z-10">
                <div className="p-3.5 rounded-2xl bg-gradient-to-br from-[#6366F1]/10 to-transparent border border-[#6366F1]/25">
                  <div className="flex items-center justify-between text-[10px] font-mono text-slate-500 dark:text-slate-400 mb-1">
                    <span>IDEATHON</span>
                    <Trophy className="w-3.5 h-3.5 text-amber-500" />
                  </div>
                  <p className="text-base font-extrabold text-[#6366F1] dark:text-indigo-400 font-display">1st Place</p>
                </div>
                <div className="p-3.5 rounded-2xl bg-gradient-to-br from-[#8B5CF6]/10 to-transparent border border-[#8B5CF6]/25">
                  <p className="text-[10px] font-mono text-slate-500 dark:text-slate-400 mb-1">HACKATHONS</p>
                  <p className="text-base font-extrabold text-[#8B5CF6] dark:text-violet-400 font-display">10+ National</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
