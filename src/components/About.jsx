import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Briefcase, GraduationCap, Trophy, Users, Award, Code2, Sparkles } from 'lucide-react';
import { stats, internships, education, achievements } from '../data/portfolioData';
import { usePortfolio } from '../context/PortfolioContext';

const tabs = [
  { id: 'experience', label: 'Internships', icon: Briefcase },
  { id: 'education', label: 'Education', icon: GraduationCap },
  { id: 'achievements', label: 'Highlights', icon: Trophy },
];

export default function About() {
  const [tab, setTab] = useState('experience');
  const { profile } = usePortfolio();

  return (
    <section id="about" className="py-24 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#0B1913] border border-[#2D6A4F]/60 text-xs font-mono text-[#B7E4C7] shadow-sm"
          >
            <Sparkles className="w-3.5 h-3.5 text-[#74C69D]" /> ABOUT ME &amp; BACKGROUND
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.08 }}
            className="text-3xl sm:text-5xl font-black font-display text-slate-900 dark:text-white tracking-tight"
          >
            Engineering With Purpose &amp;{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#1B4332] via-[#2D6A4F] to-[#40916C] dark:from-[#52B788] dark:to-[#95D5B2]">
              Innovation
            </span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.16 }}
            className="text-slate-600 dark:text-slate-300 text-base leading-relaxed"
          >
            A quick overview of my technical profile, statistics, internships, and educational path.
          </motion.p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 mb-16">
          {stats.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="relative overflow-hidden p-6 rounded-2xl bg-white dark:bg-[#0B1913]/90 border border-[#1B4332]/15 dark:border-[#2D6A4F]/50 backdrop-blur-xl hover:border-[#2D6A4F]/60 transition-all group shadow-card-soft"
            >
              <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[#1B4332] via-[#2D6A4F] to-[#40916C] opacity-85" />
              <div className="w-10 h-10 rounded-xl bg-[#0B1913] border border-[#2D6A4F]/60 flex items-center justify-center text-[#74C69D] mb-4 group-hover:scale-110 transition-transform">
                {i === 0 && <Trophy className="w-5 h-5" />}
                {i === 1 && <Award className="w-5 h-5 text-[#95D5B2]" />}
                {i === 2 && <Users className="w-5 h-5" />}
                {i === 3 && <Code2 className="w-5 h-5" />}
              </div>
              <h3 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white font-display">
                {s.value}
                <span className="text-[#1B4332] dark:text-[#74C69D] text-xl">{s.suffix || ''}</span>
              </h3>
              <p className="text-xs font-mono text-slate-500 dark:text-slate-400 mt-1 uppercase tracking-wider">
                {s.label}
              </p>
            </motion.div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5 space-y-6">
            <div className="p-8 rounded-3xl bg-white dark:bg-[#0B1913]/90 border border-[#1B4332]/15 dark:border-[#2D6A4F]/50 backdrop-blur-xl space-y-6 shadow-card-soft">
              {profile.profilePhotoUrl && (
                <div className="flex items-center gap-4 pb-4 border-b border-slate-100 dark:border-slate-800">
                  <img
                    src={profile.profilePhotoUrl}
                    alt={profile.fullName}
                    className="w-20 h-20 rounded-2xl object-cover border-2 border-[#2D6A4F]/70 shadow-sm shrink-0"
                  />
                  <div>
                    <h3 className="text-lg font-bold text-slate-900 dark:text-white font-display">
                      {profile.fullName}
                    </h3>
                    <p className="text-xs font-mono text-[#2D6A4F] dark:text-[#74C69D]">
                      {profile.title}
                    </p>
                  </div>
                </div>
              )}
              <h3 className="text-xl font-bold text-slate-900 dark:text-white font-display flex items-center gap-2.5">
                <span className="w-3 h-3 rounded-full bg-gradient-to-r from-[#1B4332] to-[#40916C]" />
                <span>Personal Overview</span>
              </h3>
              <p className="text-slate-600 dark:text-slate-300 text-sm leading-relaxed">
                {profile.aboutDetailed}
              </p>
              <div className="space-y-3 pt-4 border-t border-slate-100 dark:border-slate-800 text-xs">
                <div className="flex items-center justify-between gap-4">
                  <span className="text-slate-500 dark:text-slate-400 font-mono">Location</span>
                  <span className="text-slate-800 dark:text-slate-200 font-medium text-right">{profile.location}</span>
                </div>
                <div className="flex items-center justify-between gap-4">
                  <span className="text-slate-500 dark:text-slate-400 font-mono">Degree</span>
                  <span className="text-slate-800 dark:text-slate-200 font-medium">B.Tech CSE (2023–2027)</span>
                </div>
                <div className="flex items-center justify-between gap-4">
                  <span className="text-slate-500 dark:text-slate-400 font-mono">Institution</span>
                  <span className="text-slate-800 dark:text-slate-200 font-medium">NSRIT</span>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-6">
            <div
              role="tablist"
              aria-label="Background details"
              className="flex flex-wrap gap-2 p-1.5 rounded-2xl bg-white dark:bg-[#0B1913]/90 border border-[#1B4332]/15 dark:border-[#2D6A4F]/50 shadow-sm"
            >
              {tabs.map((item) => {
                const Icon = item.icon;
                const activeTab = tab === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={activeTab}
                    onClick={() => setTab(item.id)}
                    className={`relative flex-1 min-w-[110px] py-3 px-3 rounded-xl text-xs font-mono uppercase transition-colors flex items-center justify-center gap-1.5 ${
                      activeTab
                        ? 'text-white font-bold'
                        : 'text-slate-600 dark:text-slate-300 hover:text-[#1B4332] dark:hover:text-[#74C69D]'
                    }`}
                  >
                    {activeTab && (
                      <motion.div
                        layoutId="aboutActiveTab"
                        className="absolute inset-0 rounded-xl bg-gradient-to-r from-[#1B4332] to-[#2D6A4F] shadow-glow-primary"
                        transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                      />
                    )}
                    <Icon className="w-4 h-4 relative z-10" />
                    <span className="relative z-10">{item.label}</span>
                  </button>
                );
              })}
            </div>

            {tab === 'experience' && (
              <div className="space-y-4">
                {internships.map((exp, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="p-6 rounded-2xl bg-white dark:bg-[#0B1913]/90 border border-[#1B4332]/15 dark:border-[#2D6A4F]/50 space-y-3 shadow-card-soft"
                  >
                    <div className="flex items-start justify-between gap-4 border-b border-[#1B4332]/10 dark:border-[#2D6A4F]/40 pb-3">
                      <div>
                        <h4 className="text-base font-bold text-slate-900 dark:text-white">{exp.role}</h4>
                        <p className="text-xs text-[#2D6A4F] dark:text-[#74C69D] font-semibold">{exp.company}</p>
                      </div>
                      <span className="px-2.5 py-1 text-xs font-mono rounded-full bg-[#0B1913] text-[#B7E4C7] border border-[#2D6A4F]/50 shrink-0">
                        {exp.duration}
                      </span>
                    </div>
                    <p className="text-slate-600 dark:text-slate-300 text-xs leading-relaxed">{exp.description}</p>
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {exp.tech.map((t, i) => (
                        <span
                          key={i}
                          className="px-2.5 py-0.5 text-[10px] font-mono rounded-md bg-[#F2F8F4] dark:bg-[#12291F] text-[#1B4332] dark:text-[#B7E4C7] border border-[#1B4332]/20 dark:border-[#2D6A4F]/60"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </motion.div>
                ))}
              </div>
            )}

            {tab === 'education' && (
              <div className="space-y-4">
                {education.map((edu, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="p-6 rounded-2xl bg-white dark:bg-[#0B1913]/90 border border-[#1B4332]/15 dark:border-[#2D6A4F]/50 space-y-2.5 shadow-card-soft"
                  >
                    <div className="flex items-start justify-between gap-4 border-b border-[#1B4332]/10 dark:border-[#2D6A4F]/40 pb-3">
                      <div>
                        <h4 className="text-base font-bold text-slate-900 dark:text-white">{edu.degree}</h4>
                        <p className="text-xs text-[#2D6A4F] dark:text-[#74C69D] font-semibold">{edu.institution}</p>
                      </div>
                      <span className="px-2.5 py-1 text-xs font-mono rounded-full bg-[#0B1913] text-[#B7E4C7] border border-[#2D6A4F]/50 shrink-0">
                        {edu.period}
                      </span>
                    </div>
                    <p className="text-slate-600 dark:text-slate-300 text-xs leading-relaxed">{edu.details}</p>
                  </motion.div>
                ))}
              </div>
            )}

            {tab === 'achievements' && (
              <div className="space-y-4">
                {achievements.map((ach, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="p-6 rounded-2xl bg-white dark:bg-[#0B1913]/90 border border-[#1B4332]/15 dark:border-[#2D6A4F]/50 space-y-2.5 shadow-card-soft"
                  >
                    <div className="flex items-start justify-between gap-4 border-b border-[#1B4332]/10 dark:border-[#2D6A4F]/40 pb-3">
                      <div>
                        <h4 className="text-base font-bold text-slate-900 dark:text-white">{ach.title}</h4>
                        <p className="text-xs text-[#2D6A4F] dark:text-[#74C69D] font-semibold">{ach.organization}</p>
                      </div>
                      <span className="px-2.5 py-1 text-xs font-mono rounded-full bg-[#0B1913] text-[#B7E4C7] border border-[#2D6A4F]/50 shrink-0">
                        {ach.badge}
                      </span>
                    </div>
                    <p className="text-slate-600 dark:text-slate-300 text-xs leading-relaxed">{ach.description}</p>
                  </motion.div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
