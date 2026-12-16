import {
  Activity,
  Bot,
  Briefcase,
  Car,
  Compass,
  Droplets,
  FileCheck2,
  GraduationCap,
  Layers,
  MapPin,
  PackageCheck,
  Pill,
  Scale,
  Sparkles,
  Truck,
  Users,
  UtensilsCrossed,
} from 'lucide-react'
import { ProjectItem } from '../../types/project'

interface ProjectPreviewArtworkProps {
  project: ProjectItem
  compact?: boolean
}

const THEME_ICONS = {
  crm: Bot,
  water: Droplets,
  pharmacy: Pill,
  autospa: Car,
  travel: Compass,
  perfume: Sparkles,
  education: GraduationCap,
  routing: MapPin,
  insurance: FileCheck2,
  petai: Activity,
  jobs: Briefcase,
  legal: Scale,
  conference: Layers,
  mentor: Users,
  portfolio: Layers,
  leadflow: Bot,
  logistics: Truck,
  craft: PackageCheck,
  meal: UtensilsCrossed,
}

export function ProjectPreviewArtwork({ project, compact = false }: ProjectPreviewArtworkProps) {
  const Icon = THEME_ICONS[project.previewTheme]

  return (
    <div
      className={`relative overflow-hidden rounded-xl border border-white/10 bg-[#070d1f] ${
        compact ? 'h-48' : 'h-64 sm:h-72'
      }`}
    >
      {/* Dynamic Gradient Glow */}
      <div
        className="pointer-events-none absolute -top-16 -right-16 h-48 w-48 rounded-full opacity-35 blur-3xl"
        style={{
          background: `radial-gradient(circle, ${project.accentTo}, ${project.accentFrom})`,
        }}
      />
      <div
        className="pointer-events-none absolute -bottom-16 -left-12 h-44 w-44 rounded-full opacity-25 blur-3xl"
        style={{ background: project.accentFrom }}
      />

      {/* Subtle grid */}
      <div className="bg-tech-grid pointer-events-none absolute inset-0 opacity-60" />

      {/* Browser / App Chrome */}
      <div className="relative z-10 flex h-full flex-col justify-between p-3.5 sm:p-4">
        <div className="flex items-center justify-between gap-2 rounded-lg border border-white/10 bg-slate-950/75 px-3 py-1.5 backdrop-blur-md">
          <div className="flex min-w-0 items-center gap-1.5">
            <span className="h-2 w-2 shrink-0 rounded-full bg-rose-400/70" />
            <span className="h-2 w-2 shrink-0 rounded-full bg-amber-400/70" />
            <span className="h-2 w-2 shrink-0 rounded-full bg-emerald-400/70" />
            <span className="ml-1.5 truncate font-mono-code text-[10px] text-slate-400">
              {project.code} · {project.primaryCategory}
            </span>
          </div>
          <span className="shrink-0 whitespace-nowrap rounded bg-white/5 px-1.5 py-0.5 font-mono-code text-[9px] uppercase tracking-wider text-cyan-300/90">
            Visual Preview
          </span>
        </div>

        {/* Center Mockup Surface */}
        <div className="my-auto flex flex-col gap-2.5 pt-2">
          <div className="flex min-w-0 items-center justify-between gap-3">
            <div className="flex min-w-0 flex-1 items-center gap-2.5">
              <div
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/15 shadow-inner"
                style={{
                  background: `linear-gradient(135deg, ${project.accentFrom}33, ${project.accentTo}33)`,
                }}
              >
                <Icon className="h-4 w-4 text-cyan-300" />
              </div>
              <div className="min-w-0">
                <p className="truncate text-xs font-semibold text-white sm:text-sm">
                  {project.name}
                </p>
                <p className="truncate text-[10px] text-slate-400">
                  {project.tagline}
                </p>
              </div>
            </div>
          </div>

          {/* Workflow / Pipeline pills if present, else mini metrics */}
          {project.workflowSteps ? (
            <div className="flex flex-wrap items-center gap-1.5">
              {project.workflowSteps.slice(0, 4).map((step, idx) => (
                <div
                  key={step}
                  className="flex items-center gap-1 rounded-md border border-cyan-400/20 bg-slate-900/80 px-2 py-1 text-[10px] text-slate-200"
                >
                  <span className="font-mono-code text-[9px] text-cyan-400">0{idx + 1}</span>
                  <span>{step}</span>
                </div>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-3 gap-1.5 sm:gap-2">
              {project.previewMetrics.map((m) => (
                <div
                  key={m.label}
                  className="min-w-0 rounded-lg border border-white/10 bg-slate-900/75 px-2 py-1.5 backdrop-blur-sm sm:px-2.5"
                >
                  <div className="truncate text-[8px] uppercase tracking-wider text-slate-400 sm:text-[9px]">
                    {m.label}
                  </div>
                  <div className="truncate text-[10px] font-semibold text-slate-100 sm:text-[11px]">
                    {m.value}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Bottom tech bar */}
        <div className="flex items-center justify-between gap-2 text-[10px] text-slate-400">
          <span className="truncate font-mono-code">
            {project.techStack.slice(0, 3).join(' · ')}
          </span>
          <span className="shrink-0 text-cyan-300/80">
            {project.liveDemoUrl ? 'Live Verified' : project.liveDemoLabel || 'Architecture'}
          </span>
        </div>
      </div>
    </div>
  )
}
