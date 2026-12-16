import { motion } from 'framer-motion'
import { ArrowDown, ChevronRight, ExternalLink, Mail, MapPin, Phone, Sparkles } from 'lucide-react'
import { COMPANY_INFO } from '../data/company'

interface ShowcaseFooterProps {
  onScrollToSection: (sectionId: string) => void
}

const QUICK_LINKS = [
  { label: 'Home', sectionId: 'home' },
  { label: 'All Projects', sectionId: 'projects' },
  { label: 'About', sectionId: 'about' },
  { label: 'Contact', sectionId: 'contact-cta' },
]

export function ShowcaseFooter({ onScrollToSection }: ShowcaseFooterProps) {
  return (
    <footer className="relative overflow-hidden border-t border-blue-500/20 bg-[#040814] pt-14 pb-8 text-slate-300 sm:pt-16">
      {/* Subtle top electric-blue accent line & ambient glow */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-blue-500/60 to-transparent" />
      <div className="pointer-events-none absolute -top-24 left-1/2 h-56 w-96 -translate-x-1/2 rounded-full bg-blue-600/10 blur-[110px]" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12"
        >
          {/* 1. Company Branding */}
          <div className="lg:col-span-4">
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
                className="h-10 w-auto object-contain"
              />
            </a>
            <h3 className="mt-4 font-display text-base font-bold tracking-wide text-white">
              Omivian Technologies
            </h3>
            <p className="mt-2.5 max-w-sm text-sm leading-relaxed text-slate-400">
              We build digital experiences, intelligent software, and business solutions.
            </p>
          </div>

          {/* 2. Quick Links */}
          <div className="lg:col-span-2">
            <h4 className="font-mono-code text-xs font-semibold uppercase tracking-wider text-blue-300">
              Quick Links
            </h4>
            <ul className="mt-4 space-y-2.5 text-sm">
              {QUICK_LINKS.map((item) => (
                <li key={item.label}>
                  <a
                    href={`#${item.sectionId}`}
                    onClick={(e) => {
                      e.preventDefault()
                      onScrollToSection(item.sectionId)
                    }}
                    className="group inline-flex items-center gap-1.5 text-slate-300 transition-colors duration-200 hover:text-cyan-300"
                  >
                    <ChevronRight className="h-3.5 w-3.5 text-blue-400/80 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:text-cyan-300" />
                    <span>{item.label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* 3. Project Demo Information */}
          <div className="lg:col-span-3">
            <div className="inline-flex items-center gap-1.5 rounded-full border border-blue-400/25 bg-blue-500/10 px-3 py-1 text-[11px] font-semibold text-cyan-300">
              <Sparkles className="h-3 w-3" />
              <span>Explore Our Work</span>
            </div>
            <p className="mt-3.5 text-sm leading-relaxed text-slate-300">
              Explore our portfolio of websites, applications, SaaS products, and AI solutions.
            </p>
            <button
              type="button"
              onClick={() => onScrollToSection('projects')}
              className="mt-4 inline-flex cursor-pointer items-center gap-2 rounded-xl border border-blue-400/35 bg-gradient-to-r from-blue-600/25 to-cyan-500/20 px-4 py-2.5 text-xs font-semibold text-white shadow-[0_8px_20px_-10px_rgba(59,130,246,0.6)] transition-all duration-200 hover:-translate-y-0.5 hover:border-cyan-400/55 hover:from-blue-600/40 hover:to-cyan-500/35 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
            >
              <span>Explore Projects</span>
              <ArrowDown className="h-3.5 w-3.5 text-cyan-300" />
            </button>
          </div>

          {/* 4. Contact */}
          <div className="lg:col-span-3">
            <h4 className="font-mono-code text-xs font-semibold uppercase tracking-wider text-blue-300">
              Contact
            </h4>
            <ul className="mt-4 space-y-3 text-sm">
              <li>
                <a
                  href={`mailto:${COMPANY_INFO.email}`}
                  className="group flex items-center gap-2.5 text-slate-300 transition-colors hover:text-cyan-300"
                >
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-blue-500/25 bg-slate-900/80 text-blue-400 transition-colors group-hover:border-cyan-400/45 group-hover:text-cyan-300">
                    <Mail className="h-3.5 w-3.5" />
                  </span>
                  <span className="truncate">{COMPANY_INFO.email}</span>
                </a>
              </li>
              <li>
                <a
                  href={COMPANY_INFO.phones[0].href}
                  className="group flex items-center gap-2.5 text-slate-300 transition-colors hover:text-cyan-300"
                >
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-blue-500/25 bg-slate-900/80 text-blue-400 transition-colors group-hover:border-cyan-400/45 group-hover:text-cyan-300">
                    <Phone className="h-3.5 w-3.5" />
                  </span>
                  <span>{COMPANY_INFO.phones[0].display}</span>
                </a>
              </li>
              <li className="flex items-center gap-2.5 text-slate-400">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-blue-500/25 bg-slate-900/80 text-blue-400">
                  <MapPin className="h-3.5 w-3.5" />
                </span>
                <span>Patna, Bihar, India</span>
              </li>
            </ul>
          </div>
        </motion.div>

        {/* Bottom Bar */}
        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-xs text-slate-400 sm:flex-row">
          <p>© 2026 Omivian Technologies. All rights reserved.</p>
          <p className="flex items-center gap-1 text-center sm:text-right">
            <span>Built with ❤️ by</span>
            <a
              href="https://omivian.in"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-semibold text-cyan-300 transition-colors hover:text-white"
            >
              <span>Omivian Technologies</span>
              <ExternalLink className="h-3 w-3 opacity-80" />
            </a>
          </p>
        </div>
      </div>
    </footer>
  )
}
