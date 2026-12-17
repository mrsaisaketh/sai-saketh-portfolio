import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Github, Eye, X, ArrowUpRight } from 'lucide-react';
import { projects, projectCategories } from '../data/portfolioData';
import ProjectModal from './ProjectModal';

export default function Projects() {
  const [cat, setCat] = useState('all');
  const [query, setQuery] = useState('');
  const [selected, setSelected] = useState(null);

  const filtered = projects.filter((p) => {
    const matchCat = cat === 'all' || p.category === cat;
    const q = query.trim().toLowerCase();
    const matchSearch =
      !q ||
      p.title.toLowerCase().includes(q) ||
      p.description.toLowerCase().includes(q) ||
      p.tech.some((t) => t.toLowerCase().includes(q));
    return matchCat && matchSearch;
  });

  const showSpotlight = cat === 'all' && !query.trim() && filtered.length > 0;
  const spotlightProject = showSpotlight ? filtered[0] : null;
  const gridProjects = showSpotlight ? filtered.slice(1) : filtered;

  return (
    <section id="projects" className="py-24 relative z-10 bg-white dark:bg-[#0B1711]/35 border-t border-[#1B4332]/10 dark:border-[#2D6A4F]/35">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Editorial Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-[#1B4332]/15 dark:border-[#2D6A4F]/40">
          <div className="space-y-2 max-w-2xl">
            <p className="text-xs font-mono uppercase tracking-[0.2em] text-[#2D6A4F] dark:text-[#74C69D]">
              04 / Selected Work
            </p>
            <h2 className="text-3xl sm:text-5xl font-black font-display text-slate-900 dark:text-white tracking-tight">
              Case Studies &amp; Engineering Projects
            </h2>
          </div>
          <p className="text-sm text-slate-600 dark:text-slate-300 max-w-md leading-relaxed">
            Production prototypes and builds across AI verification, IoT hardware tracking, computer vision, and full-stack web.
          </p>
        </div>

        {/* Filter & Search Toolbar */}
        <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4">
          <div className="flex flex-wrap gap-1.5">
            {projectCategories.map((c) => {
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
                      layoutId="projectsActiveCategory"
                      className="absolute inset-0 rounded-lg bg-[#1B4332] dark:bg-[#2D6A4F]"
                      transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                    />
                  )}
                  <span className="relative z-10">{c.label}</span>
                </button>
              );
            })}
          </div>

          <search className="relative w-full md:w-72">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#2D6A4F] dark:text-[#74C69D] pointer-events-none" />
            <input
              type="search"
              aria-label="Search projects or technologies"
              placeholder="Filter by name or tech..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="w-full pl-10 pr-9 py-2 rounded-lg bg-[#F6FAF7] dark:bg-[#0B1913] border border-[#1B4332]/20 dark:border-[#2D6A4F]/50 text-slate-800 dark:text-slate-100 text-xs placeholder:text-slate-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1B4332]"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                aria-label="Clear search"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 rounded text-slate-400 hover:text-[#1B4332]"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </search>
        </div>

        {filtered.length === 0 ? (
          <div className="p-12 rounded-2xl bg-[#F6FAF7] dark:bg-[#0B1913] border border-[#1B4332]/15 dark:border-[#2D6A4F]/50 text-center space-y-3">
            <p className="text-sm font-semibold text-slate-800 dark:text-slate-200">
              No projects match &quot;{query}&quot;
            </p>
            <button
              type="button"
              onClick={() => {
                setCat('all');
                setQuery('');
              }}
              className="px-4 py-2 rounded-lg bg-[#0B1913] text-xs font-mono text-[#B7E4C7] hover:bg-[#1B4332] transition-colors"
            >
              Reset filters
            </button>
          </div>
        ) : (
          <div className="space-y-8">
            {/* Spotlight Lead Project */}
            {spotlightProject && (
              <motion.article
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="group grid grid-cols-1 lg:grid-cols-12 rounded-2xl overflow-hidden border border-[#1B4332]/20 dark:border-[#2D6A4F]/60 bg-[#0B1913] text-[#E8F5EE] shadow-xl"
              >
                <div className="lg:col-span-6 relative min-h-[260px] lg:min-h-[340px] overflow-hidden">
                  <img
                    src={spotlightProject.image}
                    alt={spotlightProject.title}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent to-[#0B1913]/60 hidden lg:block" />
                  <span className="absolute top-4 left-4 px-3 py-1 text-[10px] font-mono font-bold rounded-md bg-[#0B1913]/90 text-[#95D5B2] border border-[#2D6A4F]/60">
                    FEATURED · 01
                  </span>
                </div>

                <div className="lg:col-span-6 p-7 sm:p-9 flex flex-col justify-between gap-6">
                  <div className="space-y-3">
                    <span className="text-[11px] font-mono uppercase tracking-widest text-[#74C69D]">
                      {spotlightProject.category}
                    </span>
                    <h3 className="text-2xl sm:text-3xl font-black font-display text-white">
                      <button
                        type="button"
                        onClick={() => setSelected(spotlightProject)}
                        className="text-left hover:text-[#95D5B2] transition-colors"
                      >
                        {spotlightProject.title}
                      </button>
                    </h3>
                    <p className="text-xs sm:text-sm text-[#B7E4C7]/85 leading-relaxed">
                      {spotlightProject.description}
                    </p>
                    <div className="flex flex-wrap gap-1.5 pt-2">
                      {spotlightProject.tech.map((t, i) => (
                        <span
                          key={i}
                          className="px-2.5 py-0.5 text-[10px] font-mono rounded bg-[#12291F] text-[#D8F3DC] border border-[#2D6A4F]/60"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="flex items-center gap-3 pt-4 border-t border-[#2D6A4F]/40">
                    <button
                      type="button"
                      onClick={() => setSelected(spotlightProject)}
                      className="px-5 py-2.5 rounded-lg bg-[#2D6A4F] hover:bg-[#40916C] text-white font-semibold text-xs inline-flex items-center gap-1.5 transition-colors"
                    >
                      <Eye className="w-3.5 h-3.5" /> Read Case Study
                    </button>
                    {spotlightProject.github && (
                      <a
                        href={spotlightProject.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-4 py-2.5 rounded-lg bg-[#12291F] border border-[#2D6A4F]/60 text-[#D8F3DC] hover:text-white text-xs font-mono inline-flex items-center gap-1.5 transition-colors"
                      >
                        <Github className="w-3.5 h-3.5" /> Source
                      </a>
                    )}
                  </div>
                </div>
              </motion.article>
            )}

            {/* Remaining Architectural Project Grid */}
            <motion.div layout className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <AnimatePresence>
                {gridProjects.map((project, idx) => {
                  const displayIndex = String(showSpotlight ? idx + 2 : idx + 1).padStart(2, '0');
                  return (
                    <motion.article
                      key={project.id}
                      layout
                      initial={{ opacity: 0, y: 16 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.96 }}
                      transition={{ duration: 0.22 }}
                      className="group rounded-2xl bg-white dark:bg-[#0B1913] border border-[#1B4332]/15 dark:border-[#2D6A4F]/50 overflow-hidden hover:border-[#1B4332] dark:hover:border-[#52B788] transition-colors flex flex-col justify-between"
                    >
                      <div className="relative aspect-[16/9] overflow-hidden border-b border-[#1B4332]/10 dark:border-[#2D6A4F]/40">
                        <img
                          src={project.image}
                          alt={project.title}
                          loading="lazy"
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                        <span className="absolute top-3.5 left-3.5 px-2.5 py-1 text-[10px] font-mono font-bold rounded-md bg-[#0B1913]/90 text-[#B7E4C7] border border-[#2D6A4F]/60">
                          {displayIndex} · {project.category.toUpperCase()}
                        </span>
                      </div>

                      <div className="p-6 space-y-4 flex-1 flex flex-col justify-between">
                        <div className="space-y-2">
                          <h3 className="text-lg font-bold text-slate-900 dark:text-white font-display group-hover:text-[#1B4332] dark:group-hover:text-[#74C69D] transition-colors">
                            <button
                              type="button"
                              onClick={() => setSelected(project)}
                              className="text-left focus-visible:outline-none focus-visible:underline"
                            >
                              {project.title}
                            </button>
                          </h3>
                          <p className="text-slate-600 dark:text-slate-300 text-xs leading-relaxed line-clamp-2">
                            {project.shortDescription}
                          </p>
                        </div>

                        <div className="flex flex-wrap gap-1.5">
                          {project.tech.map((t, i) => (
                            <span
                              key={i}
                              className="px-2 py-0.5 text-[10px] font-mono rounded bg-[#F2F8F4] dark:bg-[#12291F] text-[#1B4332] dark:text-[#B7E4C7] border border-[#1B4332]/15 dark:border-[#2D6A4F]/50"
                            >
                              {t}
                            </span>
                          ))}
                        </div>

                        <div className="flex items-center justify-between pt-3 border-t border-[#1B4332]/10 dark:border-[#2D6A4F]/40">
                          <button
                            type="button"
                            onClick={() => setSelected(project)}
                            className="inline-flex items-center gap-1.5 text-xs font-mono font-semibold text-[#1B4332] dark:text-[#74C69D] hover:underline"
                          >
                            <span>View Details</span>
                            <ArrowUpRight className="w-3.5 h-3.5" />
                          </button>
                          {project.github && (
                            <a
                              href={project.github}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="p-2 rounded-lg bg-[#0B1913] text-[#D8F3DC] hover:text-white border border-[#2D6A4F]/50 transition-colors"
                              aria-label={`${project.title} source code on GitHub`}
                            >
                              <Github className="w-4 h-4" />
                            </a>
                          )}
                        </div>
                      </div>
                    </motion.article>
                  );
                })}
              </AnimatePresence>
            </motion.div>
          </div>
        )}

        <ProjectModal project={selected} onClose={() => setSelected(null)} />
      </div>
    </section>
  );
}
