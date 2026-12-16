import { ProjectCategory, ProjectItem } from '../types/project'

export const PROJECT_CATEGORIES: ProjectCategory[] = [
  'All Projects',
  'Websites',
  'Web Applications',
  'Mobile Applications',
  'SaaS Products',
  'AI & Automation',
  'Business Solutions',
]

export const PROJECTS: ProjectItem[] = [
  {
    id: 'project-01',
    slug: 'omivian-crm',
    code: 'PRJ-01',
    name: 'Omivian AI Business Assistant / CRM',
    tagline: 'Intelligent Lead, Pipeline & WhatsApp Automation Platform',
    primaryCategory: 'SaaS Products',
    categories: ['SaaS Products', 'AI & Automation', 'Business Solutions', 'Web Applications'],
    status: 'Active Prototype',
    featured: true,
    shortDescription:
      'An intelligent business management and CRM platform built to centralize leads, contacts, sales pipelines, follow-ups, tasks, and WhatsApp Cloud API workflows.',
    overview:
      'Omivian AI Business Assistant / CRM is a flagship corporate SaaS architecture designed by Omivian Technologies to unify customer relationship management with automated communication workflows. Instead of juggling spreadsheets, disjointed chat threads, and manual reminder notes, teams operate inside a structured pipeline from first inquiry to closed deal.',
    whyDeveloped:
      'Service-based businesses and growing agencies frequently lose qualified prospects due to slow inquiry response times, duplicate lead entries, and forgotten follow-ups across fragmented channels.',
    problemStatement:
      'Businesses relying on manual spreadsheets and disconnected messaging apps face delayed inquiry handling, missing activity context, duplicate contacts, and insecure credential handling across integrations.',
    solution:
      'A modular CRM platform combining lead & contact management, visual sales pipelines, deal & task tracking, automated duplicate detection, credential encryption, and webhook-driven WhatsApp Cloud API integration.',
    objectives: [
      'Centralize every inbound lead, contact record, and interaction history in one workspace.',
      'Prevent duplicate records and lost follow-ups through automated detection and task reminders.',
      'Connect WhatsApp Cloud API and n8n automation triggers directly to pipeline stages.',
      'Protect third-party API keys and business tokens via encrypted credential storage.',
    ],
    targetUsers: [
      'Marketing agencies managing multi-client lead funnels',
      'B2B and B2C sales teams handling high-volume inquiries',
      'Startups building repeatable customer acquisition workflows',
      'Service-based businesses needing WhatsApp-first follow-up',
    ],
    features: [
      'Lead Management & Stage Progression',
      'Centralized Contact Management',
      'Visual Sales Pipeline & Deal Management',
      'Task Management & Scheduled Follow-Ups',
      'Full Activity Tracking & Audit Timeline',
      'Automated Duplicate Lead Detection',
      'WhatsApp Cloud API Integration',
      'Encrypted Credential Vault',
      'Webhook-Driven Business Automation',
    ],
    techStack: ['React', 'TypeScript', 'Node.js', 'Express.js', 'MongoDB', 'n8n', 'WhatsApp Cloud API'],
    businessBenefits: [
      'Faster response times to inbound leads through automated WhatsApp acknowledgments',
      'Clean, de-duplicated customer records across marketing and sales teams',
      'Clear pipeline visibility so managers know which deals require immediate action',
    ],
    verifiedImpact:
      'Core architecture verified in Omivian internal engineering portfolio (flagship CRM & automation blueprint).',
    liveDemoLabel: 'Private Project',
    previewTheme: 'crm',
    accentFrom: '#2563eb',
    accentTo: '#06b6d4',
    previewMetrics: [
      { label: 'Pipeline', value: 'Kanban + Deals' },
      { label: 'Channel', value: 'WhatsApp API' },
      { label: 'Security', value: 'Encrypted Vault' },
    ],
    workflowSteps: ['Lead Captured', 'Duplicate Check', 'Pipeline Assigned', 'WhatsApp Auto-Reply'],
  },
  {
    id: 'project-02',
    slug: 'home-spark',
    code: 'PRJ-02',
    name: 'Home Spark',
    tagline: 'Digital Service Platform for RO Water Purifier Businesses',
    primaryCategory: 'Websites',
    categories: ['Websites', 'Business Solutions'],
    status: 'Live Deployment',
    featured: true,
    shortDescription:
      'A modern Next.js business platform built for RO water purifier services and home solution providers to showcase offerings and connect customers quickly.',
    overview:
      'Home Spark is a commercial web platform tailored for RO water purifier service providers and residential water care businesses. It transforms traditional offline service inquiries into a clean, trustworthy online discovery and service-request experience.',
    whyDeveloped:
      'Local water purifier installation, AMC maintenance, and repair providers often lack a fast, credible website where homeowners can understand purification options and request immediate service.',
    problemStatement:
      'Traditional service businesses struggle with low online conversion due to slow legacy sites, unclear service tiers, and friction-heavy contact flows.',
    solution:
      'A performance-focused Next.js and TypeScript web platform presenting water purification systems, service plans, and direct inquiry pathways in a mobile-first layout.',
    objectives: [
      'Present RO purification solutions and maintenance services with complete clarity.',
      'Build immediate customer trust through structured service breakdowns.',
      'Enable frictionless mobile inquiries for installation and repair requests.',
    ],
    targetUsers: [
      'RO water purifier dealers and service centers',
      'Home appliance maintenance providers',
      'Homeowners seeking water purification installation or AMC servicing',
    ],
    features: [
      'Responsive Next.js App Router Architecture',
      'Purification Solution & Service Catalog',
      'Transparent Service & AMC Highlights',
      'Direct Customer Inquiry & Contact Pathways',
      'Mobile-First Fast Loading UI',
    ],
    techStack: ['Next.js', 'TypeScript', 'React', 'Tailwind CSS'],
    businessBenefits: [
      'Elevates local service providers with a credible digital presence',
      'Reduces phone back-and-forth by presenting service options upfront',
      'Captures mobile-first residential inquiries effortlessly',
    ],
    verifiedImpact: 'Live deployment verified at home-spark.vercel.app.',
    liveDemoUrl: 'https://home-spark.vercel.app/',
    previewTheme: 'water',
    accentFrom: '#0ea5e9',
    accentTo: '#22d3ee',
    previewMetrics: [
      { label: 'Stack', value: 'Next.js + TS' },
      { label: 'Domain', value: 'RO Water Care' },
      { label: 'Focus', value: 'Service Leads' },
    ],
  },
  {
    id: 'project-03',
    slug: 'pharmacy-management',
    code: 'PRJ-03',
    name: 'Pharmacy Management Application',
    tagline: 'End-to-End Medicine Order, Packing & Delivery Operations App',
    primaryCategory: 'Mobile Applications',
    categories: ['Mobile Applications', 'Business Solutions'],
    status: 'Live Deployment',
    featured: true,
    shortDescription:
      'A cross-platform React Native & Expo mobile workflow system streamlining pharmacy order intake, billing, packing, delivery assignment, and live delivery status.',
    overview:
      'The Pharmacy Management Application digitizes the entire internal lifecycle of a pharmacy order—replacing verbal handoffs and paper slips with a structured, accountable mobile workflow from call intake to doorstep delivery.',
    whyDeveloped:
      'Pharmacies handling phone and WhatsApp medicine orders frequently experience billing discrepancies, missed packing items, and zero visibility once a delivery rider leaves the store.',
    problemStatement:
      'Disconnected coordination between call receivers, billing counters, packing desks, and delivery riders leads to order errors, delayed deliveries, and missing accountability.',
    solution:
      'A role-based React Native & Expo TypeScript mobile application enforcing a clear stage-by-stage workflow with image proof uploads, notifications, activity history, and admin oversight.',
    objectives: [
      'Enforce strict handoffs across Call Receiver, Billing, Packing, and Delivery roles.',
      'Provide pharmacy administrators with real-time order visibility and filtering reports.',
      'Maintain a verifiable audit trail including prescription and packing image uploads.',
    ],
    targetUsers: [
      'Retail pharmacies and medical stores',
      'Pharmacy operations administrators and store managers',
      'Billing clerks, packing staff, and in-house delivery teams',
    ],
    features: [
      'Role-Based Access Control (Call Receiver, Billing, Packing, Delivery, Admin)',
      'Structured 5-Stage Order Pipeline',
      'Admin Operations Dashboard',
      'Real-Time Status Notifications',
      'Prescription & Package Image Uploads',
      'Live Delivery Boy Assignment & Monitoring',
      'Complete Activity History & Audit Logs',
      'Order Filtering and Operational Reports',
    ],
    techStack: ['React Native', 'Expo', 'TypeScript', 'REST APIs'],
    businessBenefits: [
      'Eliminates stage confusion between reception, billing, packing, and dispatch',
      'Reduces order fulfillment errors through visual image uploads and role checks',
      'Gives managers instant status tracking without calling staff for updates',
    ],
    verifiedImpact:
      'Live web application verified at pharmacy-management-web-omega.vercel.app/login.',
    liveDemoUrl: 'https://pharmacy-management-web-omega.vercel.app/login',
    previewTheme: 'pharmacy',
    accentFrom: '#10b981',
    accentTo: '#06b6d4',
    previewMetrics: [
      { label: 'Platform', value: 'React Native' },
      { label: 'Workflow', value: '5-Stage Ops' },
      { label: 'Access', value: 'Role-Based' },
    ],
    workflowSteps: [
      'Call Receiver',
      'Billing',
      'Packing',
      'Delivery Assignment',
      'Delivery Status',
    ],
  },
  {
    id: 'project-04',
    slug: 'godhra-autospa',
    code: 'PRJ-04',
    name: 'Godhra AutoSpa',
    tagline: 'Doorstep Car Wash, Detailing & Ceramic Studio Web Platform',
    primaryCategory: 'Websites',
    categories: ['Websites', 'Business Solutions'],
    status: 'Live Deployment',
    featured: true,
    shortDescription:
      'A dark luxury automotive care and doorstep car cleaning platform built with Next.js for Godhra, Gujarat, featuring service tiers and instant booking.',
    overview:
      'Godhra AutoSpa is a live automotive detailing and doorstep vehicle cleaning platform engineered with a sleek dark navy aesthetic, electric cyan accents, and conversion-ready service presentation.',
    whyDeveloped:
      'Car owners looking for professional detailing, dry-steam interior care, or convenient doorstep washing need transparent service comparisons and rapid online or WhatsApp booking.',
    problemStatement:
      'Local automotive detailing and car wash operators rely on word-of-mouth or cluttered social profiles that fail to convey premium care standards or simplify appointment scheduling.',
    solution:
      'A responsive Next.js TypeScript web platform showcasing 9H ceramic coating, German dry steam interior spa, and doorstep pickup & drop services with instant WhatsApp booking.',
    objectives: [
      'Showcase automotive detailing and doorstep car wash services with luxury visual trust.',
      'Highlight service quality differentiators clearly for local vehicle owners.',
      'Convert mobile visitors into confirmed detailing appointments via direct booking CTAs.',
    ],
    targetUsers: [
      'Car and SUV owners seeking convenient doorstep or studio detailing',
      'Automotive detailing studios and car wash businesses',
      'Local vehicle care service providers',
    ],
    features: [
      'Luxury Automotive Dark UI with Glassmorphism',
      'Transparent Service Tiers (Wash, Dry Steam, 9H Ceramic)',
      'Doorstep Pickup & Drop Highlighting',
      'Instant WhatsApp & Online Appointment Booking',
      'Responsive Next.js + Tailwind CSS Architecture',
    ],
    techStack: ['Next.js', 'TypeScript', 'React', 'Tailwind CSS', 'Lucide React'],
    businessBenefits: [
      'Positions a local car care studio as a premium, trustworthy automotive brand',
      'Reduces booking friction with direct WhatsApp appointment triggers',
      'Improves local search readiness with structured metadata',
    ],
    verifiedImpact: 'Live production deployment verified at godhra-auto-spa.vercel.app.',
    liveDemoUrl: 'https://godhra-auto-spa.vercel.app',
    githubUrl: 'https://github.com/pratik-raj95/Godhra-AutoSpa-',
    previewTheme: 'autospa',
    accentFrom: '#3b82f6',
    accentTo: '#22d3ee',
    previewMetrics: [
      { label: 'Status', value: 'Live on Vercel' },
      { label: 'Framework', value: 'Next.js + TS' },
      { label: 'Booking', value: 'WhatsApp Flow' },
    ],
  },
  {
    id: 'project-05',
    slug: 'ar-travels',
    code: 'PRJ-05',
    name: 'AR Travels',
    tagline: 'Travel Agency Platform for Packages, Flights & Tours',
    primaryCategory: 'Websites',
    categories: ['Websites', 'Business Solutions'],
    status: 'Live Deployment',
    featured: true,
    shortDescription:
      'A live Next.js travel agency website presenting holiday packages across India, flight & hotel assistance, train bookings, and personalized Umrah guidance.',
    overview:
      'AR Travels is a live digital travel agency storefront designed to present tour packages, destination highlights, and multi-channel booking assistance in an intuitive, mobile-friendly experience.',
    whyDeveloped:
      'Travel agencies often struggle to present diverse offerings—domestic holidays, flight/hotel bookings, rail assistance, and Umrah travel guidance—in one structured, accessible site.',
    problemStatement:
      'Travelers feel hesitant to book with agencies that lack a clear online presence detailing tour services, itineraries, and reliable contact options.',
    solution:
      'A clean Next.js & TypeScript travel platform organizing holiday packages, travel assistance services, and direct agency inquiry channels.',
    objectives: [
      'Showcase curated domestic and specialized travel services clearly.',
      'Make flight, hotel, train, and package inquiries effortless from mobile devices.',
      'Build traveler confidence through structured agency information.',
    ],
    targetUsers: [
      'Travel agencies and tour operators',
      'Families and solo tourists planning domestic or pilgrimage trips',
      'Corporate and group travel coordinators',
    ],
    features: [
      'Holiday Package & Destination Showcase',
      'Flight, Hotel & Train Ticket Assistance Sections',
      'Personalized Umrah Travel Guidance Info',
      'Direct Travel Inquiry & WhatsApp Connect',
      'SEO-Optimized Next.js Metadata',
    ],
    techStack: ['Next.js', 'TypeScript', 'React', 'Tailwind CSS', 'Lucide React'],
    businessBenefits: [
      'Establishes 24/7 digital discoverability for travel offerings',
      'Streamlines custom package inquiries directly to the travel desk',
      'Delivers fast mobile browsing for travelers on the go',
    ],
    verifiedImpact: 'Live production deployment verified at ar-travels.vercel.app.',
    liveDemoUrl: 'https://ar-travels.vercel.app',
    githubUrl: 'https://github.com/pratik-raj95/AR-TRAVELS',
    previewTheme: 'travel',
    accentFrom: '#0284c7',
    accentTo: '#38bdf8',
    previewMetrics: [
      { label: 'Status', value: 'Live on Vercel' },
      { label: 'Framework', value: 'Next.js + TS' },
      { label: 'Sector', value: 'Travel & Tours' },
    ],
  },
  {
    id: 'project-06',
    slug: 'dume-perfumes',
    code: 'PRJ-06',
    name: 'Dume Perfumes',
    tagline: 'Luxury Editorial E-Commerce Storefront for Extrait de Parfum',
    primaryCategory: 'Websites',
    categories: ['Websites', 'Business Solutions'],
    status: 'Live Deployment',
    featured: true,
    shortDescription:
      'A luxury fragrance brand website showcasing signature 50 ml Extrait de Parfum collections, olfactory notes, and brand craftsmanship.',
    overview:
      'Dume Perfumes is a live editorial product website engineered for a boutique fragrance label. It presents five signature Extrait de Parfum creations with olfactory note breakdowns, artisanal packaging storytelling, and refined product browsing.',
    whyDeveloped:
      'Luxury fragrance brands cannot rely on cluttered generic templates; online shoppers need sensory storytelling, clear scent profiles, and refined aesthetics to trust a boutique perfume label.',
    problemStatement:
      'New fragrance brands struggle to communicate scent notes, oil concentration, and premium packaging quality online without an editorial storefront.',
    solution:
      'A bespoke Next.js & TypeScript brand storefront featuring curated fragrance cards, top/heart/base olfactory highlights, and an elevated shopping & discovery experience.',
    objectives: [
      'Elevate brand perception for an affordable luxury Extrait de Parfum label.',
      'Present olfactory notes and bottle craftsmanship clearly on every product.',
      'Drive customer engagement and direct fragrance inquiries or orders.',
    ],
    targetUsers: [
      'Boutique perfume and fragrance brands',
      'D2C lifestyle and personal care businesses',
      'Online fragrance shoppers exploring signature scents',
    ],
    features: [
      'Editorial Luxury Brand Storytelling',
      'Curated 5-Fragrance Extrait de Parfum Collection',
      'Olfactory Note & Concentration Breakdowns',
      'Responsive Product Gallery & Detail Cards',
      'Built with Next.js, TypeScript & Tailwind CSS',
    ],
    techStack: ['Next.js', 'TypeScript', 'React', 'Tailwind CSS', 'Lucide React'],
    businessBenefits: [
      'Communicates luxury positioning immediately on first page load',
      'Helps shoppers pick fragrances confidently using clear scent profiles',
      'Provides a scalable storefront foundation for future D2C growth',
    ],
    verifiedImpact: 'Live production deployment verified at dumeperfumes.vercel.app.',
    liveDemoUrl: 'https://dumeperfumes.vercel.app',
    githubUrl: 'https://github.com/pratik-raj95/DUME-PERFUMES',
    previewTheme: 'perfume',
    accentFrom: '#6366f1',
    accentTo: '#06b6d4',
    previewMetrics: [
      { label: 'Status', value: 'Live on Vercel' },
      { label: 'Catalog', value: '5 Signature Scents' },
      { label: 'Framework', value: 'Next.js + TS' },
    ],
  },
  {
    id: 'project-09',
    slug: 'claimappealpro',
    code: 'PRJ-09',
    name: 'ClaimAppealPro',
    tagline: 'AI-Powered Insurance Denial Appeal Generation Concept',
    primaryCategory: 'SaaS Products',
    categories: ['SaaS Products', 'AI & Automation'],
    status: 'Live Deployment',
    shortDescription:
      'An AI-assisted SaaS prototype designed to help users and healthcare teams structure clear insurance denial appeal documents.',
    overview:
      'ClaimAppealPro is an AI workflow application concept and prototype engineered to simplify the intimidating process of drafting structured insurance claim denial appeals.',
    whyDeveloped:
      'Patients and healthcare administrative staff often face arbitrary or confusing claim denials backed by dense administrative codes, causing valid appeals to go unfiled.',
    problemStatement:
      'Drafting compliant, well-structured insurance appeal letters requires deciphering denial codes, organizing clinical context, and meeting strict procedural formatting.',
    solution:
      'A guided AI workflow prototype that ingests denial context and generates structured appeal drafts ready for review, paired with a planned production cloud architecture.',
    objectives: [
      'Reduce the friction of translating insurance denial codes into structured appeal drafts.',
      'Provide healthcare teams and individuals with organized document workflows.',
      'Architect a secure SaaS foundation with persistent storage and subscription billing.',
    ],
    targetUsers: [
      'Patients and policyholders appealing denied insurance claims',
      'Healthcare clinics and medical billing administrators',
      'Patient advocacy and insurance support teams',
    ],
    features: [
      'Guided Denial Context Intake (Prototype)',
      'AI-Assisted Structured Appeal Drafting (OpenAI API)',
      'Planned Multi-User Auth & Document Vault (Supabase + AWS S3)',
      'Planned Subscription Billing Integration (Stripe)',
    ],
    techStack: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Node.js', 'OpenAI API'],
    plannedTechNote:
      'Prototype built with Next.js, TypeScript, Tailwind CSS, Node.js, and OpenAI API. Full production roadmap specifies Supabase, PostgreSQL, AWS S3 document storage, and Stripe billing.',
    businessBenefits: [
      'Dramatically lowers the time required to assemble initial appeal documentation',
      'Standardizes appeal structure for healthcare billing personnel',
      'Demonstrates clear SaaS monetization and cloud security architecture',
    ],
    verifiedImpact:
      'Live deployment verified at claim-appeal-pro-zeta.vercel.app.',
    liveDemoUrl: 'https://claim-appeal-pro-zeta.vercel.app/',
    previewTheme: 'insurance',
    accentFrom: '#3b82f6',
    accentTo: '#818cf8',
    previewMetrics: [
      { label: 'Stage', value: 'Prototype' },
      { label: 'AI Engine', value: 'OpenAI API' },
      { label: 'Planned Stack', value: 'Supabase + S3' },
    ],
  },
  {
    id: 'project-10',
    slug: 'petbody-ai',
    code: 'PRJ-10',
    name: 'Petbody AI',
    tagline: 'AI Vision & WSAVA 9-Point Pet Body Condition Assessment',
    primaryCategory: 'AI & Automation',
    categories: ['AI & Automation', 'SaaS Products', 'Web Applications'],
    status: 'Active Prototype',
    featured: true,
    shortDescription:
      'An AI-powered body and wellness assessment platform for dogs and cats integrating AI Vision and a WSAVA 9-Point Body Condition Scoring Engine.',
    overview:
      'Petbody AI is a flagship AI product prototype combining pet profile management, AI vision analysis, and a structured WSAVA 9-Point Body Condition Scoring Engine to help pet owners evaluate their dog or cat’s physical condition and non-emergency wellness needs.',
    whyDeveloped:
      'Pet owners frequently lack accessible, structured tools to assess whether their dog or cat is underweight, ideal, or overweight between veterinary checkups.',
    problemStatement:
      'Without clear body condition references, pet owners misjudge portion sizes, miss gradual weight shifts, or feel anxious about non-emergency nutrition and care questions.',
    solution:
      'An intelligent Next.js & OpenAI Vision platform that pairs structured pet profiles (species, age, dietary preferences) with a WSAVA 9-Point Body Condition Scoring Engine and contextual wellness guidance.',
    objectives: [
      'Operationalize the WSAVA 9-Point Body Condition Scoring framework into an accessible digital tool.',
      'Combine visual pet assessment with species- and age-aware prompt engineering.',
      'Empower pet owners with clearer pre-vet wellness insights and dietary awareness.',
    ],
    targetUsers: [
      'Dog and cat owners monitoring pet weight and nutrition',
      'Veterinary wellness educators and pet nutrition startups',
      'Pet care platforms adding AI-assisted triage tools',
    ],
    features: [
      'AI Vision Integration for Pet Assessment',
      'WSAVA 9-Point Body Condition Scoring Engine',
      'Pet Profile Management (Species, Age, Diet)',
      'Structured Prompt Engineering for Veterinary Context',
      'Non-Emergency Pet Wellness Guidance',
    ],
    techStack: ['Next.js', 'TypeScript', 'React', 'Tailwind CSS', 'OpenAI Vision API'],
    businessBenefits: [
      'Demonstrates applied computer vision & structured LLM outputs in pet tech',
      'Creates high engagement for pet care brands and digital wellness platforms',
      'Supports pet parents with structured, repeatable wellness tracking',
    ],
    verifiedImpact:
      'Flagship AI product prototype verified in Omivian & founder engineering case studies.',
    liveDemoLabel: 'Demo Coming Soon',
    previewTheme: 'petai',
    accentFrom: '#06b6d4',
    accentTo: '#3b82f6',
    previewMetrics: [
      { label: 'Engine', value: 'WSAVA 9-Point' },
      { label: 'AI Model', value: 'OpenAI Vision' },
      { label: 'Stage', value: 'Active Prototype' },
    ],
  },
  {
    id: 'project-16',
    slug: 'leadflow-crm',
    code: 'PRJ-16',
    name: 'LeadFlow CRM',
    tagline: 'Webhook-Driven Multi-Channel Lead Pipeline System',
    primaryCategory: 'SaaS Products',
    categories: ['SaaS Products', 'AI & Automation', 'Web Applications', 'Business Solutions'],
    status: 'Active Prototype',
    discoversSource: 'Verified via GitHub Repository (Lead-Management)',
    shortDescription:
      'A decoupled, webhook-driven lead management CRM aggregating inbound leads from Meta Ads, Google Ads, WhatsApp, and n8n into a unified Kanban pipeline.',
    overview:
      'LeadFlow CRM (discovered in the engineering repository Lead-Management) is a two-tier web system designed for businesses running digital ad campaigns. It ingests webhooks from Meta Ads, Google Ads, Google Sheets, and WhatsApp into a secure admin-protected Kanban pipeline.',
    whyDeveloped:
      'Businesses running paid Meta and Google campaigns often lose leads between ad platforms, spreadsheets, and sales reps due to manual CSV exports.',
    problemStatement:
      'Fragmented ad-platform lead forms delay sales outreach and make lead attribution and follow-up history difficult to track.',
    solution:
      'A decoupled React + Vite + Tailwind frontend backed by webhook endpoints and documented integrations for Meta Ads, Google Ads, Google Sheets, n8n, and WhatsApp.',
    objectives: [
      'Aggregate inbound campaign leads from multiple ad and chat channels automatically.',
      'Provide a clean, admin-authenticated Kanban interface for sales follow-ups.',
      'Document repeatable deployment and webhook setup guides for client teams.',
    ],
    targetUsers: [
      'Performance marketing agencies',
      'Businesses running Meta Lead Ads and Google Ads',
      'Inside sales teams tracking multi-source lead pipelines',
    ],
    features: [
      'Centralized Kanban Lead Pipeline',
      'Meta Ads & Google Ads Webhook Ingestion',
      'WhatsApp & n8n Workflow Integration',
      'Google Sheets Sync Support',
      'Lead History Tracking & Admin Authentication',
    ],
    techStack: ['React', 'Vite', 'Tailwind CSS', 'JavaScript', 'Node.js', 'n8n', 'WhatsApp API'],
    businessBenefits: [
      'Eliminates manual CSV downloads from Meta and Google ad managers',
      'Speeds up lead-to-call time with unified pipeline visibility',
      'Includes structured API documentation and client setup workflows',
    ],
    verifiedImpact:
      'Source repository and integration docs verified at github.com/pratik-raj95/Lead-Management.',
    liveDemoLabel: 'Demo Coming Soon',
    githubUrl: 'https://github.com/pratik-raj95/Lead-Management',
    previewTheme: 'leadflow',
    accentFrom: '#2563eb',
    accentTo: '#06b6d4',
    previewMetrics: [
      { label: 'Channels', value: 'Meta + Google + WA' },
      { label: 'Automation', value: 'n8n Webhooks' },
      { label: 'Repo', value: 'GitHub Public' },
    ],
  },
  {
    id: 'project-17',
    slug: 'tls-transport-logistics',
    code: 'PRJ-17',
    name: 'TLS Transport Logistics Solutions',
    tagline: 'Enterprise Road Freight & Fleet Operations Web Platform',
    primaryCategory: 'Websites',
    categories: ['Websites', 'Business Solutions'],
    status: 'Live Deployment',
    discoversSource: 'Verified via GitHub & Live Vercel Deployment',
    shortDescription:
      'A high-fidelity Next.js enterprise logistics website for TLS Transport (MET City, Jhajjar), showcasing road freight, container fleets, and heavy trailer solutions.',
    overview:
      'TLS Transport Logistics Solutions is a live enterprise web platform built with Next.js, TypeScript, Framer Motion, and Tailwind CSS for an Indian road freight and container logistics provider headquartered at MET City, Jhajjar, Haryana.',
    whyDeveloped:
      'Enterprise logistics and B2B freight operators need a high-trust digital presence detailing fleet capabilities, hub locations, and direct dispatch contact desks.',
    problemStatement:
      'B2B shippers evaluating freight partners often encounter outdated directories instead of clear fleet specifications and instant dispatch channels.',
    solution:
      'A sleek, animated Next.js + Framer Motion corporate platform highlighting container fleets, heavy trailer movement, operations hub details, and direct WhatsApp/telephone dispatch.',
    objectives: [
      'Communicate enterprise freight reliability and fleet scale clearly.',
      'Provide instant telephone and WhatsApp dispatch contact paths.',
      'Deliver smooth Framer Motion interactions across desktop and mobile.',
    ],
    targetUsers: [
      'Manufacturing and industrial supply chain managers',
      'Enterprise road freight and container logistics operators',
      'B2B businesses sourcing pan-India transport partners',
    ],
    features: [
      'Enterprise Fleet & Freight Service Showcase',
      'Framer Motion Smooth Section Transitions',
      'Operations Hub Details (MET City, Jhajjar)',
      'Direct Telephone & WhatsApp Dispatch Integration',
      'Next.js + TypeScript + Tailwind Architecture',
    ],
    techStack: ['Next.js', 'TypeScript', 'React', 'Framer Motion', 'Tailwind CSS', 'Lucide React'],
    businessBenefits: [
      'Projects industrial-grade reliability to enterprise supply chain buyers',
      'Connects freight inquiries directly to the operations phone & WhatsApp desk',
      'Delivers fast, responsive performance for procurement teams',
    ],
    verifiedImpact: 'Live production deployment verified at tls-transport-logistics.vercel.app.',
    liveDemoUrl: 'https://tls-transport-logistics.vercel.app',
    githubUrl: 'https://github.com/pratik-raj95/TLS-Transport-logistics-',
    previewTheme: 'logistics',
    accentFrom: '#0284c7',
    accentTo: '#2563eb',
    previewMetrics: [
      { label: 'Status', value: 'Live on Vercel' },
      { label: 'Hub', value: 'MET City, Jhajjar' },
      { label: 'Stack', value: 'Next.js + Motion' },
    ],
  },
  {
    id: 'project-18',
    slug: 'craft-vistaar',
    code: 'PRJ-18',
    name: 'CraftVistaar Marketplace',
    tagline: 'Full-Stack Artisan & Craft Digital Platform',
    primaryCategory: 'Web Applications',
    categories: ['Web Applications', 'Websites'],
    status: 'Live Deployment',
    discoversSource: 'Verified via GitHub & Live Vercel Deployment',
    shortDescription:
      'A live full-stack client-server web application built to showcase handcrafted goods and connect regional artisans with digital buyers.',
    overview:
      'CraftVistaar is a deployed client-server web platform (discovered in the CraftVistaar repository) focused on giving traditional artisans and craft creators a dedicated digital storefront and discovery experience.',
    whyDeveloped:
      'Local artisans and craft makers often lack direct digital channels to present their craftsmanship beyond physical exhibitions and middlemen.',
    problemStatement:
      'Traditional craft creators face high barriers to reaching online customers with an organized catalog.',
    solution:
      'A decoupled client-server web application deployed to Vercel to bridge artisans with online discovery.',
    objectives: [
      'Provide a clean digital storefront for artisan products and crafts.',
      'Separate client presentation from backend server logic cleanly.',
      'Enable easy web access for shoppers exploring handcrafted products.',
    ],
    targetUsers: [
      'Independent artisans and handicraft collectives',
      'Regional craft marketplaces and D2C cultural brands',
      'Shoppers seeking authentic handcrafted products',
    ],
    features: [
      'Decoupled Client & Server Architecture',
      'Artisan Craft Showcase Interface',
      'Live Cloud Deployment on Vercel',
      'Responsive Browsing Experience',
    ],
    techStack: ['React', 'Node.js', 'Express.js', 'JavaScript', 'Vercel'],
    businessBenefits: [
      'Helps artisan collectives build direct online visibility',
      'Establishes a scalable client-server foundation for marketplace features',
      'Demonstrates full-stack deployment readiness',
    ],
    verifiedImpact: 'Live deployment verified at craft-vistaar.vercel.app.',
    liveDemoUrl: 'https://craft-vistaar.vercel.app',
    githubUrl: 'https://github.com/pratik-raj95/CraftVistaar',
    previewTheme: 'craft',
    accentFrom: '#06b6d4',
    accentTo: '#10b981',
    previewMetrics: [
      { label: 'Status', value: 'Live on Vercel' },
      { label: 'Architecture', value: 'Client + Server' },
      { label: 'Domain', value: 'Artisan Commerce' },
    ],
  },
  {
    id: 'project-19',
    slug: 'mise-meal-planner',
    code: 'PRJ-19',
    name: 'MISE Meal Planner',
    tagline: 'Weekly Meal Planner, Smart Grocery Lists & AI Recipes',
    primaryCategory: 'Web Applications',
    categories: ['Web Applications', 'AI & Automation', 'SaaS Products'],
    status: 'Live Deployment',
    shortDescription:
      'An AI-assisted weekly meal planning and food-prep web application (Meltto) that builds personalized meal plans, recipe ideas, and consolidated supermarket shopping lists.',
    overview:
      'MISE Meal Planner (live as Meltto) is a consumer SaaS web application designed to streamline weekly meal planning, recipe discovery, and grocery shopping into one unified workflow.',
    whyDeveloped:
      'Busy individuals and households waste time and food every week deciding what to cook and manually translating scattered recipes into supermarket shopping lists.',
    problemStatement:
      'Disjointed recipe bookmarks and ad-hoc meal decisions lead to repetitive menus, forgotten ingredients, and disorganized grocery trips.',
    solution:
      'A responsive React & Vite web application combining personalized weekly meal plans, AI-assisted recipe ideas, and an automatically consolidated smart grocery list.',
    objectives: [
      'Simplify weekly meal scheduling and meal prep planning in one interface.',
      'Generate tailored recipe ideas aligned with user preferences.',
      'Consolidate recipe ingredients into a single organized supermarket shopping list.',
    ],
    targetUsers: [
      'Busy professionals and families planning weekly home meals',
      'Meal-prep and fitness-oriented cooks organizing weekly groceries',
      'Home cooks looking for quick AI recipe inspiration',
    ],
    features: [
      'Personalized Weekly Meal Planner',
      'AI-Assisted Recipe Discovery & Ideas',
      'Consolidated Smart Grocery Shopping Lists',
      'Meal Prep & Food Prep Organization',
      'Responsive Web Application Interface',
    ],
    techStack: ['React', 'Vite', 'TypeScript', 'Tailwind CSS', 'AI Recipes'],
    businessBenefits: [
      'Reduces weekly food planning time and grocery overspending',
      'Drives repeat weekly user engagement around meal prep routines',
      'Demonstrates practical AI personalization in consumer SaaS',
    ],
    verifiedImpact: 'Live deployment verified at mise-meal-planner-pi.vercel.app.',
    liveDemoUrl: 'https://mise-meal-planner-pi.vercel.app/',
    previewTheme: 'meal',
    accentFrom: '#0ea5e9',
    accentTo: '#10b981',
    previewMetrics: [
      { label: 'Status', value: 'Live on Vercel' },
      { label: 'Core', value: 'Meal + Grocery' },
      { label: 'AI', value: 'Recipe Ideas' },
    ],
  },
  {
    id: 'project-20',
    slug: 'petsymptom-ai',
    code: 'PRJ-20',
    name: 'Petsymptom AI',
    tagline: 'AI-Powered Pet Symptom Guidance & Urgency Assessment SaaS',
    primaryCategory: 'AI & Automation',
    categories: ['AI & Automation', 'SaaS Products', 'Web Applications'],
    status: 'Live Deployment',
    shortDescription:
      'An AI-powered pet symptom guidance SaaS platform helping pet parents organize symptoms, analyze pet photos, categorize urgency levels, and prepare veterinary questions.',
    overview:
      'Petsymptom AI is a live Next.js SaaS platform focused on pet symptom guidance. It helps pet parents document observed symptoms, analyze pet photos, understand urgency categories, and generate structured questions to ask their veterinarian—while maintaining professional veterinary care as the final authority.',
    whyDeveloped:
      'Pet parents often struggle to judge how urgent mild or sudden pet symptoms are and arrive at vet appointments without organized symptom histories.',
    problemStatement:
      'Unstructured internet searches create anxiety for pet owners and lack vet-consultation-focused urgency guidance or clear follow-up questions.',
    solution:
      'A Next.js AI SaaS platform with structured symptom intake, photo analysis, urgency level categorization, zero-clinical-claim guardrails, and vet-ready summary questions.',
    objectives: [
      'Help pet parents organize symptoms and observations clearly before vet visits.',
      'Categorize urgency levels with transparent non-diagnostic guidance.',
      'Provide actionable questions pet owners can bring directly to their veterinarian.',
    ],
    targetUsers: [
      'Dog and cat owners evaluating non-emergency pet symptoms',
      'First-time pet parents preparing for veterinary consultations',
      'Pet care communities seeking responsible AI guidance tools',
    ],
    features: [
      'Structured Pet Symptom & Observation Intake',
      'AI Photo & Symptom Guidance Summaries',
      'Urgency Level Categorization',
      'Vet-Consultation Questions Generator',
      'Zero-Clinical-Claims Responsible Guardrails',
    ],
    techStack: ['Next.js', 'TypeScript', 'React', 'Tailwind CSS', 'OpenAI API'],
    businessBenefits: [
      'Improves pet owner preparedness and clarity ahead of veterinary visits',
      'Demonstrates responsible AI UX with clear non-diagnostic guardrails',
      'Delivers a live, conversion-ready SaaS product architecture',
    ],
    verifiedImpact: 'Live deployment verified at petsymptom-ai.vercel.app.',
    liveDemoUrl: 'https://petsymptom-ai.vercel.app/',
    previewTheme: 'petai',
    accentFrom: '#06b6d4',
    accentTo: '#8b5cf6',
    previewMetrics: [
      { label: 'Status', value: 'Live on Vercel' },
      { label: 'Focus', value: 'Symptom Guidance' },
      { label: 'Framework', value: 'Next.js + AI' },
    ],
  },
]

export function getProjectBySlug(slug: string): ProjectItem | undefined {
  return PROJECTS.find((project) => project.slug === slug)
}
