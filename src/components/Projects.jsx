import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Github, FolderGit2, Eye, X } from 'lucide-react';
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

  return (
    <section id="projects" className="py-24 relative z-10 bg-slate-50/80 dark:bg-slate-900/40 border-y border-slate-200/60 dark:border-slate-800/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-14">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-xs font-mono text-[#6366F1] dark:text-indigo-400 shadow-sm"
          >
            <FolderGit2 className="w-3.5 h-3.5" /> FEATURED WORK &amp; PROJECTS
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.08 }}
            className="text-3xl sm:text-5xl font-black font-display text-slate-900 dark:text-white tracking-tight"
          >
            Crafted With Precision &amp;{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#6366F1] to-[#8B5CF6]">
              Modern Architectures
            </span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.16 }}
            className="text-slate-600 dark:text-slate-300 text-base leading-relaxed"
          >
            Explore my core engineering projects spanning AI &amp; Blockchain verification, telemedicine platforms, computer vision, and DevOps systems.
          </motion.p>
        </div>

        <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-12">
          <div className="flex flex-wrap justify-center md:justify-start gap-2">
            {projectCategories.map((c) => {
              const isSelected = cat === c.id;
              return (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => setCat(c.id)}
                  className={`relative px-4 py-2 rounded-full text-xs font-mono uppercase transition-colors ${
                    isSelected
                      ? 'text-white font-bold'
                      : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-800 hover:border-[#6366F1]/40 shadow-sm'
                  }`}
                >
                  {isSelected && (
                    <motion.div
                      layoutId="projectsActiveCategory"
                      className="absolute inset-0 rounded-full bg-gradient-to-r from-[#6366F1] to-[#8B5CF6] shadow-glow-primary"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                  <span className="relative z-10">{c.label}</span>
                </button>
              );
            })}
          </div>

          <search className="relative w-full md:w-72">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
            <input
              type="search"
              aria-label="Search projects or technologies"
              placeholder="Search projects or tech..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="w-full pl-10 pr-9 py-2.5 rounded-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-800 dark:text-slate-100 text-xs placeholder:text-slate-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6366F1] focus:border-[#6366F1] shadow-sm"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                aria-label="Clear search"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 rounded-full text-slate-400 hover:text-slate-700 dark:hover:text-slate-200"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </search>
        </div>

        {filtered.length === 0 ? (
          <div className="p-12 rounded-3xl bg-white dark:bg-slate-900/90 border border-slate-200 dark:border-slate-800 text-center space-y-3">
            <p className="text-sm font-semibold text-slate-800 dark:text-slate-200">
              No projects match "{query}"
            </p>
            <button
              type="button"
              onClick={() => {
                setCat('all');
                setQuery('');
              }}
              className="px-4 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-xs font-mono text-[#6366F1] dark:text-indigo-400 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
            >
              Reset filters
            </button>
          </div>
        ) : (
          <motion.div layout className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <AnimatePresence>
              {filtered.map((project, idx) => (
                <motion.article
                  key={project.id}
                  layout
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.28, delay: idx * 0.05 }}
                  whileHover={{ y: -5 }}
                  className="group relative rounded-3xl bg-white dark:bg-slate-900/90 border border-slate-200 dark:border-slate-800 backdrop-blur-xl overflow-hidden shadow-card-soft hover:border-[#6366F1]/50 hover:shadow-glow-primary transition-all flex flex-col justify-between"
                >
                  <div className="relative aspect-[16/10] overflow-hidden">
                    <img
                      src={project.image}
                      alt={project.title}
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-white dark:from-slate-900 via-transparent to-transparent" />
                    <span className="absolute top-4 left-4 px-3 py-1 text-[10px] font-mono font-semibold rounded-full bg-white/90 dark:bg-slate-900/90 text-[#6366F1] dark:text-indigo-400 border border-[#6366F1]/30 backdrop-blur-md shadow-sm">
                      {project.category.toUpperCase()}
                    </span>
                    <button
                      type="button"
                      onClick={() => setSelected(project)}
                      className="absolute top-4 right-4 p-2 rounded-full bg-white/90 dark:bg-slate-900/90 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700 hover:text-[#6366F1] dark:hover:text-indigo-400 opacity-0 group-hover:opacity-100 focus-visible:opacity-100 transition-opacity shadow-sm"
                      aria-label={`View details for ${project.title}`}
                    >
                      <Eye className="w-4 h-4" />
                    </button>
                  </div>
                  <div className="p-6 sm:p-7 space-y-3.5 flex-1 flex flex-col justify-between">
                    <div className="space-y-1.5">
                      <h3 className="text-xl font-bold text-slate-900 dark:text-white font-display group-hover:text-[#6366F1] dark:group-hover:text-indigo-400 transition-colors">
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
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {project.tech.map((t, i) => (
                        <span
                          key={i}
                          className="px-2.5 py-0.5 text-[10px] font-mono rounded-md bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200/80 dark:border-slate-700"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                    <div className="flex items-center gap-3 pt-3 border-t border-slate-100 dark:border-slate-800">
                      <button
                        type="button"
                        onClick={() => setSelected(project)}
                        className="flex-1 py-2.5 px-3 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-100 font-medium text-xs flex items-center justify-center gap-1.5 transition-colors"
                      >
                        <Eye className="w-3.5 h-3.5 text-[#6366F1] dark:text-indigo-400" /> View Details
                      </button>
                      {project.github && (
                        <a
                          href={project.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="p-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700 transition-colors"
                          aria-label={`${project.title} source code on GitHub`}
                        >
                          <Github className="w-4 h-4" />
                        </a>
                      )}
                    </div>
                  </div>
                </motion.article>
              ))}
            </AnimatePresence>
          </motion.div>
        )}

        <ProjectModal project={selected} onClose={() => setSelected(null)} />
      </div>
    </section>
  );
}
