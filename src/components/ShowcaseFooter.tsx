import { motion } from 'framer-motion'
import {
  ArrowRight,
  ArrowUpRight,
  Layers,
  Mail,
  MapPin,
  Phone,
  Sparkles,
} from 'lucide-react'
import { COMPANY_INFO } from '../data/company'

interface ShowcaseFooterProps {
  onScrollToSection: (sectionId: string) => void
}

const EXPLORE_LINKS = [
  { label: 'Home', sectionId: 'home' },
  { label: 'All Projects', sectionId: 'projects' },
  { label: 'About', sectionId: 'about' },
  { label: 'Contact', sectionId: 'contact-cta' },
]

export function ShowcaseFooter({ onScrollToSection }: ShowcaseFooterProps) {
  return (
    <div className="relative bg-[#050816]">
      {/* 2. Premium CTA Section Above Footer */}
      <section
        aria-label="Project Collaboration Call to Action"
        className="relative overflow-hidden border-t border-white/10 bg-[#050914] py-14 sm:py-16"
      >
        <div className="pointer-events-none absolute top-1/2 left-1/2 h-64 w-[36rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-r from-blue-600/20 via-cyan-500/15 to-indigo-500/20 blur-[110px]" />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="rounded-3xl bg-gradient-to-r from-blue-500/40 via-cyan-400/45 to-indigo-500/40 p-px shadow-[0_24px_60px_-20px_rgba(6,182,212,0.35)]"
          >
            <div className="bg-tech-grid relative overflow-hidden rounded-[calc(1.5rem-1px)] bg-[#070d20]/95 px-6 py-10 backdrop-blur-xl sm:px-10 sm:py-12 lg:px-14">
              <div className="pointer-events-none absolute -top-20 -right-16 h-56 w-56 rounded-full bg-cyan-500/15 blur-3xl" />
              <div className="pointer-events-none absolute -bottom-24 -left-16 h-56 w-56 rounded-full bg-blue-600/20 blur-3xl" />

              <div className="relative flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
                <div className="max-w-2xl">
                  <div className="inline-flex items-center gap-2 rounded-full border border-cyan-400/30 bg-cyan-500/10 px-3.5 py-1 text-xs font-semibold text-cyan-300">
                    <Sparkles className="h-3.5 w-3.5" />
                    <span>Start a Collaboration</span>
                  </div>
                  <h2 className="mt-4 font-display text-2xl font-extrabold tracking-tight text-white sm:text-4xl">
                    Have a Project in Mind?
                  </h2>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-300 sm:text-base">
                    Let&apos;s turn your ideas into powerful digital experiences.
                  </p>
                </div>

                <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:items-center">
                  <a
                    href="#contact-cta"
                    onClick={(e) => {
                      e.preventDefault()
                      onScrollToSection('contact-cta')
                    }}
                    className="group inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 px-6 py-3.5 text-sm font-semibold text-white shadow-[0_12px_30px_-8px_rgba(37,99,235,0.75)] transition-all duration-200 hover:-translate-y-0.5 hover:from-blue-500 hover:to-cyan-400 hover:shadow-[0_16px_36px_-8px_rgba(6,182,212,0.65)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300"
                  >
                    <span>Let&apos;s Talk</span>
                    <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </a>

                  <button
                    type="button"
                    onClick={() => onScrollToSection('projects')}
                    className="group inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-cyan-400/30 bg-slate-900/75 px-6 py-3.5 text-sm font-semibold text-slate-100 backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 hover:border-cyan-400/60 hover:bg-slate-800/85 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300"
                  >
                    <Layers className="h-4 w-4 text-cyan-400 transition-transform duration-200 group-hover:scale-110" />
                    <span>Explore Our Work</span>
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 1 & 3. Main Footer */}
      <footer className="relative overflow-hidden bg-[#050816] pt-16 pb-10 text-slate-300 sm:pt-20">
        {/* Thin gradient top border */}
        <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan-400/55 to-transparent" />

        {/* Subtle background grid & blue/cyan radial glows */}
        <div className="bg-tech-grid pointer-events-none absolute inset-0 opacity-30" />
        <div className="pointer-events-none absolute -top-24 left-1/4 h-72 w-72 -translate-x-1/2 rounded-full bg-blue-600/12 blur-[120px]" />
        <div className="pointer-events-none absolute right-1/4 bottom-0 h-72 w-72 translate-x-1/3 rounded-full bg-cyan-500/10 blur-[120px]" />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-12 lg:gap-10"
          >
            {/* Column 1 — Brand */}
            <div className="md:col-span-2 lg:col-span-5">
              <a
                href="#home"
                onClick={(e) => {
                  e.preventDefault()
                  onScrollToSection('home')
                }}
                className="inline-flex items-center rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
              >
                <img
                  src={COMPANY_INFO.logoPath}
                  alt="Omivian Technologies Official Logo"
                  className="h-12 w-auto object-contain sm:h-14"
                />
              </a>

              <h3 className="mt-5 font-display text-lg font-bold tracking-tight text-white">
                Omivian Technologies
              </h3>

              <p className="mt-3 max-w-md text-sm leading-relaxed text-slate-400">
                Building intelligent digital experiences, scalable software, and innovative business solutions.
              </p>

              {/* Verified Company & Engineering Profile Links */}
              <div className="mt-6 flex flex-wrap items-center gap-2">
                {COMPANY_INFO.socials.map((social) => (
                  <a
                    key={social.name}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Visit ${social.name} (${social.handle})`}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-slate-900/75 px-3 py-1.5 text-xs font-medium text-slate-300 transition-all duration-200 hover:-translate-y-0.5 hover:border-cyan-400/45 hover:bg-cyan-500/10 hover:text-cyan-200"
                  >
                    <span>{social.name}</span>
                    <ArrowUpRight className="h-3 w-3 opacity-75" />
                  </a>
                ))}
              </div>
            </div>

            {/* Column 2 — Explore */}
            <div className="lg:col-span-3">
              <h4 className="font-mono-code text-xs font-semibold uppercase tracking-widest text-cyan-300">
                Explore
              </h4>
              <ul className="mt-5 space-y-3">
                {EXPLORE_LINKS.map((item) => (
                  <li key={item.label}>
                    <a
                      href={`#${item.sectionId}`}
                      onClick={(e) => {
                        e.preventDefault()
                        onScrollToSection(item.sectionId)
                      }}
                      className="group inline-flex items-center gap-2.5 rounded-lg py-0.5 text-sm font-medium text-slate-300 transition-colors duration-200 hover:text-white"
                    >
                      <span className="flex h-6 w-6 items-center justify-center rounded-md border border-white/10 bg-slate-900/80 text-blue-400 transition-all duration-200 group-hover:border-cyan-400/40 group-hover:bg-cyan-500/15 group-hover:text-cyan-300">
                        <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
                      </span>
                      <span>{item.label}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 3 — Get in Touch */}
            <div className="lg:col-span-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h4 className="font-mono-code text-xs font-semibold uppercase tracking-widest text-cyan-300">
                  Get in Touch
                </h4>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/30 bg-emerald-500/10 px-2.5 py-0.5 text-[11px] font-medium text-emerald-300">
                  <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
                  Available for Projects
                </span>
              </div>

              <ul className="mt-5 space-y-3">
                <li>
                  <a
                    href={`mailto:${COMPANY_INFO.email}`}
                    className="group flex items-center gap-3 rounded-xl border border-white/8 bg-slate-900/55 px-3.5 py-2.5 text-sm text-slate-200 transition-all duration-200 hover:border-cyan-400/40 hover:bg-slate-900/90 hover:text-cyan-200"
                  >
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-blue-500/25 bg-blue-500/10 text-cyan-300 transition-colors group-hover:border-cyan-400/45 group-hover:bg-cyan-500/15">
                      <Mail className="h-4 w-4" />
                    </span>
                    <div className="min-w-0">
                      <span className="block font-mono-code text-[10px] uppercase tracking-wider text-slate-400">
                        Email
                      </span>
                      <span className="block truncate font-medium">{COMPANY_INFO.email}</span>
                    </div>
                  </a>
                </li>

                <li>
                  <a
                    href={COMPANY_INFO.phones[0].href}
                    className="group flex items-center gap-3 rounded-xl border border-white/8 bg-slate-900/55 px-3.5 py-2.5 text-sm text-slate-200 transition-all duration-200 hover:border-cyan-400/40 hover:bg-slate-900/90 hover:text-cyan-200"
                  >
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-blue-500/25 bg-blue-500/10 text-cyan-300 transition-colors group-hover:border-cyan-400/45 group-hover:bg-cyan-500/15">
                      <Phone className="h-4 w-4" />
                    </span>
                    <div>
                      <span className="block font-mono-code text-[10px] uppercase tracking-wider text-slate-400">
                        Phone
                      </span>
                      <span className="block font-medium">{COMPANY_INFO.phones[0].display}</span>
                    </div>
                  </a>
                </li>

                <li className="flex items-center gap-3 rounded-xl border border-white/8 bg-slate-900/40 px-3.5 py-2.5 text-sm text-slate-300">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-blue-500/25 bg-blue-500/10 text-blue-300">
                    <MapPin className="h-4 w-4" />
                  </span>
                  <div>
                    <span className="block font-mono-code text-[10px] uppercase tracking-wider text-slate-400">
                      Location
                    </span>
                    <span className="block font-medium">Patna, Bihar, India</span>
                  </div>
                </li>
              </ul>
            </div>
          </motion.div>

          {/* 4. Bottom Copyright Bar */}
          <div className="mt-14 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-7 text-xs text-slate-400 sm:flex-row">
            <p>© 2026 Omivian Technologies. All rights reserved.</p>
            <p className="flex items-center gap-1.5 text-center sm:text-right">
              <span>Crafted with ❤️ by</span>
              <a
                href="https://omivian.in"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-semibold text-cyan-300 transition-colors hover:text-white"
              >
                <span>Omivian Technologies</span>
                <ArrowUpRight className="h-3.5 w-3.5 opacity-80" />
              </a>
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}
