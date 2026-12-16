export type ProjectCategory =
  | 'All Projects'
  | 'Websites'
  | 'Web Applications'
  | 'Mobile Applications'
  | 'SaaS Products'
  | 'AI & Automation'
  | 'Business Solutions'

export type ProjectStatus =
  | 'Live Deployment'
  | 'Active Prototype'
  | 'Private Client System'
  | 'Prototype / Planned Architecture'
  | 'Hackathon Build'
  | 'Internal / Coming Soon'

export type PreviewTheme =
  | 'crm'
  | 'water'
  | 'pharmacy'
  | 'autospa'
  | 'travel'
  | 'perfume'
  | 'education'
  | 'routing'
  | 'insurance'
  | 'petai'
  | 'jobs'
  | 'legal'
  | 'conference'
  | 'mentor'
  | 'portfolio'
  | 'leadflow'
  | 'logistics'
  | 'craft'
  | 'meal'

export interface ProjectItem {
  id: string
  slug: string
  code: string
  name: string
  tagline: string
  primaryCategory: Exclude<ProjectCategory, 'All Projects'>
  categories: Exclude<ProjectCategory, 'All Projects'>[]
  status: ProjectStatus
  featured?: boolean
  discoversSource?: string
  shortDescription: string
  overview: string
  whyDeveloped: string
  problemStatement: string
  solution: string
  objectives: string[]
  targetUsers: string[]
  features: string[]
  techStack: string[]
  plannedTechNote?: string
  businessBenefits: string[]
  verifiedImpact: string
  liveDemoUrl?: string
  liveDemoLabel?: 'Demo Coming Soon' | 'Private Project'
  githubUrl?: string
  previewTheme: PreviewTheme
  accentFrom: string
  accentTo: string
  previewMetrics: { label: string; value: string }[]
  workflowSteps?: string[]
}

export interface ServiceItem {
  id: string
  title: string
  badge: string
  description: string
  benefits: string[]
  deliverables: string[]
  iconName:
    | 'Globe'
    | 'Code2'
    | 'Smartphone'
    | 'BrainCircuit'
    | 'Workflow'
    | 'Database'
    | 'MessageSquareCode'
    | 'Megaphone'
    | 'SearchCheck'
    | 'ShoppingBag'
}

export interface IndustryItem {
  id: string
  name: string
  challenge: string
  solution: string
  capabilities: string[]
  relatedProjectSlugs: string[]
  iconName:
    | 'HeartPulse'
    | 'GraduationCap'
    | 'ShoppingCart'
    | 'Plane'
    | 'Car'
    | 'Store'
    | 'ShieldCheck'
    | 'Rocket'
    | 'Briefcase'
}
