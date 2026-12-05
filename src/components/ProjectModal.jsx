import React, { useEffect, useRef } from 'react';
import { X, Github, CheckCircle2, Sparkles, Code } from 'lucide-react';

export default function ProjectModal({ project, onClose }) {
  const dialogRef = useRef(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (project && !dialog.open) {
      dialog.showModal();
    } else if (!project && dialog.open) {
      dialog.close();
    }
  }, [project]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog || 'closedBy' in HTMLDialogElement.prototype) return undefined;

    const isOutside = (e) => {
      const rect = dialog.getBoundingClientRect();
      return (
        e.clientX < rect.left ||
        e.clientX > rect.right ||
        e.clientY < rect.top ||
        e.clientY > rect.bottom
      );
    };

    let pressedOutside = false;
    const onPointerDown = (e) => {
      pressedOutside = isOutside(e);
    };
    const onPointerUp = (e) => {
      if (pressedOutside && isOutside(e)) {
        dialog.close();
      }
      pressedOutside = false;
    };

    dialog.addEventListener('pointerdown', onPointerDown);
    dialog.addEventListener('pointerup', onPointerUp);
    return () => {
      dialog.removeEventListener('pointerdown', onPointerDown);
      dialog.removeEventListener('pointerup', onPointerUp);
    };
  }, []);

  const handleClose = () => {
    if (dialogRef.current) {
      dialogRef.current.returnValue = '';
    }
    onClose();
  };

  return (
    <dialog
      ref={dialogRef}
      closedby="any"
      aria-labelledby="project-modal-title"
      onClose={handleClose}
      data-lenis-prevent
      className="w-[calc(100%-2rem)] max-w-3xl max-h-[90vh] m-auto p-0 rounded-3xl bg-white dark:bg-[#0B1913] border border-[#1B4332]/20 dark:border-[#2D6A4F]/60 shadow-2xl text-slate-900 dark:text-slate-100 overflow-y-auto"
    >
      {project && (
        <div className="relative">
          <button
            type="button"
            autoFocus
            onClick={() => dialogRef.current?.close()}
            aria-label="Close project details"
            className="absolute top-4 right-4 z-20 p-2 rounded-full bg-[#0B1913]/90 text-[#D8F3DC] hover:text-white border border-[#2D6A4F]/60 shadow-sm"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="relative h-60 sm:h-72 w-full overflow-hidden">
            <img src={project.image} alt={project.title} className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-white dark:from-[#0B1913] via-white/25 dark:via-[#0B1913]/40 to-transparent" />
            <div className="absolute bottom-4 left-6 right-6">
              <span className="px-3 py-1 text-xs font-mono font-semibold rounded-full bg-[#0B1913] text-[#B7E4C7] border border-[#2D6A4F]/60 inline-block mb-2">
                {project.category.toUpperCase()}
              </span>
              <h1 id="project-modal-title" className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white font-display">
                {project.title}
              </h1>
            </div>
          </div>

          <div className="p-6 sm:p-8 space-y-6">
            <p className="text-slate-600 dark:text-slate-300 text-sm leading-relaxed">
              {project.description}
            </p>

            {project.highlights && (
              <div>
                <h2 className="text-xs font-semibold text-[#1B4332] dark:text-[#74C69D] uppercase tracking-wider mb-2.5 flex items-center gap-1.5">
                  <Sparkles className="w-4 h-4 text-[#2D6A4F] dark:text-[#52B788]" /> Key Innovations
                </h2>
                <ul className="space-y-2">
                  {project.highlights.map((h, i) => (
                    <li key={i} className="flex items-start gap-2.5 text-slate-700 dark:text-slate-300 text-xs leading-relaxed">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#1B4332] dark:text-[#74C69D] shrink-0 mt-0.5" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div>
              <h2 className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-2.5 flex items-center gap-1.5">
                <Code className="w-4 h-4 text-[#1B4332] dark:text-[#74C69D]" /> Tech Stack
              </h2>
              <div className="flex flex-wrap gap-1.5">
                {project.tech.map((t, i) => (
                  <span
                    key={i}
                    className="px-2.5 py-1 text-xs font-medium rounded-lg bg-[#F2F8F4] dark:bg-[#12291F] text-[#1B4332] dark:text-[#B7E4C7] border border-[#1B4332]/20 dark:border-[#2D6A4F]/60"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>

            {project.github && (
              <div className="flex flex-wrap gap-3 pt-4 border-t border-[#1B4332]/15 dark:border-[#2D6A4F]/40">
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-gradient-to-r from-[#1B4332] to-[#2D6A4F] text-white font-semibold text-xs shadow-glow-primary hover:opacity-95 transition-opacity"
                >
                  <Github className="w-4 h-4" /> View Source Code on GitHub
                </a>
              </div>
            )}
          </div>
        </div>
      )}
    </dialog>
  );
}
