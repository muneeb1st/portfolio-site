import { supabase, isSupabaseConfigured } from './supabase'

export interface Project {
  id: string
  title: string
  description: string
  technologies: string[]
  image_url: string | null
  demo_url: string | null
  github_url: string | null
  featured: boolean
}

export interface Certificate {
  id: string
  title: string
  issuer: string
  issue_date: string
  credential_url: string | null
}

export interface AboutData {
  name: string | null
  tagline: string | null
  bio: string | null
  email: string | null
  profile_image_url: string | null
  github_url: string | null
  linkedin_url: string | null
  twitter_url: string | null
}

export interface SkillRow {
  id: string
  name: string
  category: string | null
  proficiency: number | null
}

export interface SiteSettings {
  id: string
  hero_title: string
  hero_badge: string
  contact_title: string
  contact_subtitle: string
  footer_text: string
  ticker_items: string[]
}

export interface HeroStat {
  id: string
  value: string
  label: string
  order_num: number
}

export interface TimelineItem {
  id: string
  phase: string
  description: string
  order_num: number
}

export interface SkillCategory {
  title: string
  skills: string[]
}

export interface ServiceShowcase {
  id: string
  eyebrow: string
  title: string
  summary: string
  highlight: string
  deliverables: string[]
  accent: string
  tags: string[]
}

export interface PackageCardData {
  id: string
  family: string
  title: string
  pitch: string
  bestFor: string
  timeline: string
  deliverables: string[]
  accent: string
}

export interface BuildingNext {
  id: string
  title: string
  description: string
  tags: string[]
  accent: string
}

export const fallbackSiteSettings: SiteSettings = {
  id: 'fallback-site-settings',
  hero_title: 'I build fast, polished web apps and AI automations.',
  hero_badge: 'Available for projects',
  contact_title: "Got a project in mind? Let's build it.",
  contact_subtitle:
    'Tell me what you need - a website, a chatbot, or both. I will get back to you with a clear plan and timeline.',
  footer_text: 'Built with Next.js, Supabase, and a lot of late nights.',
  ticker_items: [
    'React', 'Next.js', 'TypeScript', 'Python', 'Tailwind CSS',
    'Supabase', 'Node.js', 'AI Chatbots', 'Responsive Design', 'Git & GitHub', 'AWS', 'REST APIs',
  ],
}

export const fallbackAbout: Required<AboutData> = {
  name: 'Muneeb Ur Rehman',
  tagline: 'CS student and full-stack developer focused on Next.js, Supabase, Python, and practical AI workflows.',
  bio: 'I learn by building real products: responsive interfaces, Supabase-backed apps, contact workflows, and AI assistants that solve clear problems. Right now I am focused on frontend/full-stack roles, AI automation projects, and stronger public case studies.',
  profile_image_url: null,
  email: 'muneeb@example.com',
  github_url: 'https://github.com/muneeb1st',
  linkedin_url: null,
  twitter_url: null,
}

export const fallbackProjects: Project[] = [
  {
    id: 'portfolio-site',
    title: 'CMS-backed portfolio website',
    description: 'A portfolio built with Next.js and Supabase to manage projects, services, certificates, and contact inquiries from one place. I built the responsive UI, project system, admin content editing, contact form, and AI assistant integration so the site can support job applications and freelance outreach without hardcoded updates.',
    technologies: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Supabase'],
    image_url: null,
    demo_url: null,
    github_url: 'https://github.com/muneeb1st/portfolio-site',
    featured: true,
  },
  {
    id: 'ar-cafe',
    title: 'AR Cafe Website',
    description: 'A premium restaurant website with animated customer reviews, dynamic menu management, and a brand-focused design. Built with Next.js and Supabase with a full admin panel for the business owner.',
    technologies: ['Next.js', 'Supabase', 'Responsive Design', 'Admin Panel'],
    image_url: null,
    demo_url: null,
    github_url: null,
    featured: true,
  },
  {
    id: 'ai-chatbot-system',
    title: 'AI Chatbot System',
    description: 'A self-hosted AI assistant deployed on AWS that connects to Discord for real-time conversations. Features custom conversation flows, server management, and multi-channel support.',
    technologies: ['Python', 'AWS', 'Discord API', 'AI/LLM'],
    image_url: null,
    demo_url: null,
    github_url: null,
    featured: true,
  },
]

export const fallbackSkills = ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Python', 'Supabase', 'Node.js', 'AI Automation']

export const fallbackCertificates: Certificate[] = [
  {
    id: 'cert-1',
    title: 'EF SET English Proficiency Certificate (C2 Proficient)',
    issuer: 'EF Standard English Test',
    issue_date: '2025-12',
    credential_url: 'https://www.efset.org',
  },
  {
    id: 'cert-2',
    title: 'Full-Stack Software Development & Cloud Systems',
    issuer: 'Independent Engineering & NFC-IET',
    issue_date: '2025-08',
    credential_url: null,
  },
  {
    id: 'cert-3',
    title: 'AWS Cloud Foundations & Serverless Architectures',
    issuer: 'AWS Training & Cloud Practitioner Path',
    issue_date: '2025-05',
    credential_url: null,
  },
]

export const fallbackSkillCategories: SkillCategory[] = [
  { title: 'Frontend', skills: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'HTML/CSS', 'Responsive Design'] },
  { title: 'Backend & Data', skills: ['Python', 'Node.js', 'Supabase', 'PostgreSQL', 'REST APIs'] },
  { title: 'AI & Automation', skills: ['LLM Integration', 'Chatbot Systems', 'AI Agents', 'Discord Bots', 'Prompt Engineering'] },
  { title: 'Tools & Deployment', skills: ['Git', 'GitHub', 'Vercel', 'AWS', 'VS Code', 'Figma'] },
]

export const heroSignals: HeroStat[] = [
  { id: 'hero-stat-1', value: '990+', label: 'GitHub contributions in the last year', order_num: 1 },
  { id: 'hero-stat-2', value: 'Self-Taught', label: 'Learned web development, AI, and deployment independently', order_num: 2 },
  { id: 'hero-stat-3', value: 'CS Student', label: 'Studying Computer Science at NFC-IET, Multan', order_num: 3 },
  { id: 'hero-stat-4', value: 'Full-Stack', label: 'Next.js 15, Supabase, Python & AI Automation', order_num: 4 },
]

export const fallbackTimelineItems: TimelineItem[] = [
  { id: 'timeline-1', phase: 'Phase 1', description: 'Started CS at NFC-IET and began learning programming independently - HTML, CSS, Python, JavaScript.', order_num: 1 },
  { id: 'timeline-2', phase: 'Phase 2', description: 'Built first full-stack projects with Next.js and Supabase. Shipped a restaurant site and a student portal.', order_num: 2 },
  { id: 'timeline-3', phase: 'Phase 3', description: 'Deployed AI chatbot systems on AWS. Integrated LLMs with Discord and built custom automation flows.', order_num: 3 },
  { id: 'timeline-4', phase: 'Now', description: 'Building this portfolio and offering web development and AI chatbot services to real clients.', order_num: 4 },
]

export const serviceShowcases: ServiceShowcase[] = [
  {
    id: 'website-showcase',
    eyebrow: 'Website Systems',
    title: 'Signature websites that feel like a product launch, not a template.',
    summary: 'Custom portfolio, brand, and business sites with cinematic motion, strong hierarchy, sharp copy layout, and conversion-aware journeys.',
    highlight: 'Perfect for founders, agencies, consultants, personal brands, and modern businesses that need an unforgettable first impression.',
    deliverables: ['Creative direction', 'Custom UI build', 'Lead capture flow', 'Responsive polish'],
    accent: '247, 178, 77',
    tags: ['Storytelling', 'Performance', 'Premium Branding'],
  },
  {
    id: 'chatbot-showcase',
    eyebrow: 'Business Chatbots',
    title: 'AI chatbot experiences that answer faster, qualify leads, and save your team time.',
    summary: 'Smart chatbot systems for websites and business workflows with branded conversations, lead qualification, FAQ handling, and automation handoffs.',
    highlight: 'Ideal for clinics, service businesses, local brands, support teams, and companies that want fast customer communication without sounding robotic.',
    deliverables: ['Conversation flow', 'Lead routing', 'Business FAQ logic', 'Deployment support'],
    accent: '93, 226, 231',
    tags: ['Lead Qualification', 'Support Automation', 'Branded UX'],
  },
]

export const offerPackages: PackageCardData[] = [
  {
    id: 'starter-site',
    family: 'Web Development',
    title: 'Starter Site',
    pitch: 'A clean, modern landing page or portfolio site for personal brands, small businesses, or anyone who needs a strong online presence fast.',
    bestFor: 'Best for: founders, freelancers, local businesses',
    timeline: 'Delivery: 1-2 weeks',
    deliverables: ['Custom design', 'Mobile responsive', 'Contact form', 'SEO setup'],
    accent: '247, 178, 77',
  },
  {
    id: 'full-brand-site',
    family: 'Web Development',
    title: 'Full Brand Site',
    pitch: 'A multi-page website with custom animations, stronger storytelling, and conversion-focused structure for businesses ready to look professional.',
    bestFor: 'Best for: growing businesses, agencies, professionals',
    timeline: 'Delivery: 2-4 weeks',
    deliverables: ['Multi-page build', 'Custom animations', 'CMS integration', 'Performance optimized'],
    accent: '255, 122, 89',
  },
  {
    id: 'lead-chatbot',
    family: 'AI Chatbots',
    title: 'Lead Capture Bot',
    pitch: 'A smart chatbot for your website that greets visitors, answers common questions, collects leads, and routes serious inquiries to you automatically.',
    bestFor: 'Best for: service businesses, clinics, consultants',
    timeline: 'Delivery: 1-2 weeks',
    deliverables: ['Custom Q&A flow', 'Lead capture', 'Email notifications', 'Easy deployment'],
    accent: '93, 226, 231',
  },
  {
    id: 'support-bot',
    family: 'AI Chatbots',
    title: 'Support Assistant',
    pitch: 'An advanced AI chatbot that handles customer support, booking inquiries, and FAQ responses with natural conversation and your brand voice.',
    bestFor: 'Best for: teams, clinics, e-commerce',
    timeline: 'Delivery: 2-3 weeks',
    deliverables: ['Knowledge base setup', 'Booking integration', 'Multi-channel support', 'Analytics dashboard'],
    accent: '126, 166, 255',
  },
]

export const buildingNext: BuildingNext[] = [
  { id: 'real-estate-demo', title: 'Real Estate Platform', description: 'A property showcase site with interactive maps and agent booking flows.', tags: ['Next.js', 'Maps API', 'Lead Funnels'], accent: '247, 178, 77' },
  { id: 'clinic-chatbot', title: 'Healthcare Chatbot', description: 'A patient-facing AI assistant for appointment booking and FAQ handling.', tags: ['AI/LLM', 'Healthcare', 'Booking Logic'], accent: '93, 226, 231' },
  { id: 'ecommerce-bot', title: 'E-Commerce Assistant', description: 'A product recommendation chatbot with cart integration and order tracking.', tags: ['E-Commerce', 'AI Agent', 'WhatsApp'], accent: '126, 166, 255' },
]

function toStringArray(value: unknown): string[] {
  if (Array.isArray(value)) {
    return value.filter((item): item is string => typeof item === 'string' && item.trim().length > 0)
  }
  if (typeof value === 'string' && value.trim()) {
    return value.split(',').map((item) => item.trim()).filter(Boolean)
  }
  return []
}

function normalizeBio(value: unknown) {
  const bio = typeof value === 'string' ? value.trim() : ''
  return bio || fallbackAbout.bio
}

function normalizeHeroTitle(value: unknown) {
  const title = typeof value === 'string' ? value.trim() : ''
  return title || fallbackSiteSettings.hero_title
}

function normalizeTagline(value: unknown) {
  const tagline = typeof value === 'string' ? value.trim() : ''
  return tagline || fallbackAbout.tagline
}

function normalizeProject(row: Record<string, unknown>): Project {
  const title = String(row.title ?? '').trim()
  const description = String(row.description ?? '').trim()
  const id = String(row.id ?? title)

  return {
    id,
    title: title || 'Untitled Project',
    description: description || '',
    technologies: toStringArray(row.technologies),
    image_url: typeof row.image_url === 'string' && row.image_url.trim() ? row.image_url : null,
    demo_url: typeof row.demo_url === 'string' && row.demo_url.trim() ? row.demo_url : null,
    github_url: typeof row.github_url === 'string' && row.github_url.trim() ? row.github_url : null,
    featured: Boolean(row.featured),
  }
}

async function fetchProjects(): Promise<Project[]> {
  if (!isSupabaseConfigured) return fallbackProjects
  try {
    const { data, error } = await supabase.from('projects').select('*').order('order', { ascending: true })
    if (error) {
      console.warn('Error fetching projects from Supabase:', error.message)
      return fallbackProjects
    }
    if (!data || data.length === 0) return fallbackProjects
    const mapped = data.map((row) => normalizeProject(row))
    return mapped.length > 0 ? mapped : fallbackProjects
  } catch (err) {
    console.warn('Failed to query projects:', err)
    return fallbackProjects
  }
}

async function fetchCertificates(): Promise<Certificate[]> {
  if (!isSupabaseConfigured) return fallbackCertificates
  try {
    const { data, error } = await supabase.from('certificates').select('*').order('order', { ascending: true })
    if (error) {
      console.warn('Error fetching certificates from Supabase:', error.message)
      return fallbackCertificates
    }
    return (data && data.length > 0) ? data : fallbackCertificates
  } catch (err) {
    console.warn('Failed to query certificates:', err)
    return fallbackCertificates
  }
}

async function fetchAbout(): Promise<Required<AboutData>> {
  if (!isSupabaseConfigured) return fallbackAbout
  try {
    const { data, error } = await supabase.from('about').select('*').limit(1).maybeSingle()
    if (error) {
      console.warn('Error fetching about from Supabase:', error.message)
      return fallbackAbout
    }
    if (!data) return fallbackAbout
    return {
      name: data.name?.trim() || fallbackAbout.name,
      tagline: normalizeTagline(data.tagline),
      bio: normalizeBio(data.bio),
      email: data.email?.trim() || fallbackAbout.email,
      profile_image_url: data.profile_image_url || fallbackAbout.profile_image_url,
      github_url: data.github_url || fallbackAbout.github_url,
      linkedin_url: data.linkedin_url || fallbackAbout.linkedin_url,
      twitter_url: data.twitter_url || fallbackAbout.twitter_url,
    }
  } catch (err) {
    console.warn('Failed to query about:', err)
    return fallbackAbout
  }
}

async function fetchSkills(): Promise<SkillRow[]> {
  if (!isSupabaseConfigured) return []
  try {
    const { data, error } = await supabase.from('skills').select('*').order('order_num', { ascending: true })
    if (error) {
      console.warn('Error fetching skills from Supabase:', error.message)
      return []
    }
    return data || []
  } catch (err) {
    console.warn('Failed to query skills:', err)
    return []
  }
}

async function fetchSiteSettings(): Promise<SiteSettings> {
  if (!isSupabaseConfigured) return fallbackSiteSettings
  try {
    const { data, error } = await supabase.from('site_settings').select('*').limit(1).maybeSingle()
    if (error) {
      console.warn('Error fetching site_settings from Supabase:', error.message)
      return fallbackSiteSettings
    }
    if (!data) return fallbackSiteSettings
    return {
      id: data.id,
      hero_title: normalizeHeroTitle(data.hero_title),
      hero_badge: data.hero_badge?.trim() || fallbackSiteSettings.hero_badge,
      contact_title: data.contact_title?.trim() || fallbackSiteSettings.contact_title,
      contact_subtitle: data.contact_subtitle?.trim() || fallbackSiteSettings.contact_subtitle,
      footer_text: data.footer_text?.trim() || fallbackSiteSettings.footer_text,
      ticker_items: toStringArray(data.ticker_items).length > 0 ? toStringArray(data.ticker_items) : fallbackSiteSettings.ticker_items,
    }
  } catch (err) {
    console.warn('Failed to query site_settings:', err)
    return fallbackSiteSettings
  }
}

async function fetchHeroStats(): Promise<HeroStat[]> {
  if (!isSupabaseConfigured) return heroSignals
  try {
    const { data, error } = await supabase.from('hero_stats').select('*').order('order_num', { ascending: true })
    if (error) {
      console.warn('Error fetching hero_stats from Supabase:', error.message)
      return heroSignals
    }
    return (data && data.length > 0) ? data : heroSignals
  } catch (err) {
    console.warn('Failed to query hero_stats:', err)
    return heroSignals
  }
}

async function fetchTimelineItems(): Promise<TimelineItem[]> {
  if (!isSupabaseConfigured) return fallbackTimelineItems
  try {
    const { data, error } = await supabase.from('timeline_items').select('*').order('order_num', { ascending: true })
    if (error) {
      console.warn('Error fetching timeline_items from Supabase:', error.message)
      return fallbackTimelineItems
    }
    return (data && data.length > 0) ? data : fallbackTimelineItems
  } catch (err) {
    console.warn('Failed to query timeline_items:', err)
    return fallbackTimelineItems
  }
}

async function fetchSkillCategories(): Promise<SkillCategory[]> {
  if (!isSupabaseConfigured) return fallbackSkillCategories
  try {
    const { data, error } = await supabase.from('skill_categories').select('*').order('order_num', { ascending: true })
    if (error) {
      console.warn('Error fetching skill_categories from Supabase:', error.message)
      return fallbackSkillCategories
    }
    if (!data || data.length === 0) return fallbackSkillCategories
    return data.map((row) => ({
      title: row.title,
      skills: toStringArray(row.skills),
    }))
  } catch (err) {
    console.warn('Failed to query skill_categories:', err)
    return fallbackSkillCategories
  }
}

async function fetchServiceShowcases(): Promise<ServiceShowcase[]> {
  if (!isSupabaseConfigured) return serviceShowcases
  try {
    const { data, error } = await supabase.from('service_showcases').select('*').order('order_num', { ascending: true })
    if (error) {
      console.warn('Error fetching service_showcases from Supabase:', error.message)
      return serviceShowcases
    }
    if (!data || data.length === 0) return serviceShowcases
    return data.map((row) => ({
      id: row.id,
      eyebrow: row.eyebrow,
      title: row.title,
      summary: row.summary,
      highlight: row.highlight,
      deliverables: toStringArray(row.deliverables),
      accent: row.accent?.trim() || '247, 178, 77',
      tags: toStringArray(row.tags),
    }))
  } catch (err) {
    console.warn('Failed to query service_showcases:', err)
    return serviceShowcases
  }
}

async function fetchOfferPackages(): Promise<PackageCardData[]> {
  if (!isSupabaseConfigured) return offerPackages
  try {
    const { data, error } = await supabase.from('offer_packages').select('*').order('order_num', { ascending: true })
    if (error) {
      console.warn('Error fetching offer_packages from Supabase:', error.message)
      return offerPackages
    }
    if (!data || data.length === 0) return offerPackages
    return data.map((row) => ({
      id: row.id,
      family: row.family,
      title: row.title,
      pitch: row.pitch,
      bestFor: row.best_for,
      timeline: row.timeline,
      deliverables: toStringArray(row.deliverables),
      accent: row.accent?.trim() || '247, 178, 77',
    }))
  } catch (err) {
    console.warn('Failed to query offer_packages:', err)
    return offerPackages
  }
}

async function fetchBuildingNext(): Promise<BuildingNext[]> {
  if (!isSupabaseConfigured) return buildingNext
  try {
    const { data, error } = await supabase.from('building_next').select('*').order('order_num', { ascending: true })
    if (error) {
      console.warn('Error fetching building_next from Supabase:', error.message)
      return buildingNext
    }
    if (!data || data.length === 0) return buildingNext
    return data.map((row) => ({
      id: row.id,
      title: row.title,
      description: row.description,
      tags: toStringArray(row.tags),
      accent: row.accent?.trim() || '247, 178, 77',
    }))
  } catch (err) {
    console.warn('Failed to query building_next:', err)
    return buildingNext
  }
}

export async function fetchAllPortfolioData() {
  const [projects, certificates, about, skills, siteSettings, heroStats, timelineItems, skillCategories, serviceShowcasesData, offerPackagesData, buildingNextData] = await Promise.all([
    fetchProjects(),
    fetchCertificates(),
    fetchAbout(),
    fetchSkills(),
    fetchSiteSettings(),
    fetchHeroStats(),
    fetchTimelineItems(),
    fetchSkillCategories(),
    fetchServiceShowcases(),
    fetchOfferPackages(),
    fetchBuildingNext(),
  ])

  const displayProjects = [...projects].sort((a, b) => Number(b.featured) - Number(a.featured))

  return {
    projects: displayProjects,
    certificates,
    about,
    skills,
    siteSettings,
    heroStats,
    timelineItems,
    skillCategories,
    serviceShowcases: serviceShowcasesData,
    offerPackages: offerPackagesData,
    buildingNext: buildingNextData,
  }
}

export async function fetchCriticalData() {
  const [about, siteSettings] = await Promise.all([
    fetchAbout(),
    fetchSiteSettings(),
  ])
  return { about, siteSettings }
}
