import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Cpu, Code2 } from 'lucide-react';
import { skills, skillsCategories } from '../data/portfolioData';
import {
  SiPython,
  SiJavascript,
  SiHtml5,
  SiMysql,
  SiReact,
  SiTailwindcss,
  SiFramer,
  SiAngular,
  SiFlutter,
  SiMongodb,
  SiNodedotjs,
  SiWebrtc,
  SiOpencv,
  SiGithub,
  SiDocker,
  SiCplusplus,
  SiDart,
  SiAndroidstudio,
  SiReplit,
} from 'react-icons/si';
import { FaJava, FaServer, FaRobot, FaShieldAlt, FaCubes } from 'react-icons/fa';

const iconMap = {
  SiPython,
  FaJava,
  SiJavascript,
  SiHtml5,
  SiMysql,
  SiReact,
  SiTailwindcss,
  SiFramer,
  SiAngular,
  SiFlutter,
  SiMongodb,
  SiNodedotjs,
  SiWebrtc,
  FaServer,
  SiOpencv,
  FaRobot,
  FaShieldAlt,
  FaCubes,
  SiGithub,
  SiDocker,
  SiCplusplus,
  SiDart,
  SiAndroidstudio,
  SiReplit,
  Cpu,
};

const categoryLabels = {
  languages: 'Language',
  frontend: 'Frontend',
  backend: 'Backend',
  'ai-sec': 'AI / Sec',
  tools: 'Tooling',
};

export default function Skills() {
  const [cat, setCat] = useState('all');
  const filtered = cat === 'all' ? skills : skills.filter((s) => s.category === cat);

  return (
    <section id="skills" className="py-24 relative z-10 border-t border-[#1B4332]/10 dark:border-[#2D6A4F]/35">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Editorial Header + Filter Row */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-[#1B4332]/15 dark:border-[#2D6A4F]/40">
          <div className="space-y-2 max-w-xl">
            <p className="text-xs font-mono uppercase tracking-[0.2em] text-[#2D6A4F] dark:text-[#74C69D]">
              03 / Technical Stack
            </p>
            <h2 className="text-3xl sm:text-5xl font-black font-display text-slate-900 dark:text-white tracking-tight">
              Languages, Frameworks &amp; Tools
            </h2>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {skillsCategories.map((c) => {
              const isSelected = cat === c.id;
              return (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => setCat(c.id)}
                  className={`relative px-3.5 py-2 rounded-lg text-[11px] font-mono uppercase transition-colors ${
                    isSelected
                      ? 'text-white font-bold'
                      : 'bg-[#F2F8F4] dark:bg-[#0B1913] text-slate-700 dark:text-slate-300 border border-[#1B4332]/15 dark:border-[#2D6A4F]/50 hover:border-[#2D6A4F]'
                  }`}
                >
                  {isSelected && (
                    <motion.div
                      layoutId="skillsActiveCategory"
                      className="absolute inset-0 rounded-lg bg-[#1B4332] dark:bg-[#2D6A4F]"
                      transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                    />
                  )}
                  <span className="relative z-10">{c.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Dense Tactile Engineering Matrix */}
        <motion.div layout className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3.5">
          <AnimatePresence>
            {filtered.map((skill, idx) => {
              const Icon = iconMap[skill.icon] || Code2;
              return (
                <motion.div
                  key={skill.name}
                  layout
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.18, delay: idx * 0.015 }}
                  className="group p-4 rounded-xl bg-white dark:bg-[#0B1913] border border-[#1B4332]/15 dark:border-[#2D6A4F]/50 hover:border-[#1B4332] dark:hover:border-[#52B788] transition-colors flex items-center gap-3"
                >
                  <div className="w-10 h-10 rounded-lg bg-[#0B1913] border border-[#2D6A4F]/60 flex items-center justify-center text-lg text-[#74C69D] shrink-0 group-hover:scale-105 transition-transform">
                    <Icon />
                  </div>
                  <div className="min-w-0">
                    <h3 className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white font-display truncate">
                      {skill.name}
                    </h3>
                    <p className="text-[10px] font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400">
                      {categoryLabels[skill.category] || skill.category}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
