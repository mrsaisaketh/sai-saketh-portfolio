import React from 'react';
import { motion } from 'framer-motion';
import { Layout, Server, Sparkles, ShieldCheck, Cloud, Globe, CheckCircle2, ArrowRight } from 'lucide-react';
import { services } from '../data/portfolioData';
import { scrollToSection } from '../utils/lenis';

const iconMap = { Layout, Server, Sparkles, ShieldCheck, Cloud, Globe };

export default function Services() {
  return (
    <section id="services" className="py-24 relative z-10 bg-white dark:bg-[#0B1711]/40 border-y border-[#1B4332]/10 dark:border-[#2D6A4F]/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#0B1913] border border-[#2D6A4F]/60 text-xs font-mono text-[#B7E4C7] shadow-sm"
          >
            <Sparkles className="w-3.5 h-3.5 text-[#74C69D]" /> SPECIALIZED SERVICES
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.08 }}
            className="text-3xl sm:text-5xl font-black font-display text-slate-900 dark:text-white tracking-tight"
          >
            High-Performance Solutions I{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#1B4332] via-[#2D6A4F] to-[#40916C] dark:from-[#52B788] dark:to-[#95D5B2]">
              Engineer &amp; Deliver
            </span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.16 }}
            className="text-slate-600 dark:text-slate-300 text-base leading-relaxed"
          >
            From web client interfaces to AI model integrations and anti-fraud blockchain security architecture.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {services.map((service, idx) => {
            const IconComponent = iconMap[service.icon] || Globe;
            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.35, delay: idx * 0.06 }}
                whileHover={{ y: -5 }}
                className="group relative p-7 sm:p-8 rounded-3xl bg-white dark:bg-[#0B1913]/90 border border-[#1B4332]/15 dark:border-[#2D6A4F]/50 backdrop-blur-xl hover:border-[#2D6A4F]/60 transition-all shadow-card-soft hover:shadow-glow-primary flex flex-col justify-between"
              >
                <div className="space-y-5">
                  <div className="w-12 h-12 rounded-2xl bg-[#0B1913] border border-[#2D6A4F]/60 flex items-center justify-center text-[#74C69D] group-hover:scale-110 transition-transform shadow-sm">
                    <IconComponent className="w-6 h-6" />
                  </div>
                  <div className="space-y-2">
                    <h3 className="text-lg font-bold text-slate-900 dark:text-white group-hover:text-[#1B4332] dark:group-hover:text-[#74C69D] transition-colors">
                      {service.title}
                    </h3>
                    <p className="text-slate-600 dark:text-slate-300 text-xs leading-relaxed">
                      {service.description}
                    </p>
                  </div>
                  <ul className="space-y-2 pt-3 border-t border-[#1B4332]/10 dark:border-[#2D6A4F]/40">
                    {service.features.map((f, i) => (
                      <li key={i} className="flex items-center gap-2 text-xs text-slate-700 dark:text-slate-300">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#2D6A4F] dark:text-[#74C69D] shrink-0" />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={() => scrollToSection('contact')}
                  className="w-full pt-4 mt-5 border-t border-[#1B4332]/10 dark:border-[#2D6A4F]/40 flex items-center justify-between text-xs font-mono text-slate-500 dark:text-slate-400 group-hover:text-[#1B4332] dark:group-hover:text-[#74C69D] transition-colors"
                >
                  <span>DISCUSS PROJECT</span>
                  <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
                </button>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
