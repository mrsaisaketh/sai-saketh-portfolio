import React from 'react';
import { motion } from 'framer-motion';
import { Trophy, Users, CheckCircle2 } from 'lucide-react';
import { achievements } from '../data/portfolioData';

export default function Achievements() {
  return (
    <section id="achievements" className="py-24 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#0B1913] border border-[#2D6A4F]/60 text-xs font-mono text-[#B7E4C7] shadow-sm"
          >
            <Trophy className="w-3.5 h-3.5 text-[#74C69D]" /> RECOGNITIONS &amp; LEADERSHIP
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.08 }}
            className="text-3xl sm:text-5xl font-black font-display text-slate-900 dark:text-white tracking-tight"
          >
            Hackathon Wins &amp;{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#1B4332] via-[#2D6A4F] to-[#40916C] dark:from-[#52B788] dark:to-[#95D5B2]">
              Event Management
            </span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.16 }}
            className="text-slate-600 dark:text-slate-300 text-base leading-relaxed"
          >
            A record of competitive ideathon victories, hackathon participation, and large-scale student leadership.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
          {achievements.map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.35, delay: idx * 0.07 }}
              whileHover={{ y: -5 }}
              className="p-7 rounded-3xl bg-white dark:bg-[#0B1913]/90 border border-[#1B4332]/15 dark:border-[#2D6A4F]/50 backdrop-blur-xl hover:border-[#2D6A4F]/60 transition-all shadow-card-soft hover:shadow-glow-primary flex flex-col justify-between group"
            >
              <div className="space-y-3.5">
                <div className="flex items-center justify-between gap-3">
                  <div className="w-11 h-11 rounded-2xl bg-[#0B1913] border border-[#2D6A4F]/60 flex items-center justify-center text-[#74C69D] group-hover:scale-110 transition-transform">
                    {idx === 0 ? (
                      <Trophy className="w-5 h-5 text-[#95D5B2]" />
                    ) : (
                      <Users className="w-5 h-5 text-[#74C69D]" />
                    )}
                  </div>
                  <span className="px-3 py-1 text-xs font-mono font-bold rounded-full bg-[#0B1913] text-[#B7E4C7] border border-[#2D6A4F]/60">
                    {item.badge}
                  </span>
                </div>
                <div className="space-y-1">
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white font-display group-hover:text-[#1B4332] dark:group-hover:text-[#74C69D] transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-xs text-[#2D6A4F] dark:text-[#74C69D] font-semibold">
                    {item.organization}
                  </p>
                </div>
                <p className="text-slate-600 dark:text-slate-300 text-xs leading-relaxed">
                  {item.description}
                </p>
              </div>
              <div className="pt-4 mt-5 border-t border-[#1B4332]/10 dark:border-[#2D6A4F]/40 flex items-center justify-between text-xs font-mono text-slate-500 dark:text-slate-400">
                <span>YEAR: {item.date}</span>
                <span className="flex items-center gap-1 text-[#1B4332] dark:text-[#74C69D] font-semibold">
                  <CheckCircle2 className="w-3.5 h-3.5" /> VERIFIED
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
