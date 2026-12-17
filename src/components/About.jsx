import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Briefcase, GraduationCap, Trophy } from 'lucide-react';
import { stats, internships, education, achievements } from '../data/portfolioData';
import { usePortfolio } from '../context/PortfolioContext';

const tabs = [
  { id: 'experience', label: 'Internships', icon: Briefcase },
  { id: 'education', label: 'Education', icon: GraduationCap },
  { id: 'achievements', label: 'Recognitions', icon: Trophy },
];

export default function About() {
  const [tab, setTab] = useState('experience');
  const { profile } = usePortfolio();

  return (
    <section id="about" className="py-24 relative z-10 border-t border-[#1B4332]/10 dark:border-[#2D6A4F]/35">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
        {/* Editorial Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-[#1B4332]/15 dark:border-[#2D6A4F]/40">
          <div className="space-y-2 max-w-2xl">
            <p className="text-xs font-mono uppercase tracking-[0.2em] text-[#2D6A4F] dark:text-[#74C69D]">
              01 / Background &amp; Experience
            </p>
            <h2 className="text-3xl sm:text-5xl font-black font-display text-slate-900 dark:text-white tracking-tight">
              Engineering With Purpose &amp; Clarity
            </h2>
          </div>
          <p className="text-sm text-slate-600 dark:text-slate-300 max-w-md leading-relaxed">
            Academic foundation, industry internships, and technical leadership across hackathons and student communities.
          </p>
        </div>

        {/* Architectural Metric Strip */}
        <div className="grid grid-cols-2 lg:grid-cols-4 border border-[#1B4332]/15 dark:border-[#2D6A4F]/45 rounded-2xl divide-y lg:divide-y-0 lg:divide-x divide-[#1B4332]/15 dark:divide-[#2D6A4F]/45 bg-white dark:bg-[#0B1913]/90 overflow-hidden">
          {stats.map((s) => (
            <div key={s.label} className="p-6 sm:p-7 space-y-1">
              <p className="text-3xl sm:text-4xl font-black font-display text-slate-900 dark:text-white">
                {s.value}
                <span className="text-lg text-[#2D6A4F] dark:text-[#74C69D]">{s.suffix || ''}</span>
              </p>
              <p className="text-[11px] font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400">
                {s.label}
              </p>
            </div>
          ))}
        </div>

        {/* Split Profile + Timeline */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left Profile Spec Card */}
          <div className="lg:col-span-5">
            <div className="p-7 sm:p-8 rounded-2xl bg-[#F6FAF7] dark:bg-[#0B1913] border border-[#1B4332]/15 dark:border-[#2D6A4F]/50 space-y-6">
              {profile.profilePhotoUrl && (
                <div className="flex items-center gap-4 pb-5 border-b border-[#1B4332]/15 dark:border-[#2D6A4F]/40">
                  <img
                    src={profile.profilePhotoUrl}
                    alt={profile.fullName}
                    className="w-20 h-20 rounded-xl object-cover border-2 border-[#2D6A4F]/70 shadow-sm shrink-0"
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

              <div className="space-y-3">
                <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-[#1B4332] dark:text-[#74C69D]">
                  Personal Overview
                </h3>
                <p className="text-slate-700 dark:text-slate-300 text-sm leading-relaxed">
                  {profile.aboutDetailed}
                </p>
              </div>

              <dl className="space-y-3 pt-4 border-t border-[#1B4332]/15 dark:border-[#2D6A4F]/40 text-xs">
                <div className="flex items-center justify-between gap-4">
                  <dt className="text-slate-500 dark:text-slate-400 font-mono">Location</dt>
                  <dd className="text-slate-900 dark:text-slate-100 font-medium text-right">{profile.location}</dd>
                </div>
                <div className="flex items-center justify-between gap-4">
                  <dt className="text-slate-500 dark:text-slate-400 font-mono">Degree</dt>
                  <dd className="text-slate-900 dark:text-slate-100 font-medium">B.Tech CSE (2023–2027)</dd>
                </div>
                <div className="flex items-center justify-between gap-4">
                  <dt className="text-slate-500 dark:text-slate-400 font-mono">Institution</dt>
                  <dd className="text-slate-900 dark:text-slate-100 font-medium">NSRIT</dd>
                </div>
              </dl>
            </div>
          </div>

          {/* Right Tabbed Timeline */}
          <div className="lg:col-span-7 space-y-6">
            <div
              role="tablist"
              aria-label="Background details"
              className="inline-flex flex-wrap gap-1.5 p-1.5 rounded-xl bg-[#F2F8F4] dark:bg-[#0B1913] border border-[#1B4332]/15 dark:border-[#2D6A4F]/50 w-full sm:w-auto"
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
                    className={`relative flex-1 sm:flex-initial px-4 py-2.5 rounded-lg text-xs font-mono uppercase transition-colors flex items-center justify-center gap-1.5 ${
                      activeTab
                        ? 'text-white font-bold'
                        : 'text-slate-600 dark:text-slate-300 hover:text-[#1B4332] dark:hover:text-[#74C69D]'
                    }`}
                  >
                    {activeTab && (
                      <motion.div
                        layoutId="aboutActiveTab"
                        className="absolute inset-0 rounded-lg bg-[#1B4332] dark:bg-[#2D6A4F]"
                        transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                      />
                    )}
                    <Icon className="w-3.5 h-3.5 relative z-10" />
                    <span className="relative z-10">{item.label}</span>
                  </button>
                );
              })}
            </div>

            {tab === 'experience' && (
              <div className="relative pl-6 border-l-2 border-[#1B4332]/20 dark:border-[#2D6A4F]/60 space-y-6">
                {internships.map((exp, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="relative p-6 rounded-2xl bg-white dark:bg-[#0B1913] border border-[#1B4332]/15 dark:border-[#2D6A4F]/50 space-y-3"
                  >
                    <span className="absolute -left-[31px] top-7 w-3 h-3 rounded-full bg-[#1B4332] dark:bg-[#52B788] ring-4 ring-white dark:ring-[#07110C]" />
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <div>
                        <h4 className="text-base font-bold text-slate-900 dark:text-white">{exp.role}</h4>
                        <p className="text-xs text-[#2D6A4F] dark:text-[#74C69D] font-semibold">{exp.company}</p>
                      </div>
                      <span className="px-2.5 py-1 text-[11px] font-mono rounded-md bg-[#0B1913] text-[#B7E4C7] border border-[#2D6A4F]/50 shrink-0">
                        {exp.duration}
                      </span>
                    </div>
                    <p className="text-slate-600 dark:text-slate-300 text-xs leading-relaxed">{exp.description}</p>
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {exp.tech.map((t, i) => (
                        <span
                          key={i}
                          className="px-2 py-0.5 text-[10px] font-mono rounded bg-[#F2F8F4] dark:bg-[#12291F] text-[#1B4332] dark:text-[#B7E4C7] border border-[#1B4332]/15 dark:border-[#2D6A4F]/50"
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
              <div className="relative pl-6 border-l-2 border-[#1B4332]/20 dark:border-[#2D6A4F]/60 space-y-6">
                {education.map((edu, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="relative p-6 rounded-2xl bg-white dark:bg-[#0B1913] border border-[#1B4332]/15 dark:border-[#2D6A4F]/50 space-y-2"
                  >
                    <span className="absolute -left-[31px] top-7 w-3 h-3 rounded-full bg-[#1B4332] dark:bg-[#52B788] ring-4 ring-white dark:ring-[#07110C]" />
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <div>
                        <h4 className="text-base font-bold text-slate-900 dark:text-white">{edu.degree}</h4>
                        <p className="text-xs text-[#2D6A4F] dark:text-[#74C69D] font-semibold">{edu.institution}</p>
                      </div>
                      <span className="px-2.5 py-1 text-[11px] font-mono rounded-md bg-[#0B1913] text-[#B7E4C7] border border-[#2D6A4F]/50 shrink-0">
                        {edu.period}
                      </span>
                    </div>
                    <p className="text-slate-600 dark:text-slate-300 text-xs leading-relaxed">{edu.details}</p>
                  </motion.div>
                ))}
              </div>
            )}

            {tab === 'achievements' && (
              <div className="relative pl-6 border-l-2 border-[#1B4332]/20 dark:border-[#2D6A4F]/60 space-y-6">
                {achievements.map((ach, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="relative p-6 rounded-2xl bg-white dark:bg-[#0B1913] border border-[#1B4332]/15 dark:border-[#2D6A4F]/50 space-y-2"
                  >
                    <span className="absolute -left-[31px] top-7 w-3 h-3 rounded-full bg-[#1B4332] dark:bg-[#52B788] ring-4 ring-white dark:ring-[#07110C]" />
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <div>
                        <h4 className="text-base font-bold text-slate-900 dark:text-white">{ach.title}</h4>
                        <p className="text-xs text-[#2D6A4F] dark:text-[#74C69D] font-semibold">{ach.organization}</p>
                      </div>
                      <span className="px-2.5 py-1 text-[11px] font-mono rounded-md bg-[#0B1913] text-[#B7E4C7] border border-[#2D6A4F]/50 shrink-0">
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
