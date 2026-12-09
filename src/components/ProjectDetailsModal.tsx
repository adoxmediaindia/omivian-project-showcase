import { AnimatePresence, motion } from 'framer-motion'
import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  Clock3,
  Cpu,
  ExternalLink,
  Info,
  Layers,
  Lock,
  Users,
  X,
} from 'lucide-react'
import { useEffect } from 'react'
import { ProjectItem } from '../types/project'
import { GitHubIcon } from './common/GitHubIcon'
import { ProjectPreviewArtwork } from './projects/ProjectPreviewArtwork'

interface ProjectDetailsModalProps {
  project: ProjectItem | null
  onClose: () => void
}

export function ProjectDetailsModal({ project, onClose }: ProjectDetailsModalProps) {
  useEffect(() => {
    if (!project) return

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose()
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [project, onClose])

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          key="project-modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 p-3 backdrop-blur-md sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-project-title"
        >
          <motion.div
            key={project.id}
            initial={{ opacity: 0, scale: 0.96, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="glass-panel relative max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-3xl border border-cyan-400/25 p-5 shadow-[0_25px_70px_-15px_rgba(6,182,212,0.35)] sm:p-8"
          >
            {/* Sticky Modal Header Controls */}
            <div className="flex items-start justify-between gap-4 border-b border-white/10 pb-4">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-full border border-blue-400/35 bg-blue-500/15 px-3 py-0.5 font-mono-code text-xs font-semibold text-blue-300">
                    {project.primaryCategory}
                  </span>
                  <span className="rounded-full border border-cyan-400/35 bg-cyan-500/15 px-3 py-0.5 text-xs font-semibold text-cyan-200">
                    {project.status}
                  </span>
                  <span className="font-mono-code text-xs text-slate-400">
                    {project.code}
                  </span>
                </div>
                <h2
                  id="modal-project-title"
                  className="mt-2.5 text-2xl font-extrabold text-white sm:text-3xl"
                >
                  {project.name}
                </h2>
                <p className="mt-1 text-sm font-medium text-cyan-300">{project.tagline}</p>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close project details modal"
                className="inline-flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-xl border border-white/15 bg-slate-900/85 text-slate-300 transition-colors hover:border-cyan-400/50 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Preview Artwork + Verified Links */}
            <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
              <div className="lg:col-span-6">
                <ProjectPreviewArtwork project={project} />
              </div>
              <div className="flex flex-col justify-between lg:col-span-6">
                <div>
                  <h3 className="text-xs font-semibold uppercase tracking-wider text-cyan-300">
                    Project Overview
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-200">
                    {project.overview}
                  </p>

                  <div className="mt-4 rounded-xl border border-white/10 bg-slate-950/55 p-3.5">
                    <div className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-blue-300">
                      <Info className="h-3.5 w-3.5" />
                      <span>Purpose</span>
                    </div>
                    <p className="mt-1.5 text-xs leading-relaxed text-slate-300">
                      {project.whyDeveloped}
                    </p>
                  </div>
                </div>

                <div className="mt-5 flex flex-wrap items-center gap-3">
                  {project.liveDemoUrl ? (
                    <a
                      href={project.liveDemoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-emerald-500 to-cyan-500 px-4 py-2.5 text-xs font-semibold text-slate-950 shadow-lg transition-all hover:from-emerald-400 hover:to-cyan-400 sm:text-sm"
                    >
                      <span>Open Verified Live Demo</span>
                      <ExternalLink className="h-4 w-4" />
                    </a>
                  ) : (
                    <span className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-slate-900/80 px-4 py-2.5 text-xs font-semibold text-slate-300 sm:text-sm">
                      {project.liveDemoLabel === 'Private Project' ? (
                        <Lock className="h-4 w-4 text-indigo-300" />
                      ) : (
                        <Clock3 className="h-4 w-4 text-amber-300" />
                      )}
                      <span>{project.liveDemoLabel || 'Demo Coming Soon'}</span>
                    </span>
                  )}

                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-slate-900/80 px-4 py-2.5 text-xs font-semibold text-slate-200 transition-colors hover:border-cyan-400/40 hover:text-white sm:text-sm"
                    >
                      <GitHubIcon className="h-4 w-4" />
                      <span>GitHub Repository</span>
                    </a>
                  )}
                </div>
              </div>
            </div>

            {/* Problem & Solution */}
            <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
              <div className="rounded-2xl border border-white/10 bg-slate-950/60 p-4">
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-rose-300">
                  <AlertCircle className="h-4 w-4" />
                  <span>Problem Statement</span>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-slate-300 sm:text-sm">
                  {project.problemStatement}
                </p>
              </div>

              <div className="rounded-2xl border border-white/10 bg-slate-950/60 p-4">
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-emerald-300">
                  <Layers className="h-4 w-4" />
                  <span>Solution Implemented</span>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-slate-300 sm:text-sm">
                  {project.solution}
                </p>
              </div>
            </div>

            {/* Target Audience & Features */}
            <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
              <div className="rounded-2xl border border-white/10 bg-slate-950/45 p-5">
                <div className="flex items-center gap-2 text-sm font-bold text-white">
                  <Users className="h-4 w-4 text-blue-400" />
                  <h3>Target Audience</h3>
                </div>
                <ul className="mt-3 space-y-2">
                  {project.targetUsers.map((user) => (
                    <li key={user} className="flex items-start gap-2 text-xs text-slate-300 sm:text-sm">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-400" />
                      <span>{user}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-2xl border border-white/10 bg-slate-950/45 p-5">
                <div className="flex items-center gap-2 text-sm font-bold text-white">
                  <CheckCircle2 className="h-4 w-4 text-cyan-400" />
                  <h3>Key Features</h3>
                </div>
                <ul className="mt-3 space-y-2">
                  {project.features.map((feat) => (
                    <li key={feat} className="flex items-start gap-2 text-xs text-slate-300 sm:text-sm">
                      <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-cyan-400" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Workflow Steps if present */}
            {project.workflowSteps && (
              <div className="mt-6 rounded-2xl border border-white/10 bg-slate-950/50 p-4">
                <p className="font-mono-code text-[11px] font-semibold uppercase tracking-wider text-cyan-300">
                  Workflow Pipeline
                </p>
                <div className="mt-2.5 flex flex-wrap items-center gap-2">
                  {project.workflowSteps.map((step, idx) => (
                    <div key={step} className="flex items-center gap-2">
                      <span className="rounded-lg border border-cyan-400/25 bg-cyan-500/10 px-2.5 py-1 text-xs font-medium text-white">
                        {idx + 1}. {step}
                      </span>
                      {idx < project.workflowSteps!.length - 1 && (
                        <ArrowRight className="h-3.5 w-3.5 text-cyan-400" />
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Technology Stack & Planned Note */}
            <div className="mt-6 rounded-2xl border border-white/10 bg-slate-950/50 p-5">
              <div className="flex items-center gap-2 text-sm font-bold text-white">
                <Cpu className="h-4 w-4 text-cyan-400" />
                <h3>Technology Stack</h3>
              </div>
              <div className="mt-3 flex flex-wrap gap-2">
                {project.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-lg border border-cyan-400/25 bg-slate-900 px-3 py-1 font-mono-code text-xs text-cyan-200"
                  >
                    {tech}
                  </span>
                ))}
              </div>
              {project.plannedTechNote && (
                <p className="mt-3 rounded-xl border border-amber-400/30 bg-amber-500/10 p-3 text-xs leading-relaxed text-amber-200">
                  <strong className="text-amber-100">Architecture Note:</strong>{' '}
                  {project.plannedTechNote}
                </p>
              )}
              <p className="mt-3 text-xs text-slate-400">
                <strong className="text-slate-200">Verification:</strong> {project.verifiedImpact}
              </p>
            </div>

            {/* Footer Close Button */}
            <div className="mt-6 flex justify-end border-t border-white/10 pt-4">
              <button
                type="button"
                onClick={onClose}
                className="cursor-pointer rounded-xl border border-white/15 bg-slate-900 px-5 py-2.5 text-xs font-semibold text-slate-200 transition-colors hover:border-cyan-400/40 hover:text-white"
              >
                Close Details
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
