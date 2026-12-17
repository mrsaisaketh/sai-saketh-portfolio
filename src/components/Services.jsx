import React from 'react';
import { motion } from 'framer-motion';
import { Layout, Server, Sparkles, ShieldCheck, Cloud, Globe, ArrowUpRight } from 'lucide-react';
import { services } from '../data/portfolioData';
import { scrollToSection } from '../utils/lenis';

const iconMap = { Layout, Server, Sparkles, ShieldCheck, Cloud, Globe };

export default function Services() {
  return (
    <section id="services" className="py-24 relative z-10 bg-white dark:bg-[#0B1711]/35 border-t border-[#1B4332]/10 dark:border-[#2D6A4F]/35">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Editorial Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-[#1B4332]/15 dark:border-[#2D6A4F]/40">
          <div className="space-y-2 max-w-2xl">
            <p className="text-xs font-mono uppercase tracking-[0.2em] text-[#2D6A4F] dark:text-[#74C69D]">
              02 / Engineering Capabilities
            </p>
            <h2 className="text-3xl sm:text-5xl font-black font-display text-slate-900 dark:text-white tracking-tight">
              Systems &amp; Solutions I Build
            </h2>
          </div>
          <p className="text-sm text-slate-600 dark:text-slate-300 max-w-md leading-relaxed">
            End-to-end product execution across web interfaces, APIs, Generative AI, computer vision, and cloud security.
          </p>
        </div>

        {/* Numbered 2-Column Architectural Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 border border-[#1B4332]/15 dark:border-[#2D6A4F]/50 rounded-2xl overflow-hidden bg-white dark:bg-[#0B1913]">
          {services.map((service, idx) => {
            const IconComponent = iconMap[service.icon] || Globe;
            const num = String(idx + 1).padStart(2, '0');
            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3, delay: idx * 0.04 }}
                className="group p-7 sm:p-8 border-b border-[#1B4332]/12 dark:border-[#2D6A4F]/40 md:odd:border-r hover:bg-[#F6FAF7] dark:hover:bg-[#10241B] transition-colors flex flex-col justify-between gap-6"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-lg bg-[#0B1913] border border-[#2D6A4F]/60 flex items-center justify-center text-[#74C69D]">
                        <IconComponent className="w-5 h-5" />
                      </div>
                      <span className="text-xs font-mono text-slate-400 dark:text-slate-500">
                        /{num}
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => scrollToSection('contact')}
                      className="inline-flex items-center gap-1 text-[11px] font-mono uppercase tracking-wider text-[#2D6A4F] dark:text-[#74C69D] opacity-80 group-hover:opacity-100"
                    >
                      <span>Discuss</span>
                      <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                    </button>
                  </div>

                  <div className="space-y-1.5">
                    <h3 className="text-xl font-bold text-slate-900 dark:text-white font-display">
                      {service.title}
                    </h3>
                    <p className="text-slate-600 dark:text-slate-300 text-xs leading-relaxed">
                      {service.description}
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap gap-1.5 pt-2">
                  {service.features.map((f, i) => (
                    <span
                      key={i}
                      className="px-2.5 py-1 text-[10px] font-mono rounded-md bg-[#F2F8F4] dark:bg-[#12291F] text-[#1B4332] dark:text-[#B7E4C7] border border-[#1B4332]/15 dark:border-[#2D6A4F]/50"
                    >
                      {f}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
