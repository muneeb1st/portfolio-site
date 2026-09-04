import {
  fetchAllPortfolioData,
  type Project,
  type AboutData,
  type SiteSettings,
  type HeroStat,
  type ServiceShowcase,
  type PackageCardData,
  type Certificate,
  type SkillCategory,
  type TimelineItem,
  type BuildingNext,
} from '@/lib/data'
import Link from 'next/link'
import { AmbientSpotlight, MotionOrchestrator, RevealSection } from '@/components/client-only'
import { NextGenStudioConsole } from '@/components/NextGenConsole'
import { ContactForm } from '@/components/contact-form'
import { KineticBand } from '@/components/KineticBand'
import { ProjectsListClient } from '@/components/projects-client'
import { SiteHeader } from '@/components/SiteHeader'
import { MobileHeroDeck } from '@/components/MobileHeroDeck'
import { MobileSkillMatrix } from '@/components/MobileSkillMatrix'
import { MobileBottomDock } from '@/components/MobileBottomDock'
import { 
  Sparkles, 
  FileText, 
  Code2, 
  ArrowRight,
  Globe,
  Share2,
  Award,
  ExternalLink,
  Milestone,
  Compass,
  Calendar,
  CheckCircle2,
  Terminal,
  Cpu,
  Database,
} from 'lucide-react'

export const dynamic = 'force-dynamic'
export const revalidate = 0

function splitName(name: string | null) {
  const cleanName = name?.trim() || 'Muneeb Ur Rehman'
  const [firstName] = cleanName.split(' ')
  return { cleanName, firstName: firstName || 'Muneeb' }
}

function SectionIntro({
  label,
  title,
  children,
  align = 'left',
}: {
  label: string
  title: string
  children?: React.ReactNode
  align?: 'left' | 'center'
}) {
  return (
    <div className={align === 'center' ? 'section-intro mx-auto text-center' : 'section-intro'}>
      <div className="inline-flex items-center gap-2 rounded-full border border-[#ffd98c]/30 bg-[#ffd98c]/10 px-3 py-1 text-xs font-mono font-bold tracking-widest text-[#ffd98c] uppercase mb-3">
        <Sparkles className="h-3 w-3" />
        {label}
      </div>
      <h2 className="font-display text-3xl md:text-5xl font-bold tracking-tight text-white">{title}</h2>
      {children ? <div className="mt-4 text-base md:text-lg text-stone-300/80 max-w-3xl leading-relaxed">{children}</div> : null}
    </div>
  )
}

function Header() {
  return <SiteHeader />
}

function HeroSection({
  about,
  siteSettings,
  heroStats,
}: {
  about: Required<AboutData>
  siteSettings: SiteSettings
  heroStats: HeroStat[]
}) {
  const { cleanName } = splitName(about.name)
  const availabilityText = siteSettings.hero_badge?.trim() || 'Available for freelance'
  const heroTitle = siteSettings.hero_title?.trim() || 'I build web apps, AI workflows, and software that actually ships.'

  return (
    <section className="relative mx-auto max-w-7xl px-4 pt-20 pb-10 sm:px-6 sm:pt-36 sm:pb-20">
      {/* Mobile Dedicated Hero Experience (< lg) */}
      <MobileHeroDeck
        cleanName={cleanName}
        profileImage={about.profile_image_url}
        availabilityText={availabilityText}
        heroTitle={heroTitle}
      />

      {/* Desktop Main Hero Header & Interactive Studio Console (>= lg) */}
      <div className="hidden lg:grid grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-7 space-y-6">
          <RevealSection immediate>
            <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-1.5 text-xs font-mono font-medium text-emerald-400 backdrop-blur-md mb-4">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
              </span>
              <span>{availabilityText}</span>
            </div>

            <h1 className="font-display text-4xl lg:text-[54px] font-bold tracking-tight text-white leading-[1.14]">
              {heroTitle.includes('AI workflows') ? (
                <>
                  {heroTitle.split('AI workflows')[0]}
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#ffd98c] via-[#fff0c7] to-[#ffd98c]">
                    AI workflows
                  </span>
                  {heroTitle.split('AI workflows')[1]}
                </>
              ) : (
                heroTitle
              )}
            </h1>
          </RevealSection>

          <RevealSection immediate className="space-y-4 text-base md:text-lg text-stone-300/90 max-w-2xl leading-relaxed">
            <p>
              Hi, I&apos;m <strong className="text-white font-semibold">{cleanName}</strong> — a Computer Science student and Full-Stack Developer specializing in high-performance Next.js 15 systems, Supabase architectures, and custom AI chatbot agents.
            </p>
          </RevealSection>

          {/* Quick Hero Actions */}
          <RevealSection immediate className="flex flex-wrap items-center gap-3 sm:gap-4 pt-2">
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-full border border-[#ffd98c]/50 bg-gradient-to-r from-[#ffd98c] via-[#f5c76d] to-[#e5b358] px-6 py-3 text-xs font-mono font-bold !text-[#080706] shadow-[0_0_20px_rgba(255,217,140,0.3)] transition-all hover:shadow-[0_0_25px_rgba(255,217,140,0.45)] hover:scale-105 active:scale-95"
            >
              <span className="font-bold !text-[#080706]">Work With Me</span>
              <ArrowRight className="h-3.5 w-3.5 !text-[#080706]" />
            </a>

            <a
              href="#work"
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-5 py-3 text-xs font-mono font-semibold text-stone-200 backdrop-blur-md transition-all hover:border-[#ffd98c]/40 hover:bg-white/10 hover:text-white"
            >
              <Code2 className="h-3.5 w-3.5 text-[#ffd98c]" />
              <span>View Projects</span>
            </a>

            <Link
              href="/resume"
              className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.02] px-4 py-3 text-xs font-mono font-semibold text-stone-400 transition-all hover:border-white/20 hover:text-white hover:bg-white/5"
            >
              <FileText className="h-3.5 w-3.5 text-stone-400" />
              <span>Live Resume</span>
            </Link>
          </RevealSection>
        </div>

        {/* Live Interactive Studio Console */}
        <div className="lg:col-span-5 flex justify-center lg:justify-end">
          <RevealSection immediate className="w-full max-w-lg">
            <NextGenStudioConsole 
              cleanName={cleanName} 
              profileImage={about.profile_image_url} 
            />
          </RevealSection>
        </div>
      </div>

      {/* Proof Bar Metric Nodes */}
      {heroStats && heroStats.length > 0 && (
        <RevealSection immediate className="mt-10 sm:mt-16">
          <div className={`grid gap-3 sm:gap-4 p-4 sm:p-6 rounded-3xl border border-white/10 bg-gradient-to-b from-white/[0.04] to-transparent backdrop-blur-xl ${
            heroStats.length === 1 
              ? 'grid-cols-1 max-w-sm mx-auto'
              : heroStats.length === 2 
                ? 'grid-cols-2 max-w-2xl mx-auto'
                : heroStats.length === 3
                  ? 'grid-cols-1 sm:grid-cols-3'
                  : 'grid-cols-2 lg:grid-cols-4'
          }`}>
            {heroStats.map((stat) => {
              const cleanValue = stat.value.replace(/\s*-\s*/g, ' - ').trim()
              return (
                <div 
                  key={stat.id} 
                  className="flex flex-col items-center justify-center text-center p-4 sm:p-5 rounded-2xl bg-white/[0.02] border border-white/5 hover:border-white/15 transition-all"
                >
                  <strong className="block font-display text-2xl sm:text-3xl md:text-4xl font-bold text-[#ffd98c] tracking-tight leading-none whitespace-nowrap">
                    {cleanValue}
                  </strong>
                  <span className="block text-[11px] sm:text-xs font-mono text-stone-300 mt-2 uppercase tracking-wider leading-snug max-w-[220px] text-center">
                    {stat.label}
                  </span>
                </div>
              )
            })}
          </div>
        </RevealSection>
      )}
    </section>
  )
}

function WorkSection({ projects }: { projects: Project[] }) {
  return (
    <RevealSection id="work" className="mx-auto max-w-7xl px-4 py-20 sm:px-6" immediate>
      <SectionIntro
        label="Selected Work"
        title="Projects with real architecture, decisions, and shipped links."
      >
        <p>
          A verification layer for production craftsmanship: ultra-responsive frontends, Supabase-backed real-time databases, AI agents, and live public deployments.
        </p>
      </SectionIntro>
      <ProjectsListClient projects={projects} />
    </RevealSection>
  )
}

function SkillStackSection({ categories }: { categories: SkillCategory[] }) {
  if (!categories || categories.length === 0) return null

  const getCategoryIcon = (index: number) => {
    switch (index) {
      case 0:
        return <Code2 className="h-4 w-4 text-[#ffd98c]" />
      case 1:
        return <Database className="h-4 w-4 text-[#ffd98c]" />
      case 2:
        return <Cpu className="h-4 w-4 text-[#ffd98c]" />
      default:
        return <Terminal className="h-4 w-4 text-[#ffd98c]" />
    }
  }

  return (
    <RevealSection id="skills" className="mx-auto max-w-7xl px-4 py-16 sm:py-20 sm:px-6" immediate>
      <SectionIntro
        label="Technical Matrix"
        title="Production tools, frameworks & competencies."
      >
        <p>
          Architected around modern, resilient technologies designed for rapid execution, sub-second latency, and deterministic reliability.
        </p>
      </SectionIntro>

      {/* Mobile Interactive Matrix Deck */}
      <MobileSkillMatrix categories={categories} />

      {/* Desktop 4-Column Grid */}
      <div className="hidden md:grid grid-cols-2 lg:grid-cols-4 gap-5 mt-12">
        {categories.map((cat, idx) => (
          <div
            key={cat.title || idx}
            className="rounded-2xl border border-white/10 bg-gradient-to-b from-white/[0.03] to-transparent p-6 hover:border-[#ffd98c]/30 transition-all flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center gap-2.5 pb-4 border-b border-white/10 mb-4">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 bg-white/5">
                  {getCategoryIcon(idx)}
                </div>
                <h4 className="font-display text-base font-bold text-white tracking-wide">{cat.title}</h4>
              </div>

              <div className="flex flex-wrap gap-2">
                {cat.skills.map((skill) => (
                  <span
                    key={skill}
                    className="inline-flex items-center rounded-lg border border-white/10 bg-white/[0.02] px-3 py-1.5 text-xs font-mono text-stone-300 hover:border-[#ffd98c]/40 hover:text-white transition-all"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </RevealSection>
  )
}

function CertificatesSection({ certificates }: { certificates: Certificate[] }) {
  if (!certificates || certificates.length === 0) return null

  return (
    <RevealSection id="certificates" className="mx-auto max-w-7xl px-4 py-20 sm:px-6" immediate>
      <SectionIntro
        label="Credentials & Certifications"
        title="Verified qualifications and technical milestones."
      >
        <p>
          Official certifications recognizing proficiency in international communication, full-stack software architecture, and cloud deployment.
        </p>
      </SectionIntro>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-12">
        {certificates.map((cert) => (
          <div
            key={cert.id}
            className="group relative rounded-2xl border border-white/10 bg-gradient-to-b from-[#12151f]/80 to-[#0a0c12]/90 p-6 sm:p-7 hover:border-[#ffd98c]/40 transition-all flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between gap-2 mb-4">
                <div className="inline-flex items-center gap-1.5 rounded-full border border-[#ffd98c]/30 bg-[#ffd98c]/10 px-3 py-1 text-[11px] font-mono font-bold text-[#ffd98c]">
                  <Award className="h-3.5 w-3.5 text-[#ffd98c]" />
                  Verified Credential
                </div>
                {cert.issue_date && (
                  <div className="flex items-center gap-1 text-xs font-mono text-stone-400">
                    <Calendar className="h-3 w-3 text-stone-500" />
                    <span>{cert.issue_date}</span>
                  </div>
                )}
              </div>

              <h4 className="font-display text-lg font-bold text-white group-hover:text-[#ffd98c] transition-colors leading-snug">
                {cert.title}
              </h4>

              <p className="mt-2 text-xs font-mono text-stone-400">
                Issued by <span className="text-stone-300 font-semibold">{cert.issuer}</span>
              </p>
            </div>

            <div className="mt-6 pt-4 border-t border-white/5 flex items-center justify-between">
              {cert.credential_url ? (
                <a
                  href={cert.credential_url}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-mono font-bold text-[#ffd98c] hover:underline"
                >
                  <span>Verify Record</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              ) : (
                <span className="inline-flex items-center gap-1.5 text-xs font-mono text-emerald-400">
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  Authenticated
                </span>
              )}
            </div>
          </div>
        ))}
      </div>
    </RevealSection>
  )
}

function ServicesSection({ serviceShowcases, offerPackages }: { serviceShowcases: ServiceShowcase[]; offerPackages: PackageCardData[] }) {
  return (
    <RevealSection id="services" className="mx-auto max-w-7xl px-4 py-20 sm:px-6" immediate>
      <SectionIntro
        label="Services &amp; Scope"
        title="Two focused offerings engineered with absolute polish."
      >
        <p>
          Positioned for clear ROI: bespoke high-conversion websites and custom AI chatbot systems that automate client qualification.
        </p>
      </SectionIntro>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-12">
        {serviceShowcases.map((service) => (
          <div 
            key={service.id} 
            className="group relative flex flex-col justify-between rounded-3xl border border-white/10 bg-gradient-to-b from-[#141822]/90 to-[#0a0d14]/95 p-7 md:p-9 shadow-2xl backdrop-blur-xl transition-all hover:border-[#ffd98c]/40 hover:-translate-y-1"
          >
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-[11px] font-mono text-[#ffd98c] mb-4">
                {service.eyebrow}
              </div>
              <h3 className="font-display text-2xl md:text-3xl font-bold text-white group-hover:text-[#ffd98c] transition-colors">
                {service.title}
              </h3>
              <p className="mt-3 text-sm text-stone-300 leading-relaxed">
                {service.summary}
              </p>
              <ul className="mt-6 space-y-2.5 border-t border-white/5 pt-6 text-xs font-mono text-stone-400">
                {service.deliverables.map((item, idx) => (
                  <li key={idx} className="flex items-center gap-2.5">
                    <span className="text-[#ffd98c]">✔</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="mt-8 pt-6 border-t border-white/5 flex items-center justify-between">
              <span className="text-xs font-mono text-stone-400">Verified: <strong className="text-white">{service.highlight}</strong></span>
              <a href="#contact" className="text-xs font-mono font-semibold text-[#ffd98c] group-hover:underline flex items-center gap-1">
                <span>Inquire</span>
                <span>&rarr;</span>
              </a>
            </div>
          </div>
        ))}
      </div>

      {offerPackages && offerPackages.length > 0 && (
        <div className="mt-16">
          <h3 className="text-center font-display text-2xl font-bold text-white mb-8">
            Structured Sprint Packages
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {offerPackages.map((pkg) => (
              <div key={pkg.id} className="rounded-2xl border border-white/10 bg-white/[0.02] p-5 flex flex-col justify-between hover:border-white/20 transition-all">
                <div>
                  <div className="flex items-center justify-between text-xs font-mono text-[#ffd98c] mb-2">
                    <span>{pkg.family}</span>
                    <span>{pkg.timeline}</span>
                  </div>
                  <h4 className="font-display text-lg font-bold text-white">{pkg.title}</h4>
                  <p className="text-xs text-stone-400 mt-2 leading-relaxed">{pkg.pitch}</p>
                </div>
                <div className="mt-4 pt-3 border-t border-white/5">
                  <span className="text-[10px] font-mono text-stone-300 uppercase block tracking-wider">Best For:</span>
                  <p className="text-xs font-mono text-stone-300 mt-1">{pkg.bestFor}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </RevealSection>
  )
}

function TimelineSection({ timelineItems }: { timelineItems: TimelineItem[] }) {
  if (!timelineItems || timelineItems.length === 0) return null

  return (
    <RevealSection id="timeline" className="mx-auto max-w-7xl px-4 py-16 sm:py-20 sm:px-6" immediate>
      <SectionIntro
        label="Engineering Journey"
        title="From CS fundamentals to production delivery."
      >
        <p>
          The chronological progression of skills, architectural paradigms, and software systems built over time.
        </p>
      </SectionIntro>

      {/* Mobile Dedicated Vertical Timeline with glowing nodes */}
      <div className="md:hidden mt-8 relative pl-6 space-y-4 before:absolute before:left-2 before:top-3 before:bottom-3 before:w-0.5 before:bg-gradient-to-b before:from-[#ffd98c] before:via-[#8fcad0] before:to-[#ffd98c]/20">
        {timelineItems.map((item, idx) => (
          <div key={item.id || idx} className="relative">
            {/* Glowing Node Marker */}
            <div className="absolute -left-[23px] top-1.5 flex h-5 w-5 items-center justify-center rounded-full bg-[#08090c] border-2 border-[#ffd98c] shadow-[0_0_12px_rgba(255,217,140,0.5)]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#ffd98c]" />
            </div>

            <div className="rounded-2xl border border-white/10 bg-gradient-to-b from-[#141822]/95 to-[#0b0d13]/98 p-4 shadow-lg backdrop-blur-xl space-y-2">
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#ffd98c]/30 bg-[#ffd98c]/10 px-2.5 py-0.5 font-mono text-[11px] font-bold text-[#ffd98c]">
                  <Milestone className="h-3 w-3" />
                  {item.phase}
                </span>
                <span className="text-[10px] font-mono text-stone-400">Step 0{idx + 1}</span>
              </div>
              <p className="text-xs text-stone-200 leading-relaxed font-sans">{item.description}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Desktop Grid Layout */}
      <div className="hidden md:grid grid-cols-2 lg:grid-cols-4 gap-5 mt-12">
        {timelineItems.map((item, idx) => (
          <div
            key={item.id || idx}
            className="rounded-2xl border border-white/10 bg-gradient-to-b from-white/[0.03] to-transparent p-6 hover:border-[#ffd98c]/30 transition-all flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between mb-4">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#ffd98c]/30 bg-[#ffd98c]/10 px-3 py-1 font-mono text-xs font-bold text-[#ffd98c]">
                  <Milestone className="h-3 w-3" />
                  {item.phase}
                </span>
                <span className="text-xs font-mono text-stone-500">0{idx + 1}</span>
              </div>
              <p className="text-sm text-stone-300 leading-relaxed font-sans">{item.description}</p>
            </div>
          </div>
        ))}
      </div>
    </RevealSection>
  )
}

function RoadmapSection({ buildingNext }: { buildingNext: BuildingNext[] }) {
  if (!buildingNext || buildingNext.length === 0) return null

  return (
    <RevealSection id="roadmap" className="mx-auto max-w-7xl px-4 py-20 sm:px-6" immediate>
      <SectionIntro
        label="Lab &amp; Roadmap"
        title="What I'm building next."
      >
        <p>
          Active research and production-grade prototypes currently on the workbench, testing new patterns in AI automation and interactive interfaces.
        </p>
      </SectionIntro>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
        {buildingNext.map((item) => (
          <div
            key={item.id}
            className="rounded-2xl border border-white/10 bg-gradient-to-b from-white/[0.03] to-transparent p-6 hover:border-[#ffd98c]/30 transition-all flex flex-col justify-between"
          >
            <div>
              <div className="inline-flex items-center gap-1.5 rounded-full border border-cyan-400/30 bg-cyan-400/10 px-2.5 py-1 text-[11px] font-mono text-cyan-300 mb-3">
                <Compass className="h-3 w-3" />
                Active Prototype
              </div>
              <h4 className="font-display text-lg font-bold text-white mb-2">{item.title}</h4>
              <p className="text-xs text-stone-400 leading-relaxed">{item.description}</p>
            </div>

            <div className="flex flex-wrap gap-1.5 mt-6 pt-4 border-t border-white/5">
              {item.tags.map((tag) => (
                <span key={tag} className="text-[10px] font-mono text-stone-400 bg-white/5 px-2 py-0.5 rounded">
                  {tag}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </RevealSection>
  )
}

function ProcessSection() {
  const steps = [
    { num: '01', title: 'Discovery & Blueprint', desc: 'Define goals, target audience, technical constraints, and exact milestones before writing a single line of code.' },
    { num: '02', title: 'Architecture & Design', desc: 'Build the core database schema, API endpoints, typographic hierarchy, and responsive UI components with sub-pixel polish.' },
    { num: '03', title: 'Iterative Engineering', desc: 'Implement core functionality, live state management, security rules, and real-time database synchronizations.' },
    { num: '04', title: 'Production Verification', desc: 'Lighthouse audit, SEO optimization, responsive stress tests, and automated deployment to global edge infrastructure.' },
  ]

  return (
    <RevealSection id="process" className="mx-auto max-w-7xl px-4 py-20 sm:px-6" immediate>
      <SectionIntro
        label="Methodology"
        title="Predictable, high-velocity software engineering."
      >
        <p>
          Every build follows a battle-tested protocol that guarantees clean code, rapid delivery, and transparent communication.
        </p>
      </SectionIntro>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-12">
        {steps.map((s) => (
          <div key={s.num} className="rounded-2xl border border-white/10 bg-white/[0.02] p-6 hover:border-[#ffd98c]/30 transition-all">
            <span className="font-mono text-2xl font-bold text-[#ffd98c] block mb-3">{s.num}</span>
            <h4 className="font-display text-base font-bold text-white mb-2">{s.title}</h4>
            <p className="text-xs text-stone-400 leading-relaxed">{s.desc}</p>
          </div>
        ))}
      </div>
    </RevealSection>
  )
}

function AboutSection({ about }: { about: Required<AboutData> }) {
  const { cleanName } = splitName(about.name)

  return (
    <RevealSection id="about" className="mx-auto max-w-7xl px-4 py-20 sm:px-6" immediate>
      <SectionIntro
        label="Background &amp; Ethos"
        title={`Meet ${cleanName}`}
      >
        <p>
          A Computer Science undergraduate with a builder mindset — combining academic rigor with hands-on production engineering.
        </p>
      </SectionIntro>

      <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-7 space-y-6 text-sm sm:text-base text-stone-300 leading-relaxed">
          <p>
            {about.bio || "I'm a full-stack engineer and AI specialist who builds production-ready web apps and automated systems. I combine modern frontend frameworks with robust backend architectures and AI-driven automation."}
          </p>
          <p>
            {about.tagline || "My approach centers on rapid execution, clean software architecture, and delivering high-value digital solutions that solve real business bottlenecks."}
          </p>

          <div className="flex flex-wrap gap-3 pt-4">
            {about.github_url && (
              <a
                href={about.github_url}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs font-mono font-semibold text-stone-300 hover:border-white/30 hover:text-white"
              >
                <Code2 className="h-4 w-4 text-[#ffd98c]" /> GitHub Profile
              </a>
            )}
            {about.linkedin_url && (
              <a
                href={about.linkedin_url}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs font-mono font-semibold text-stone-300 hover:border-white/30 hover:text-white"
              >
                <Globe className="h-4 w-4 text-[#ffd98c]" /> LinkedIn
              </a>
            )}
            {about.twitter_url && (
              <a
                href={about.twitter_url}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs font-mono font-semibold text-stone-300 hover:border-white/30 hover:text-white"
              >
                <Share2 className="h-4 w-4 text-[#ffd98c]" /> X / Twitter
              </a>
            )}
          </div>
        </div>

        <div className="lg:col-span-5 rounded-3xl border border-white/10 bg-gradient-to-b from-[#141822]/90 to-[#0a0d14]/95 p-7 md:p-8 space-y-4">
          <span className="text-xs font-mono font-bold text-[#ffd98c] uppercase tracking-wider block">
            Direct Availability
          </span>
          <h4 className="font-display text-2xl font-bold text-white">Let&apos;s talk about your next build</h4>
          <p className="text-sm text-stone-400 leading-relaxed">
            Currently accepting new projects for full-stack applications, conversion redesigns, and AI automation systems.
          </p>
          <a
            href="#contact"
            className="inline-flex items-center gap-2 rounded-full border border-[#ffd98c]/50 bg-gradient-to-r from-[#ffd98c] via-[#f5c76d] to-[#e5b358] px-6 py-3 text-xs font-mono font-bold !text-[#080706] shadow-[0_0_20px_rgba(255,217,140,0.3)] hover:shadow-[0_0_25px_rgba(255,217,140,0.45)] hover:scale-105 transition-all"
          >
            <span className="font-bold !text-[#080706]">Start a Conversation</span>
            <ArrowRight className="h-4 w-4 !text-[#080706]" />
          </a>
        </div>
      </div>
    </RevealSection>
  )
}

function ContactSection({ siteSettings, about }: { siteSettings: SiteSettings; about: Required<AboutData> }) {
  const contactTitle = siteSettings.contact_title?.trim() || "Ready to build something exceptional?"
  const contactSubtitle = siteSettings.contact_subtitle?.trim() || "Fill out the brief below and I'll respond with a clear project proposal, scope breakdown, and technical timeline within 24 hours."

  return (
    <RevealSection id="contact" className="mx-auto max-w-7xl px-4 py-20 sm:px-6" immediate>
      <SectionIntro
        label="Direct Inquiries"
        title={contactTitle}
      >
        <p>{contactSubtitle}</p>
      </SectionIntro>

      <div className="mt-12">
        <ContactForm 
          contactEmail={about.email}
          contactTitle={contactTitle}
          contactSubtitle={contactSubtitle}
        />
      </div>
    </RevealSection>
  )
}

function Footer({ about, siteSettings }: { about: Required<AboutData>; siteSettings: SiteSettings }) {
  const { cleanName } = splitName(about.name)
  const footerNote = siteSettings.footer_text?.trim() || "Engineered for maximum performance."

  return (
    <footer className="border-t border-white/10 bg-[#06070a] pt-12 pb-28 md:pb-12">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-4 text-center sm:px-6 md:flex-row md:text-left">
        <div>
          <span className="font-display text-lg font-bold text-white">{cleanName}</span>
          <p className="text-xs font-mono text-stone-400 mt-1">Full-Stack Engineer &amp; AI Architect</p>
        </div>
        <p className="text-xs font-mono text-stone-500">
          &copy; {new Date().getFullYear()} {cleanName}. {footerNote}
        </p>
      </div>
    </footer>
  )
}

export default async function HomePage() {
  const data = await fetchAllPortfolioData()

  return (
    <div className="relative min-h-screen bg-[#08090c] text-stone-100 selection:bg-[#ffd98c] selection:text-black">
      <AmbientSpotlight />
      <MotionOrchestrator />
      <Header />

      <main>
        <HeroSection about={data.about} siteSettings={data.siteSettings} heroStats={data.heroStats} />
        <KineticBand tickerItems={data.siteSettings.ticker_items} />
        <WorkSection projects={data.projects} />
        <SkillStackSection categories={data.skillCategories} />
        <CertificatesSection certificates={data.certificates} />
        <ServicesSection serviceShowcases={data.serviceShowcases} offerPackages={data.offerPackages} />
        <TimelineSection timelineItems={data.timelineItems} />
        <RoadmapSection buildingNext={data.buildingNext} />
        <ProcessSection />
        <AboutSection about={data.about} />
        <ContactSection siteSettings={data.siteSettings} about={data.about} />
      </main>

      <Footer about={data.about} siteSettings={data.siteSettings} />
      <MobileBottomDock />
    </div>
  )
}
