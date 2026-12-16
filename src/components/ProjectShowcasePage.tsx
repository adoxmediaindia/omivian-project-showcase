import { motion } from 'framer-motion'
import {
  ArrowDown,
  ExternalLink,
  FolderGit2,
  Layers,
  Mail,
  MessageCircle,
  Phone,
  Search,
  Sparkles,
  X,
} from 'lucide-react'
import { useMemo, useState } from 'react'
import { COMPANY_INFO } from '../data/company'
import { PROJECTS, PROJECT_CATEGORIES } from '../data/projects'
import { ProjectCategory, ProjectItem } from '../types/project'
import { CompanyCredentialsSection } from './CompanyCredentialsSection'
import { ProjectCard } from './ProjectCard'
import { ProjectDetailsModal } from './ProjectDetailsModal'

export function ProjectShowcasePage() {
  const [selectedCategory, setSelectedCategory] = useState<ProjectCategory>('All Projects')
  const [searchQuery, setSearchQuery] = useState('')
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null)

  const verifiedLiveCount = useMemo(
    () => PROJECTS.filter((project) => Boolean(project.liveDemoUrl)).length,
    [],
  )

  const categoryCount = PROJECT_CATEGORIES.length - 1

  const filteredProjects = useMemo(() => {
    const query = searchQuery.trim().toLowerCase()
    return PROJECTS.filter((project) => {
      const matchesCategory =
        selectedCategory === 'All Projects' || project.categories.includes(selectedCategory)
      if (!matchesCategory) return false
      if (!query) return true

      const searchable = [
        project.name,
        project.tagline,
        project.primaryCategory,
        project.shortDescription,
        project.problemStatement,
        ...project.features,
        ...project.techStack,
        ...project.targetUsers,
      ]
        .join(' ')
        .toLowerCase()

      return searchable.includes(query)
    })
  }, [selectedCategory, searchQuery])

  const scrollToSection = (sectionId: string) => {
    if (sectionId === 'home') {
      window.scrollTo({ top: 0, behavior: 'smooth' })
      return
    }
    const el = document.getElementById(sectionId)
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  return (
    <div className="min-h-screen bg-[#050914] text-slate-100">
      {/* 1. Header */}
      <header className="sticky top-0 z-40 border-b border-cyan-400/15 bg-[#050914]/88 backdrop-blur-xl">
        <div className="mx-auto flex h-18 max-w-7xl items-center justify-between gap-2 px-4 sm:gap-4 sm:px-6 lg:px-8">
          <div className="flex min-w-0 items-center gap-2.5 sm:gap-4">
            <img
              src={COMPANY_INFO.logoPath}
              alt="Omivian Technologies Official Logo"
              className="h-8 w-auto shrink-0 object-contain sm:h-10"
            />
            <span className="h-5 w-px shrink-0 bg-white/15" aria-hidden="true" />
            <span className="font-display text-[11px] leading-tight font-semibold tracking-wide text-cyan-300 sm:text-sm">
              Digital Projects Showcase
            </span>
          </div>

          <div className="flex shrink-0 items-center gap-2 sm:gap-4">
            <a
              href="#projects"
              onClick={(e) => {
                e.preventDefault()
                scrollToSection('projects')
              }}
              className="whitespace-nowrap rounded-lg px-2.5 py-1.5 text-xs font-medium text-slate-200 transition-colors hover:bg-white/5 hover:text-cyan-300 sm:px-3 sm:text-sm"
            >
              Projects
            </a>

            <a
              href="#contact-cta"
              onClick={(e) => {
                e.preventDefault()
                scrollToSection('contact-cta')
              }}
              className="inline-flex shrink-0 whitespace-nowrap items-center gap-1.5 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 px-3 py-2 text-xs font-semibold text-white shadow-[0_8px_24px_-8px_rgba(37,99,235,0.75)] transition-all hover:-translate-y-0.5 hover:from-blue-500 hover:to-cyan-400 sm:px-4 sm:text-sm"
            >
              <span>Contact Us</span>
            </a>
          </div>
        </div>
      </header>

      <main>
        {/* 2. Hero Section */}
        <section id="home" className="relative overflow-hidden pt-14 pb-14 sm:pt-20 sm:pb-18">
          <div className="bg-tech-grid pointer-events-none absolute inset-0 opacity-45" />
          <div className="pointer-events-none absolute -top-24 left-1/3 h-80 w-80 -translate-x-1/2 rounded-full bg-blue-600/20 blur-[120px]" />
          <div className="pointer-events-none absolute top-12 right-1/4 h-72 w-72 rounded-full bg-cyan-500/15 blur-[110px]" />

          <div className="relative mx-auto max-w-5xl px-4 text-center sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="inline-flex items-center gap-2 rounded-full border border-cyan-400/30 bg-cyan-500/10 px-4 py-1.5 text-xs font-semibold text-cyan-300"
            >
              <Sparkles className="h-3.5 w-3.5" />
              <span>Omivian Technologies · Digital Projects Showcase</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.06 }}
              className="mt-6 text-3xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-[3.4rem] lg:leading-[1.12]"
            >
              Engineering Digital Experiences That{' '}
              <span className="text-gradient-electric">Drive Real Business Growth.</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.12 }}
              className="mx-auto mt-5 max-w-3xl text-base leading-relaxed text-slate-300 sm:text-lg"
            >
              Explore our collection of websites, applications, SaaS platforms and AI-powered solutions developed by Omivian Technologies.
            </motion.p>

            {/* Verified Project & Category Summary (No fake stats) */}
            <motion.div
              id="about"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.18 }}
              className="mx-auto mt-9 grid max-w-3xl grid-cols-1 gap-4 sm:grid-cols-3"
            >
              <div className="glass-panel rounded-2xl px-5 py-4 text-left">
                <div className="flex items-center gap-2 text-xs font-medium text-cyan-300">
                  <FolderGit2 className="h-4 w-4" />
                  <span>Verified Inventory</span>
                </div>
                <p className="mt-1.5 font-display text-2xl font-extrabold text-white">
                  {PROJECTS.length} Projects
                </p>
                <p className="mt-0.5 text-xs text-slate-400">
                  Software systems, websites &amp; prototypes
                </p>
              </div>

              <div className="glass-panel rounded-2xl px-5 py-4 text-left">
                <div className="flex items-center gap-2 text-xs font-medium text-blue-300">
                  <Layers className="h-4 w-4" />
                  <span>Technology Categories</span>
                </div>
                <p className="mt-1.5 font-display text-2xl font-extrabold text-white">
                  {categoryCount} Domains
                </p>
                <p className="mt-0.5 text-xs text-slate-400">
                  Web, Mobile, SaaS, AI &amp; Business
                </p>
              </div>

              <div className="glass-panel rounded-2xl px-5 py-4 text-left">
                <div className="flex items-center gap-2 text-xs font-medium text-emerald-300">
                  <ExternalLink className="h-4 w-4" />
                  <span>Public Live Demos</span>
                </div>
                <p className="mt-1.5 font-display text-2xl font-extrabold text-white">
                  {verifiedLiveCount} Verified URLs
                </p>
                <p className="mt-0.5 text-xs text-slate-400">
                  Remaining items clearly marked private/upcoming
                </p>
              </div>
            </motion.div>

            <div className="mt-8 flex justify-center">
              <button
                type="button"
                onClick={() => scrollToSection('projects')}
                className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-cyan-400/35 bg-cyan-500/10 px-6 py-3 text-sm font-semibold text-cyan-200 transition-all hover:-translate-y-0.5 hover:bg-cyan-500/20 hover:text-white"
              >
                <span>Browse All {PROJECTS.length} Projects</span>
                <ArrowDown className="h-4 w-4" />
              </button>
            </div>
          </div>
        </section>

        {/* 3 & 4. Project Showcase + Category Filters + Real-Time Search */}
        <section
          id="projects"
          className="relative border-t border-white/10 bg-[#060b19] py-14 sm:py-18"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            {/* Filter & Search Bar */}
            <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
              <div
                role="tablist"
                aria-label="Project Categories"
                className="flex flex-wrap gap-2"
              >
                {PROJECT_CATEGORIES.map((category) => {
                  const isActive = selectedCategory === category
                  const count =
                    category === 'All Projects'
                      ? PROJECTS.length
                      : PROJECTS.filter((p) => p.categories.includes(category)).length

                  return (
                    <button
                      key={category}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setSelectedCategory(category)}
                      className={`cursor-pointer rounded-xl border px-3.5 py-2 text-xs font-semibold transition-all sm:text-sm ${
                        isActive
                          ? 'border-cyan-400/50 bg-gradient-to-r from-blue-600/30 to-cyan-500/25 text-white shadow-[0_0_20px_-6px_rgba(34,211,238,0.5)]'
                          : 'border-white/10 bg-slate-900/65 text-slate-300 hover:border-cyan-400/30 hover:text-white'
                      }`}
                    >
                      <span>{category}</span>
                      <span className="ml-1.5 font-mono-code text-[11px] opacity-75">
                        ({count})
                      </span>
                    </button>
                  )
                })}
              </div>

              <div className="relative w-full lg:w-80">
                <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search projects, stack, features..."
                  aria-label="Search projects"
                  className="w-full rounded-xl border border-white/10 bg-slate-900/80 py-2.5 pr-10 pl-10 text-sm text-white placeholder-slate-400 transition-colors focus:border-cyan-400/60 focus:outline-none focus:ring-2 focus:ring-cyan-400/20"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    aria-label="Clear search"
                    className="absolute top-1/2 right-3 -translate-y-1/2 cursor-pointer text-slate-400 hover:text-white"
                  >
                    <X className="h-4 w-4" />
                  </button>
                )}
              </div>
            </div>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-400">
              <span>
                Showing <strong className="text-slate-200">{filteredProjects.length}</strong> of{' '}
                <strong className="text-slate-200">{PROJECTS.length}</strong> verified projects
              </span>
              <span>Click any card or &quot;View Details&quot; to inspect full scope inline</span>
            </div>

            {/* Responsive Card Grid */}
            {filteredProjects.length > 0 ? (
              <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                {filteredProjects.map((project, index) => (
                  <ProjectCard
                    key={project.id}
                    project={project}
                    index={index}
                    onSelect={setActiveProject}
                  />
                ))}
              </div>
            ) : (
              <div className="glass-panel mt-10 rounded-2xl p-10 text-center">
                <p className="text-lg font-semibold text-white">No matching projects found</p>
                <p className="mt-2 text-sm text-slate-400">
                  Try clearing your search term or selecting All Projects.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSelectedCategory('All Projects')
                    setSearchQuery('')
                  }}
                  className="mt-5 cursor-pointer rounded-xl bg-cyan-500/20 px-5 py-2.5 text-xs font-semibold text-cyan-300 hover:bg-cyan-500/30"
                >
                  Reset Filters
                </button>
              </div>
            )}
          </div>
        </section>

        {/* 6. Final Contact CTA */}
        <section
          id="contact-cta"
          className="border-t border-white/10 bg-[#050914] py-16 sm:py-20"
        >
          <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
            <div className="glass-panel relative overflow-hidden rounded-3xl border border-cyan-400/25 p-8 text-center sm:p-12">
              <div className="pointer-events-none absolute -top-20 left-1/2 h-56 w-56 -translate-x-1/2 rounded-full bg-cyan-500/15 blur-3xl" />

              <div className="relative">
                <p className="font-mono-code text-xs font-semibold uppercase tracking-widest text-cyan-300">
                  {COMPANY_INFO.name}
                </p>
                <h2 className="mt-3 text-2xl font-extrabold text-white sm:text-4xl">
                  Have an Idea? Let&apos;s Build Something Amazing.
                </h2>
                <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-slate-300 sm:text-base">
                  Connect directly with our engineering team via WhatsApp or email to discuss custom websites, SaaS platforms, mobile workflows, or AI automation.
                </p>

                <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
                  <a
                    href={COMPANY_INFO.whatsappPrimary.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl bg-emerald-500 px-6 py-3.5 text-sm font-semibold text-slate-950 shadow-lg transition-all hover:-translate-y-0.5 hover:bg-emerald-400"
                  >
                    <MessageCircle className="h-4 w-4" />
                    <span>WhatsApp ({COMPANY_INFO.whatsappPrimary.display})</span>
                  </a>

                  <a
                    href={`mailto:${COMPANY_INFO.email}?subject=Project%20Inquiry%20-%20Omivian%20Showcase`}
                    className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 px-6 py-3.5 text-sm font-semibold text-white shadow-lg transition-all hover:-translate-y-0.5 hover:from-blue-500 hover:to-cyan-400"
                  >
                    <Mail className="h-4 w-4" />
                    <span>Email ({COMPANY_INFO.email})</span>
                  </a>

                  <a
                    href={COMPANY_INFO.phones[0].href}
                    className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-slate-900/75 px-5 py-3.5 text-sm font-semibold text-slate-200 transition-colors hover:border-cyan-400/40 hover:text-white"
                  >
                    <Phone className="h-4 w-4 text-cyan-400" />
                    <span>{COMPANY_INFO.phones[0].display}</span>
                  </a>
                </div>

                <div className="mt-8 flex flex-wrap items-center justify-center gap-4 border-t border-white/10 pt-6 text-xs text-slate-400">
                  <span>{COMPANY_INFO.address}</span>
                  <span>•</span>
                  <a
                    href={COMPANY_INFO.websiteActive}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-cyan-300"
                  >
                    omivian.in
                  </a>
                  <span>•</span>
                  <a
                    href={COMPANY_INFO.websitePrimary}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-cyan-300"
                  >
                    omiviam.com
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 7. Company Credentials & Business Information */}
        <CompanyCredentialsSection />
      </main>

      {/* 5. Inline Project Details Modal (Same Page) */}
      <ProjectDetailsModal
        project={activeProject}
        onClose={() => setActiveProject(null)}
      />
    </div>
  )
}
export default ProjectShowcasePage
