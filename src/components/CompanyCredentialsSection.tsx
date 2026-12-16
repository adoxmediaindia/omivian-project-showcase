import { motion } from 'framer-motion'
import {
  ArrowUpRight,
  Building2,
  Check,
  Copy,
  Landmark,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Sparkles,
} from 'lucide-react'
import { useState } from 'react'
import { COMPANY_INFO } from '../data/company'

const GSTIN_VALUE = '10QDKPK8741M1ZV'
const BUSINESS_NAME = 'Omivian Technologies'
const BUSINESS_LOCATION = 'Patna, Bihar, India'

export function CompanyCredentialsSection() {
  const [copied, setCopied] = useState(false)

  const handleCopyGstin = async () => {
    try {
      await navigator.clipboard.writeText(GSTIN_VALUE)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2500)
    } catch {
      const activeEl = document.activeElement as HTMLElement | null
      const textarea = document.createElement('textarea')
      textarea.value = GSTIN_VALUE
      textarea.setAttribute('readonly', '')
      textarea.style.position = 'fixed'
      textarea.style.top = '0'
      textarea.style.left = '0'
      textarea.style.opacity = '0'
      textarea.style.pointerEvents = 'none'
      document.body.appendChild(textarea)
      textarea.select()
      const succeeded = document.execCommand('copy')
      document.body.removeChild(textarea)
      activeEl?.focus({ preventScroll: true })
      if (succeeded) {
        setCopied(true)
        window.setTimeout(() => setCopied(false), 2500)
      }
    }
  }

  const contactCards = [
    {
      label: 'Email',
      value: COMPANY_INFO.email,
      actionLabel: 'Send an Email',
      href: `mailto:${COMPANY_INFO.email}`,
      external: false,
      icon: Mail,
      accentBorder: 'hover:border-blue-400/50',
      iconBg: 'border-blue-400/30 bg-blue-500/15 text-blue-300',
    },
    {
      label: 'Phone',
      value: COMPANY_INFO.phones[0].display,
      actionLabel: 'Call Directly',
      href: COMPANY_INFO.phones[0].href,
      external: false,
      icon: Phone,
      accentBorder: 'hover:border-cyan-400/50',
      iconBg: 'border-cyan-400/30 bg-cyan-500/15 text-cyan-300',
    },
    {
      label: 'WhatsApp',
      value: COMPANY_INFO.whatsappPrimary.display,
      actionLabel: 'Chat on WhatsApp',
      href: COMPANY_INFO.whatsappPrimary.url,
      external: true,
      icon: MessageCircle,
      accentBorder: 'hover:border-violet-400/50',
      iconBg: 'border-violet-400/30 bg-violet-500/15 text-violet-300',
    },
  ]

  return (
    <section
      id="business-information"
      aria-labelledby="business-info-heading"
      className="relative overflow-hidden border-t border-white/10 bg-[#040814] py-16 sm:py-20"
    >
      {/* Subtle Ambient Glows & Grid */}
      <div className="bg-tech-grid pointer-events-none absolute inset-0 opacity-30" />
      <div className="pointer-events-none absolute -top-24 left-1/4 h-72 w-72 -translate-x-1/2 rounded-full bg-blue-600/15 blur-[120px]" />
      <div className="pointer-events-none absolute right-1/4 bottom-0 h-72 w-72 translate-x-1/3 rounded-full bg-violet-600/15 blur-[120px]" />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* 1. Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto max-w-3xl text-center"
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-cyan-400/30 bg-gradient-to-r from-blue-500/15 via-cyan-500/10 to-violet-500/15 px-4 py-1.5 text-xs font-semibold tracking-widest text-cyan-300">
            <Sparkles className="h-3.5 w-3.5 text-cyan-300" />
            <span className="font-mono-code uppercase">OFFICIAL BUSINESS INFORMATION</span>
          </div>

          <h2
            id="business-info-heading"
            className="mt-4 font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl"
          >
            Your Trusted{' '}
            <span className="bg-gradient-to-r from-blue-400 via-cyan-300 to-violet-400 bg-clip-text text-transparent">
              Technology Partner
            </span>
          </h2>

          <p className="mt-3.5 text-sm leading-relaxed text-slate-300 sm:text-base">
            Connect with Omivian Technologies for professional software development, digital transformation and intelligent automation solutions.
          </p>
        </motion.div>

        {/* 2 & 4. Company Identity + Premium GSTIN Card */}
        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Company Identity Card */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: 0.05 }}
            className="glass-panel relative flex flex-col justify-between overflow-hidden rounded-3xl p-6 sm:p-8 lg:col-span-5"
          >
            <div className="pointer-events-none absolute -top-12 -right-12 h-36 w-36 rounded-full bg-cyan-500/10 blur-2xl" />

            <div>
              <img
                src={COMPANY_INFO.logoPath}
                alt="Omivian Technologies Official Logo"
                className="h-11 w-auto object-contain sm:h-12"
              />

              <p className="mt-5 font-mono-code text-xs font-semibold tracking-wider text-cyan-300 uppercase">
                Software. AI. Automation.
              </p>

              <h3 className="mt-2 font-display text-xl font-bold text-white sm:text-2xl">
                Your Technical Partner
              </h3>

              <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
                We Build Technology That Works for Your Business.
              </p>
            </div>

            <div className="mt-6 flex items-center gap-2.5 border-t border-white/10 pt-5 text-xs text-slate-300 sm:text-sm">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-blue-400/25 bg-blue-500/10 text-cyan-300">
                <MapPin className="h-4 w-4" />
              </span>
              <span>{BUSINESS_LOCATION}</span>
            </div>
          </motion.div>

          {/* Premium GSTIN Card */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: 0.1 }}
            className="rounded-3xl bg-gradient-to-br from-blue-500/45 via-cyan-400/45 to-violet-500/45 p-px shadow-[0_24px_60px_-24px_rgba(56,189,248,0.45)] lg:col-span-7"
          >
            <div className="relative flex h-full flex-col justify-between overflow-hidden rounded-[calc(1.5rem-1px)] bg-[#070e23]/95 p-6 backdrop-blur-xl sm:p-8">
              <div className="pointer-events-none absolute -top-16 -right-16 h-48 w-48 rounded-full bg-violet-500/15 blur-3xl" />
              <div className="pointer-events-none absolute -bottom-16 -left-16 h-44 w-44 rounded-full bg-cyan-500/15 blur-3xl" />

              <div className="relative">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="inline-flex items-center gap-2.5">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-cyan-400/35 bg-gradient-to-br from-blue-500/25 via-cyan-500/20 to-violet-500/25 text-cyan-300">
                      <Landmark className="h-5 w-5" />
                    </span>
                    <div>
                      <span className="block font-mono-code text-[11px] font-semibold tracking-wider text-cyan-300 uppercase">
                        Official GSTIN
                      </span>
                      <span className="block text-sm font-semibold text-white">
                        {BUSINESS_NAME}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="mt-6 rounded-2xl border border-white/10 bg-slate-950/70 p-4 sm:p-5">
                  <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                    <div>
                      <span className="block font-mono-code text-[10px] tracking-widest text-slate-400 uppercase">
                        GST Identification Number
                      </span>
                      <p
                        aria-label="Omivian Technologies GSTIN"
                        className="mt-1.5 font-mono-code text-xl font-bold tracking-[0.12em] text-white sm:text-3xl"
                      >
                        {GSTIN_VALUE}
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={handleCopyGstin}
                      aria-label="Copy GSTIN to clipboard"
                      className="inline-flex min-w-[136px] shrink-0 cursor-pointer items-center justify-center gap-2 rounded-xl border border-cyan-400/40 bg-gradient-to-r from-blue-600/30 via-cyan-500/25 to-violet-600/30 px-4 py-2.5 text-xs font-semibold text-white transition-all duration-200 hover:-translate-y-0.5 hover:border-cyan-300/70 hover:from-blue-600/45 hover:to-violet-600/45 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300 sm:text-sm"
                    >
                      {copied ? (
                        <>
                          <Check className="h-4 w-4 text-emerald-300" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-4 w-4 text-cyan-300" />
                          <span>Copy GSTIN</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </div>

              <div className="relative mt-6 grid grid-cols-1 gap-3 border-t border-white/10 pt-5 sm:grid-cols-2">
                <div className="flex items-center gap-2.5 text-xs text-slate-300 sm:text-sm">
                  <Building2 className="h-4 w-4 shrink-0 text-blue-400" />
                  <span>
                    <strong className="text-slate-100">Business Name:</strong> {BUSINESS_NAME}
                  </span>
                </div>
                <div className="flex items-center gap-2.5 text-xs text-slate-300 sm:text-sm">
                  <MapPin className="h-4 w-4 shrink-0 text-violet-400" />
                  <span>
                    <strong className="text-slate-100">Location:</strong> {BUSINESS_LOCATION}
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* 3. Company Contact Cards */}
        <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-3">
          {contactCards.map((card, index) => {
            const Icon = card.icon
            return (
              <motion.a
                key={card.label}
                href={card.href}
                target={card.external ? '_blank' : undefined}
                rel={card.external ? 'noopener noreferrer' : undefined}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.35, delay: 0.08 + index * 0.05 }}
                className={`glass-panel group flex items-center justify-between gap-4 rounded-2xl p-5 transition-all duration-200 hover:-translate-y-0.5 ${card.accentBorder}`}
              >
                <div className="flex min-w-0 items-center gap-3.5">
                  <span
                    className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border ${card.iconBg}`}
                  >
                    <Icon className="h-5 w-5" />
                  </span>
                  <div className="min-w-0">
                    <span className="block font-mono-code text-[11px] font-semibold tracking-wider text-slate-400 uppercase">
                      {card.label}
                    </span>
                    <span className="mt-0.5 block truncate text-sm font-bold text-white sm:text-base">
                      {card.value}
                    </span>
                    <span className="mt-0.5 block text-xs text-cyan-300/90">
                      {card.actionLabel}
                    </span>
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 shrink-0 text-slate-400 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-cyan-300" />
              </motion.a>
            )
          })}
        </div>
      </div>
    </section>
  )
}
