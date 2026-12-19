import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ArrowUpRight, Github, CheckCircle2 } from 'lucide-react';
import ProjectVisual from './ProjectVisual';

export default function ProjectModal({ project, theme, onClose }) {
  const isDark = theme === 'dark';

  useEffect(() => {
    if (!project) return;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[70] flex items-center justify-center bg-black/65 p-4 backdrop-blur-md"
        >
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 18, scale: 0.97 }}
            transition={{ type: 'spring', stiffness: 260, damping: 26 }}
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
            className={`relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl border p-6 shadow-2xl sm:p-8 ${
              isDark
                ? 'border-white/15 bg-ink-900 text-washi-100'
                : 'border-black/15 bg-washi-50 text-ink-900'
            }`}
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close project details"
              className={`absolute right-5 top-5 flex h-9 w-9 items-center justify-center rounded-full border transition-colors ${
                isDark
                  ? 'border-white/15 hover:bg-white/10'
                  : 'border-black/15 hover:bg-black/10'
              }`}
            >
              <X className="h-4 w-4" />
            </button>

            <div className="mb-4 flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.18em] text-[var(--fg-muted)]">
              <span>{project.index}</span>
              <span>/</span>
              <span>{project.category}</span>
              <span>·</span>
              <span>{project.year}</span>
            </div>

            <h3
              id="project-modal-title"
              className="font-display pr-10 text-3xl font-semibold tracking-tight sm:text-4xl"
            >
              {project.title}
            </h3>
            <p className="mt-1 text-sm text-[var(--fg-muted)]">
              {project.role} — {project.status}
            </p>

            <div className="mt-6">
              <ProjectVisual type={project.visual} index={project.index} theme={theme} />
            </div>

            <p className="mt-6 text-[15px] leading-relaxed text-[var(--fg-muted)]">
              {project.description}
            </p>

            {project.highlights?.length > 0 && (
              <div className="mt-6 space-y-2.5">
                <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[var(--fg-muted)]">
                  Key Highlights
                </p>
                {project.highlights.map((h) => (
                  <div key={h} className="flex items-start gap-2.5 text-sm">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 opacity-70" />
                    <span>{h}</span>
                  </div>
                ))}
              </div>
            )}

            <div className="mt-6 flex flex-wrap gap-2">
              {project.tech.map((t) => (
                <span
                  key={t}
                  className={`rounded-full border px-3 py-1 font-mono text-[11px] ${
                    isDark
                      ? 'border-white/15 bg-white/5 text-zinc-200'
                      : 'border-black/15 bg-black/5 text-zinc-800'
                  }`}
                >
                  {t}
                </span>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-[var(--border)] pt-6">
              <a
                href={project.demoUrl}
                target="_blank"
                rel="noreferrer"
                className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium transition-transform active:scale-95 ${
                  isDark ? 'bg-washi-100 text-ink-950' : 'bg-ink-900 text-washi-50'
                }`}
              >
                Live Demo <ArrowUpRight className="h-4 w-4" />
              </a>
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] px-5 py-2.5 text-sm font-medium transition-colors hover:bg-current/5"
              >
                <Github className="h-4 w-4" /> Source Code
              </a>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
