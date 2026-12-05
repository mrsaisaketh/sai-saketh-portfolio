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

export default function Skills() {
  const [cat, setCat] = useState('all');
  const filtered = cat === 'all' ? skills : skills.filter((s) => s.category === cat);

  return (
    <section id="skills" className="py-24 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#0B1913] border border-[#2D6A4F]/60 text-xs font-mono text-[#B7E4C7] shadow-sm"
          >
            <Cpu className="w-3.5 h-3.5 text-[#74C69D]" /> TECHNICAL PROFICIENCY
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.08 }}
            className="text-3xl sm:text-5xl font-black font-display text-slate-900 dark:text-white tracking-tight"
          >
            Languages, Tools &amp;{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#1B4332] via-[#2D6A4F] to-[#40916C] dark:from-[#52B788] dark:to-[#95D5B2]">
              Framework Stack
            </span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.16 }}
            className="text-slate-600 dark:text-slate-300 text-base leading-relaxed"
          >
            Comprehensive breakdown of my engineering tools, programming languages, and core specializations.
          </motion.p>
        </div>

        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {skillsCategories.map((c) => {
            const isSelected = cat === c.id;
            return (
              <button
                key={c.id}
                type="button"
                onClick={() => setCat(c.id)}
                className={`relative px-4 py-2 rounded-full text-xs font-mono uppercase transition-colors ${
                  isSelected
                    ? 'text-white font-bold'
                    : 'bg-white dark:bg-[#0B1913] text-slate-700 dark:text-slate-300 border border-[#1B4332]/20 dark:border-[#2D6A4F]/50 hover:border-[#2D6A4F] shadow-sm'
                }`}
              >
                {isSelected && (
                  <motion.div
                    layoutId="skillsActiveCategory"
                    className="absolute inset-0 rounded-full bg-gradient-to-r from-[#1B4332] to-[#2D6A4F] shadow-glow-primary"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
                <span className="relative z-10">{c.label}</span>
              </button>
            );
          })}
        </div>

        <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          <AnimatePresence>
            {filtered.map((skill, idx) => {
              const Icon = iconMap[skill.icon] || Code2;
              return (
                <motion.div
                  key={skill.name}
                  layout
                  initial={{ opacity: 0, scale: 0.94 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.94 }}
                  transition={{ duration: 0.22, delay: idx * 0.02 }}
                  whileHover={{ y: -4 }}
                  className="p-5 rounded-2xl bg-white dark:bg-[#0B1913]/90 border border-[#1B4332]/15 dark:border-[#2D6A4F]/50 backdrop-blur-xl hover:border-[#2D6A4F]/60 transition-all shadow-card-soft group hover:shadow-glow-primary"
                >
                  <div className="flex items-center justify-between mb-3.5">
                    <div
                      className="w-10 h-10 rounded-xl bg-[#0B1913] border border-[#2D6A4F]/60 flex items-center justify-center text-xl text-[#74C69D] transition-transform group-hover:scale-110"
                    >
                      <Icon />
                    </div>
                    <span className="text-xs font-mono font-bold text-[#1B4332] dark:text-[#74C69D]">
                      {skill.level}%
                    </span>
                  </div>
                  <h3 className="text-sm font-bold text-slate-900 dark:text-white font-display mb-2.5">
                    {skill.name}
                  </h3>
                  <div className="w-full h-1.5 bg-[#E8F3EC] dark:bg-[#12291F] rounded-full overflow-hidden border border-[#1B4332]/15 dark:border-[#2D6A4F]/40">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${skill.level}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.75 }}
                      className="h-full rounded-full"
                      style={{ background: 'linear-gradient(90deg, #1B4332, #40916C)' }}
                    />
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
