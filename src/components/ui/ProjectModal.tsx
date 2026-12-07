import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ExternalLink, Github, CheckCircle2, Cpu, AlertCircle } from 'lucide-react';
import { Project } from '../../types';
import { ProjectMockup } from '../sections/ProjectMockup';

interface ProjectModalProps {
  project: Project | null;
  isOpen: boolean;
  onClose: () => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({ project, isOpen, onClose }) => {
  if (!project) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 md:p-10">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="fixed inset-0 bg-slate-900/50 dark:bg-black/80 backdrop-blur-md"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 16 }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto overscroll-contain rounded-2xl bg-[#FFFFFF] dark:bg-[#0e0f13] border border-[#E2E8F0] dark:border-white/10 p-4 sm:p-6 md:p-8 shadow-2xl text-[#0F172A] dark:text-white"
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-3 pb-5 sm:pb-6 border-b border-[#E2E8F0] dark:border-white/10">
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-mono text-xs uppercase tracking-widest text-[#059669] dark:text-[#10b981] px-2.5 py-1 rounded bg-[#059669]/10 dark:bg-[#10b981]/10 border border-[#059669]/20 dark:border-[#10b981]/20">
                    Project {project.number}
                  </span>
                  <span className="text-xs font-mono uppercase tracking-wider text-[#475569] dark:text-zinc-400">
                    {project.category}
                  </span>
                  {project.organization && (
                    <span className="text-xs font-mono text-cyan-700 dark:text-cyan-400 bg-cyan-50 dark:bg-cyan-950/40 border border-cyan-200 dark:border-cyan-500/20 px-2 py-0.5 rounded">
                      {project.organization}
                    </span>
                  )}
                </div>
                <h3 className="text-xl sm:text-2xl md:text-3xl font-bold tracking-tight mt-3 text-[#0F172A] dark:text-white">
                  {project.name}
                </h3>
                {project.tagline && (
                  <p className="mt-1 text-xs font-mono text-[#475569] dark:text-zinc-400">
                    {project.tagline}
                  </p>
                )}
              </div>

              <button
                onClick={onClose}
                aria-label="Close modal"
                className="p-2 rounded-lg text-[#475569] dark:text-zinc-400 hover:text-[#0F172A] dark:hover:text-white hover:bg-[#F8FAFC] dark:hover:bg-white/5 transition-colors shrink-0"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* In-Development / Concept Callout if applicable */}
            {project.isConcept && (
              <div className="mt-6 flex items-start gap-3 p-4 rounded-xl bg-amber-50 dark:bg-amber-500/10 border border-amber-200 dark:border-amber-500/20 text-amber-900 dark:text-amber-200 text-sm">
                <AlertCircle className="w-5 h-5 shrink-0 mt-0.5 text-amber-600 dark:text-amber-400" />
                <div>
                  <span className="font-semibold">{project.conceptNote || 'Concept Phase'}</span>
                  <p className="mt-1 text-xs text-amber-700 dark:text-amber-300/80">
                    This project represents an innovative architecture prototype currently under conceptual design and development.
                  </p>
                </div>
              </div>
            )}

            {/* 2-Column Content: Website Screenshot/Preview (Left) + Description & Highlights (Right) */}
            {project.architectureViews && project.architectureViews.length > 0 ? (
              <div className="mt-6 space-y-8">
                {project.architectureViews.map((view, viewIdx) => (
                  <div
                    key={viewIdx}
                    className={`grid grid-cols-1 md:grid-cols-12 gap-6 items-start ${
                      viewIdx > 0 ? 'pt-8 border-t border-[#E2E8F0] dark:border-white/[0.06]' : ''
                    }`}
                  >
                    {/* Left Column: Rounded, Bordered Website Screenshot */}
                    <div className="md:col-span-6">
                      <div className="rounded-xl border border-[#E2E8F0] dark:border-white/10 bg-[#F8FAFC] dark:bg-[#0a0b0f] overflow-hidden shadow-sm dark:shadow-lg">
                        <img
                          src={view.screenshotUrl}
                          alt={`${project.name} - ${view.title}`}
                          className="w-full h-auto object-cover block"
                        />
                      </div>
                    </div>

                    {/* Right Column: Section Title, Description & Highlight Bullets */}
                    <div className="md:col-span-6 space-y-4">
                      <div>
                        <h4 className="text-xs uppercase font-mono tracking-wider text-[#059669] dark:text-[#10b981] font-semibold mb-2 flex items-center gap-2">
                          <CheckCircle2 className="w-4 h-4 text-[#059669] dark:text-[#10b981]" />
                          {view.title}
                        </h4>
                        <p className="text-[#475569] dark:text-zinc-300 leading-relaxed text-sm">
                          {view.description}
                        </p>
                      </div>

                      {view.highlights.length > 0 && (
                        <ul className="space-y-2">
                          {view.highlights.map((highlight, idx) => (
                            <li
                              key={idx}
                              className="flex items-start gap-2.5 text-[13px] text-[#475569] dark:text-zinc-300 leading-snug"
                            >
                              <span className="w-1.5 h-1.5 rounded-full bg-[#059669] dark:bg-[#10b981] mt-1.5 shrink-0" />
                              <span>{highlight}</span>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="mt-6 grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
                {/* Left Column: Rounded, Bordered Website Preview */}
                <div className="md:col-span-6">
                  <div className="rounded-xl border border-[#E2E8F0] dark:border-white/10 bg-[#F8FAFC] dark:bg-[#0a0b0f] overflow-hidden shadow-sm dark:shadow-lg">
                    {project.screenshotUrl ? (
                      <img
                        src={project.screenshotUrl}
                        alt={`${project.name} website screenshot`}
                        className="w-full h-auto object-cover block"
                      />
                    ) : (
                      <ProjectMockup type={project.previewType} title={project.name} />
                    )}
                  </div>
                </div>

                {/* Right Column: Concise Description + 3-4 Key Highlight Bullets */}
                <div className="md:col-span-6 space-y-5">
                  <div>
                    <h4 className="text-xs uppercase font-mono tracking-wider text-[#475569] dark:text-zinc-400 mb-2">
                      Overview &amp; Architecture
                    </h4>
                    <p className="text-[#475569] dark:text-zinc-300 leading-relaxed text-sm">
                      {project.detailedDescription}
                    </p>
                  </div>

                  {(project.keyFeatures?.length || project.architectureHighlights?.length) ? (
                    <div>
                      <h4 className="text-xs uppercase font-mono tracking-wider text-[#475569] dark:text-zinc-400 mb-3 flex items-center gap-2">
                        <CheckCircle2 className="w-4 h-4 text-[#059669] dark:text-[#10b981]" />
                        Key Highlights
                      </h4>
                      <ul className="space-y-2.5">
                        {(project.keyFeatures ?? project.architectureHighlights ?? [])
                          .slice(0, 4)
                          .map((highlight, idx) => (
                            <li
                              key={idx}
                              className="flex items-start gap-2.5 text-sm text-[#475569] dark:text-zinc-300 leading-snug"
                            >
                              <span className="w-1.5 h-1.5 rounded-full bg-[#059669] dark:bg-[#10b981] mt-2 shrink-0" />
                              <span>{highlight}</span>
                            </li>
                          ))}
                      </ul>
                    </div>
                  ) : null}
                </div>
              </div>
            )}

            {/* Tech Stack */}
            <div className="mt-6">
              <h4 className="text-xs uppercase font-mono tracking-wider text-[#475569] dark:text-zinc-400 mb-3 flex items-center gap-2">
                <Cpu className="w-4 h-4 text-[#475569] dark:text-zinc-400" />
                Technology Stack
              </h4>
              <div className="flex flex-wrap gap-2">
                {project.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="font-mono text-xs px-3 py-1.5 rounded-md bg-[#F8FAFC] dark:bg-white/[0.05] border border-[#E2E8F0] dark:border-white/10 text-[#0F172A] dark:text-zinc-200"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* Actions */}
            <div className="mt-8 pt-6 border-t border-[#E2E8F0] dark:border-white/10 flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#F8FAFC] dark:bg-white/5 border border-[#E2E8F0] dark:border-white/10 text-xs font-mono text-[#0F172A] dark:text-zinc-200 hover:bg-[#F1F5F9] dark:hover:bg-white/10 hover:border-[#059669]/40 dark:hover:border-white/20 transition-colors"
                  >
                    <Github className="w-4 h-4" />
                    Source Code
                  </a>
                )}
                {project.demoUrl && (
                  <a
                    href={project.demoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#059669] dark:bg-white text-white dark:text-black hover:bg-[#047857] dark:hover:bg-zinc-200 text-xs font-semibold transition-colors shadow-sm"
                  >
                    <ExternalLink className="w-4 h-4" />
                    Live Preview
                  </a>
                )}
                {project.isEnterprise && (
                  <span className="text-xs font-mono text-[#64748B] dark:text-zinc-400 italic">
                    Proprietary internal platform · Azentra Technologies
                  </span>
                )}
              </div>

              <button
                onClick={onClose}
                className="px-4 py-2 rounded-lg text-xs font-mono text-[#475569] dark:text-zinc-400 hover:text-[#0F172A] dark:hover:text-white transition-colors"
              >
                Close Window
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
