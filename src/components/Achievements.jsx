import React from 'react';
import { motion } from 'framer-motion';
import { Trophy, Users, CheckCircle2 } from 'lucide-react';
import { achievements } from '../data/portfolioData';

export default function Achievements() {
  return (
    <section id="achievements" className="py-24 relative z-10 border-t border-[#1B4332]/10 dark:border-[#2D6A4F]/35">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Editorial Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-[#1B4332]/15 dark:border-[#2D6A4F]/40">
          <div className="space-y-2 max-w-2xl">
            <p className="text-xs font-mono uppercase tracking-[0.2em] text-[#2D6A4F] dark:text-[#74C69D]">
              05 / Honors &amp; Leadership
            </p>
            <h2 className="text-3xl sm:text-5xl font-black font-display text-slate-900 dark:text-white tracking-tight">
              Hackathon Wins &amp; Community Impact
            </h2>
          </div>
          <p className="text-sm text-slate-600 dark:text-slate-300 max-w-md leading-relaxed">
            Competitive problem-solving milestones and large-scale student event coordination.
          </p>
        </div>

        {/* 2x2 Ledger Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 border border-[#1B4332]/15 dark:border-[#2D6A4F]/50 rounded-2xl overflow-hidden bg-white dark:bg-[#0B1913]">
          {achievements.map((item, idx) => {
            const num = String(idx + 1).padStart(2, '0');
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3, delay: idx * 0.05 }}
                className="p-7 sm:p-8 border-b border-[#1B4332]/12 dark:border-[#2D6A4F]/40 md:odd:border-r hover:bg-[#F6FAF7] dark:hover:bg-[#10241B] transition-colors flex flex-col justify-between gap-5"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <span className="text-2xl font-black font-display text-[#1B4332]/25 dark:text-[#74C69D]/30">
                        {num}
                      </span>
                      <span className="px-2.5 py-1 text-[11px] font-mono font-bold rounded-md bg-[#0B1913] text-[#B7E4C7] border border-[#2D6A4F]/60">
                        {item.badge}
                      </span>
                    </div>
                    <div className="w-9 h-9 rounded-lg bg-[#F2F8F4] dark:bg-[#12291F] border border-[#1B4332]/15 dark:border-[#2D6A4F]/50 flex items-center justify-center text-[#1B4332] dark:text-[#74C69D]">
                      {idx === 0 ? <Trophy className="w-4 h-4" /> : <Users className="w-4 h-4" />}
                    </div>
                  </div>

                  <div className="space-y-1">
                    <h3 className="text-lg font-bold text-slate-900 dark:text-white font-display">
                      {item.title}
                    </h3>
                    <p className="text-xs font-mono text-[#2D6A4F] dark:text-[#74C69D]">
                      {item.organization}
                    </p>
                  </div>

                  <p className="text-slate-600 dark:text-slate-300 text-xs leading-relaxed">
                    {item.description}
                  </p>
                </div>

                <div className="pt-3 border-t border-[#1B4332]/10 dark:border-[#2D6A4F]/40 flex items-center justify-between text-[11px] font-mono text-slate-500 dark:text-slate-400">
                  <span>{item.date}</span>
                  <span className="inline-flex items-center gap-1 text-[#1B4332] dark:text-[#74C69D] font-semibold">
                    <CheckCircle2 className="w-3.5 h-3.5" /> Verified
                  </span>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
