import { motion } from 'framer-motion'
import { AlertCircle, Clock3, ExternalLink, Eye, Lock, Users } from 'lucide-react'
import { ProjectItem } from '../types/project'
import { GitHubIcon } from './common/GitHubIcon'
import { ProjectPreviewArtwork } from './projects/ProjectPreviewArtwork'

interface ProjectCardProps {
  project: ProjectItem
  index: number
  onSelect: (project: ProjectItem) => void
}

const STATUS_BADGE_MAP: Record<ProjectItem['status'], string> = {
  'Live Deployment': 'border-emerald-400/35 bg-emerald-500/15 text-emerald-300',
  'Active Prototype': 'border-cyan-400/35 bg-cyan-500/15 text-cyan-300',
  'Private Client System': 'border-indigo-400/35 bg-indigo-500/15 text-indigo-300',
  'Prototype / Planned Architecture': 'border-amber-400/35 bg-amber-500/15 text-amber-300',
  'Hackathon Build': 'border-sky-400/35 bg-sky-500/15 text-sky-300',
  'Internal / Coming Soon': 'border-slate-500/35 bg-slate-500/15 text-slate-300',
}

export function ProjectCard({ project, index, onSelect }: ProjectCardProps) {
  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.28, delay: Math.min(index * 0.02, 0.18) }}
      className="glass-panel glass-panel-hover group flex h-full flex-col justify-between rounded-2xl p-5"
    >
      <div>
        {/* Project Preview Cover */}
        <button
          type="button"
          onClick={() => onSelect(project)}
          className="block w-full cursor-pointer text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 rounded-xl"
          aria-label={`View details for ${project.name}`}
        >
          <ProjectPreviewArtwork project={project} compact />
        </button>

        {/* Category & Status */}
        <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
          <span className="rounded-full border border-blue-400/30 bg-blue-500/10 px-2.5 py-0.5 font-mono-code text-[11px] font-medium text-blue-300">
            {project.primaryCategory}
          </span>
          <span
            className={`rounded-full border px-2.5 py-0.5 text-[11px] font-medium ${
              STATUS_BADGE_MAP[project.status]
            }`}
          >
            {project.status}
          </span>
        </div>

        {/* Project Name */}
        <h3 className="mt-3 text-xl font-bold text-white transition-colors group-hover:text-cyan-300">
          <button
            type="button"
            onClick={() => onSelect(project)}
            className="cursor-pointer text-left focus-visible:outline-none"
          >
            {project.name}
          </button>
        </h3>

        {/* Short Description */}
        <p className="mt-2 text-sm leading-relaxed text-slate-300">
          {project.shortDescription}
        </p>

        {/* Business Problem It Solves */}
        <div className="mt-4 rounded-xl border border-white/8 bg-slate-950/55 p-3">
          <div className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-cyan-300">
            <AlertCircle className="h-3.5 w-3.5" />
            <span>Business Problem It Solves</span>
          </div>
          <p className="mt-1 text-xs leading-relaxed text-slate-300">
            {project.problemStatement}
          </p>
        </div>

        {/* Intended Users */}
        <div className="mt-3 flex items-start gap-2 text-xs text-slate-300">
          <Users className="mt-0.5 h-3.5 w-3.5 shrink-0 text-blue-400" />
          <span>
            <strong className="text-slate-100">Intended Users:</strong>{' '}
            {project.targetUsers.slice(0, 2).join(', ')}
          </span>
        </div>

        {/* Main Features */}
        <div className="mt-4 border-t border-white/10 pt-3.5">
          <p className="font-mono-code text-[10px] font-semibold uppercase tracking-wider text-slate-400">
            Main Features
          </p>
          <ul className="mt-2 space-y-1">
            {project.features.slice(0, 4).map((feature) => (
              <li key={feature} className="flex items-start gap-2 text-xs text-slate-300">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-400" />
                <span className="line-clamp-1">{feature}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Technology Stack */}
        <div className="mt-4 flex flex-wrap gap-1.5">
          {project.techStack.slice(0, 5).map((tech) => (
            <span
              key={tech}
              className="rounded-md border border-white/10 bg-slate-900/80 px-2 py-0.5 font-mono-code text-[10px] text-slate-300"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>

      {/* Actions: View Details Modal + Verified Live Demo */}
      <div className="mt-5 flex flex-wrap items-center justify-between gap-2.5 border-t border-white/10 pt-4">
        <button
          type="button"
          onClick={() => onSelect(project)}
          className="inline-flex flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-blue-600/90 to-cyan-500/90 px-3.5 py-2.5 text-xs font-semibold text-white transition-all hover:from-blue-500 hover:to-cyan-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300"
        >
          <Eye className="h-3.5 w-3.5" />
          <span>View Details</span>
        </button>

        <div className="flex items-center gap-2">
          {project.liveDemoUrl ? (
            <a
              href={project.liveDemoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-xl border border-emerald-400/35 bg-emerald-500/10 px-3 py-2.5 text-xs font-semibold text-emerald-300 transition-colors hover:bg-emerald-500/20"
            >
              <span>Live Demo</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          ) : (
            <span className="inline-flex items-center gap-1.5 rounded-xl border border-white/10 bg-slate-900/70 px-3 py-2.5 text-xs font-medium text-slate-400">
              {project.liveDemoLabel === 'Private Project' ? (
                <Lock className="h-3.5 w-3.5 text-indigo-300" />
              ) : (
                <Clock3 className="h-3.5 w-3.5 text-amber-300" />
              )}
              <span>{project.liveDemoLabel || 'Demo Coming Soon'}</span>
            </span>
          )}

          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`View ${project.name} repository on GitHub`}
              title="View GitHub Repository"
              className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-slate-900/70 text-slate-300 transition-colors hover:border-cyan-400/40 hover:text-cyan-300"
            >
              <GitHubIcon className="h-4 w-4" />
            </a>
          )}
        </div>
      </div>
    </motion.article>
  )
}
