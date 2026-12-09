import { IndustryItem, ServiceItem } from '../types/project'

export const COMPANY_INFO = {
  name: 'OMIVIAN TECHNOLOGIES',
  shortName: 'Omivian Technologies',
  tagline: 'Turning Ideas Into Intelligent Digital Solutions.',
  positioning:
    'Software Development | AI Automation | SaaS Products | Digital Transformation | Digital Marketing',
  websitePrimary: 'https://omiviam.com',
  websiteActive: 'https://omivian.in',
  email: 'omivianindia@gmail.com',
  phones: [
    { display: '+91 85443 05037', href: 'tel:+918544305037', raw: '918544305037' },
    { display: '+91 76547 34423', href: 'tel:+917654734423', raw: '917654734423' },
  ],
  whatsappPrimary: {
    display: '+91 76547 34423',
    url: 'https://wa.me/917654734423?text=Hello%20OMIVIAN%2C%20I%20would%20like%20to%20discuss%20a%20digital%20project.',
  },
  whatsappSecondary: {
    display: '+91 85443 05037',
    url: 'https://api.whatsapp.com/send/?phone=918544305037&text=Hello+OMIVIAN%2C+I+would+like+to+talk+about+my+project.&type=phone_number&app_absent=0',
  },
  address: 'Patna, Bihar 800001, India',
  serviceArea: 'Serving Businesses Worldwide (Remote & On-Demand)',
  workingHours: 'Mon – Fri, 09:00 – 18:00 IST',
  formEndpoint: 'https://formsubmit.co/ajax/omivianindia@gmail.com',
  logoPath: '/images/logo/logo.png',
  socials: [
    {
      name: 'Instagram',
      url: 'https://www.instagram.com/omiviantechnologies/',
      handle: '@omiviantechnologies',
    },
    {
      name: 'Facebook',
      url: 'https://www.facebook.com/profile.php?id=61594141117503',
      handle: 'Omivian Technologies',
    },
    {
      name: 'GitHub',
      url: 'https://github.com/pratik-raj95',
      handle: 'pratik-raj95',
    },
    {
      name: 'LinkedIn',
      url: 'https://www.linkedin.com/in/pratik-raj95/',
      handle: 'Pratik Raj · Omivian',
    },
  ],
}

export const VERIFIED_METRICS = [
  {
    value: 18,
    suffix: '+',
    label: 'Projects & Prototypes',
    detail: 'Verified software systems, web platforms & AI concepts in our showcase',
  },
  {
    value: 9,
    suffix: '+',
    label: 'Core Engineering Domains',
    detail: 'Full-stack software, AI automation, CRM, mobile & growth services',
  },
  {
    value: 10,
    suffix: '+',
    label: 'Specialists & Engineers',
    detail: 'Cross-functional builders, designers & automation architects',
  },
  {
    value: 24,
    suffix: '/7',
    label: 'Automation Uptime',
    detail: 'Webhook, CRM & WhatsApp workflows engineered to run continuously',
  },
]

export const CORE_EXPERTISE = [
  {
    title: 'Custom Software Development',
    summary:
      'Bespoke internal platforms, operational portals, and scalable backend architectures tailored to your exact business workflow.',
  },
  {
    title: 'Website Development',
    summary:
      'High-speed, search-ready React and Next.js corporate sites and product storefronts built for brand trust and lead conversion.',
  },
  {
    title: 'Mobile Application Development',
    summary:
      'Cross-platform React Native & Expo operational apps with role-based access, real-time tracking, and field-team usability.',
  },
  {
    title: 'AI & Machine Learning',
    summary:
      'Applied OpenAI vision, structured prompt pipelines, and document intelligence embedded directly into real business workflows.',
  },
  {
    title: 'Business Process Automation',
    summary:
      'Event-driven n8n and webhook pipelines that eliminate repetitive manual data entry, routing, and follow-up bottlenecks.',
  },
  {
    title: 'CRM & ERP Solutions',
    summary:
      'Centralized lead pipelines, deal tracking, activity logs, and inventory-to-delivery workflows built around your sales team.',
  },
  {
    title: 'WhatsApp Automation',
    summary:
      'Official WhatsApp Cloud API integrations for instant inquiry responses, lead qualification, order updates, and appointment booking.',
  },
  {
    title: 'Digital Marketing',
    summary:
      'Lead-generation funnels connected directly to Meta Ads, Google Ads, and automated CRM pipelines for measurable inquiry capture.',
  },
  {
    title: 'SEO Solutions',
    summary:
      'Semantic HTML5 structure, Open Graph metadata, schema markup, and Core Web Vitals optimization for organic discoverability.',
  },
]

export const SERVICES: ServiceItem[] = [
  {
    id: 'website-development',
    title: 'Website Development',
    badge: 'High-Conversion Web',
    description:
      'Responsive, fast-loading corporate websites, service portals, and brand experiences crafted with React, Next.js, TypeScript, and Tailwind CSS.',
    benefits: [
      'Credible first impression within 5 seconds on desktop and mobile',
      'Clean architecture optimized for Core Web Vitals and fast page loads',
      'Direct WhatsApp, booking, and lead-capture conversion paths',
    ],
    deliverables: ['Next.js / React SPA', 'Responsive UI/UX', 'Technical SEO & Analytics'],
    iconName: 'Globe',
  },
  {
    id: 'custom-software',
    title: 'Custom Software Development',
    badge: 'Tailored Systems',
    description:
      'End-to-end engineering of proprietary platforms, dashboards, and APIs when off-the-shelf tools fail to match your operations.',
    benefits: [
      'Software modeled around your exact operational rules and permissions',
      'Clean relational and NoSQL data schemas built to scale with growth',
      'Full ownership of source code, integrations, and deployment pipelines',
    ],
    deliverables: ['System Architecture', 'REST / Webhook APIs', 'Admin & Ops Portals'],
    iconName: 'Code2',
  },
  {
    id: 'mobile-app',
    title: 'Mobile App Development',
    badge: 'iOS & Android',
    description:
      'Operational and customer-facing mobile applications built with React Native and Expo for smooth field execution and real-time updates.',
    benefits: [
      'Single TypeScript codebase deploying across Android and iOS devices',
      'Role-based views for staff, managers, and delivery personnel',
      'Instant notifications, photo uploads, and live order status sync',
    ],
    deliverables: ['React Native / Expo', 'Role-Based Auth', 'Push Notifications'],
    iconName: 'Smartphone',
  },
  {
    id: 'ai-ml',
    title: 'AI & Machine Learning',
    badge: 'Applied Intelligence',
    description:
      'Practical AI applications utilizing LLM APIs, computer vision, and vector search to turn unstructured inputs into structured decisions.',
    benefits: [
      'Automate analysis of documents, images, and customer inquiries',
      'Context-aware assistants built with strict schema validation',
      'Seamless integration into existing web and SaaS interfaces',
    ],
    deliverables: ['OpenAI / Vision APIs', 'Document Intelligence', 'Semantic Search'],
    iconName: 'BrainCircuit',
  },
  {
    id: 'ai-automation',
    title: 'AI Business Automation',
    badge: '24/7 Operations',
    description:
      'Intelligent workflow orchestration connecting your web forms, spreadsheets, CRMs, and messaging tools using n8n and custom webhooks.',
    benefits: [
      'Eliminate manual copy-paste tasks between marketing and operations',
      'Instant lead qualification and automated follow-up reminders',
      'Consistent 24/7 execution without adding administrative headcount',
    ],
    deliverables: ['n8n Workflow Pipelines', 'Webhook Orchestration', 'AI Routing Agents'],
    iconName: 'Workflow',
  },
  {
    id: 'crm-erp',
    title: 'CRM & ERP Development',
    badge: 'Revenue & Ops Core',
    description:
      'Custom CRM pipelines and internal ERP modules covering leads, contacts, deals, billing, packing, and delivery tracking.',
    benefits: [
      'Zero lost leads with centralized pipelines and duplicate detection',
      'Complete visibility across sales stages, tasks, and team activity',
      'Encrypted credential handling and role-based access control',
    ],
    deliverables: ['Sales Kanban & Deals', 'Inventory & Billing Flow', 'Activity Audit Logs'],
    iconName: 'Database',
  },
  {
    id: 'whatsapp-automation',
    title: 'WhatsApp Automation',
    badge: 'Instant Messaging',
    description:
      'Meta WhatsApp Cloud API integrations engineered for instant customer replies, lead routing, booking confirmations, and CRM sync.',
    benefits: [
      'Engage prospective customers within seconds on the app they use daily',
      'Sync WhatsApp conversations automatically with your CRM records',
      'Trigger order status and appointment notifications without manual effort',
    ],
    deliverables: ['WhatsApp Cloud API', 'Webhook Bots', 'CRM Sync Triggers'],
    iconName: 'MessageSquareCode',
  },
  {
    id: 'digital-marketing',
    title: 'Digital Marketing',
    badge: 'Lead Acquisition',
    description:
      'Conversion-oriented digital campaigns and ad-to-CRM funnels engineered to capture intent-driven inquiries from Meta and Google.',
    benefits: [
      'Direct webhook capture from Meta Lead Ads and Google Ads into CRM',
      'Landing pages built specifically for campaign conversion clarity',
      'Measurable inquiry tracking from click to closed deal',
    ],
    deliverables: ['Ad Funnel Integration', 'Conversion Landing Pages', 'Lead Attribution'],
    iconName: 'Megaphone',
  },
  {
    id: 'seo-solutions',
    title: 'Search Engine Optimization',
    badge: 'Organic Growth',
    description:
      'Technical and on-page SEO engineering covering semantic markup, structured JSON-LD schema, Open Graph tags, and page speed.',
    benefits: [
      'Stronger organic visibility for local and international service searches',
      'Clean metadata and rich previews across search engines and social shares',
      'Accessible HTML structure that search crawlers index accurately',
    ],
    deliverables: ['Technical SEO Audit', 'Schema & Metadata', 'Speed Optimization'],
    iconName: 'SearchCheck',
  },
  {
    id: 'ecommerce-dev',
    title: 'E-commerce Development',
    badge: 'Digital Storefronts',
    description:
      'Bespoke brand storefronts and product catalogs with luxury storytelling, curated collections, cart flows, and seamless order inquiries.',
    benefits: [
      'Distinctive brand identity that stands apart from generic templates',
      'Mobile-first product discovery designed for higher shopper engagement',
      'Flexible integration with WhatsApp checkout or payment gateways',
    ],
    deliverables: ['Custom Storefront UI', 'Product Catalogs', 'Order & Inquiry Flows'],
    iconName: 'ShoppingBag',
  },
]

export const INDUSTRIES: IndustryItem[] = [
  {
    id: 'healthcare',
    name: 'Healthcare',
    challenge:
      'Pharmacies and healthcare teams struggle with manual billing errors, disconnected order handoffs, and slow patient coordination.',
    solution:
      'Role-based pharmacy workflow apps, batch/packing verification, delivery monitoring, and digital healthcare portals.',
    capabilities: ['Role-Based Order Pipelines', 'Delivery Tracking', 'Patient Service Portals'],
    relatedProjectSlugs: ['pharmacy-management', 'petbody-ai'],
    iconName: 'HeartPulse',
  },
  {
    id: 'education',
    name: 'Education',
    challenge:
      'Institutions, academic conferences, and student portals often rely on outdated static pages and fragmented mentorship channels.',
    solution:
      'Modern institutional websites, event portals, student job discovery platforms, and mentor-learner matching systems.',
    capabilities: ['Institutional Websites', 'Student Placement Portals', 'Event & Mentorship Hubs'],
    relatedProjectSlugs: [
      'sardar-patel-super-30',
      'amity-conference',
      'college-student-job-portal',
      'mentor-connect',
    ],
    iconName: 'GraduationCap',
  },
  {
    id: 'ecommerce',
    name: 'E-commerce',
    challenge:
      'Emerging product brands lose buyer interest when their storefront looks generic, loads slowly, or hides product craft.',
    solution:
      'Editorial brand storefronts and full-stack marketplace platforms tailored to showcase product quality and simplify ordering.',
    capabilities: ['Luxury Product Showcases', 'Artisan Marketplaces', 'WhatsApp & Cart Conversion'],
    relatedProjectSlugs: ['dume-perfumes', 'craft-vistaar'],
    iconName: 'ShoppingCart',
  },
  {
    id: 'travel-tourism',
    name: 'Travel & Tourism',
    challenge:
      'Travel agencies face drop-offs when tour packages, flight/hotel inquiries, and custom itineraries are buried in PDFs or chat threads.',
    solution:
      'Interactive travel platforms presenting curated destinations, holiday packages, and instant WhatsApp itinerary requests.',
    capabilities: ['Destination Showcases', 'Booking Assistance Flows', 'WhatsApp Inquiry Routing'],
    relatedProjectSlugs: ['ar-travels'],
    iconName: 'Plane',
  },
  {
    id: 'automotive',
    name: 'Automotive',
    challenge:
      'Detailing studios and doorstep car wash providers miss bookings due to unclear service tiers and clunky appointment scheduling.',
    solution:
      'High-impact automotive platforms featuring transparent service packages, doorstep pickup scheduling, and instant booking CTAs.',
    capabilities: ['Service Package Catalogs', 'Doorstep Booking Flows', 'Local SEO Visibility'],
    relatedProjectSlugs: ['godhra-autospa'],
    iconName: 'Car',
  },
  {
    id: 'retail-fmcg',
    name: 'Retail & FMCG',
    challenge:
      'Local appliance, water purifier, and logistics providers struggle to convert searchers into scheduled service visits or freight dispatches.',
    solution:
      'Service-focused web platforms and enterprise logistics portals with clear offerings, coverage hubs, and direct contact triggers.',
    capabilities: ['Service Lead Capture', 'Regional Coverage Portals', 'Fleet & Dispatch Info'],
    relatedProjectSlugs: ['home-spark', 'tls-transport-logistics'],
    iconName: 'Store',
  },
  {
    id: 'insurance',
    name: 'Insurance',
    challenge:
      'Complex denial codes and procedural appeal documentation overwhelm policyholders and healthcare administrative staff.',
    solution:
      'Structured AI workflow concepts designed to organize appeal evidence and draft coherent denial appeal documentation.',
    capabilities: ['Structured Appeal Drafting', 'Document Workflows', 'Secure Cloud Storage'],
    relatedProjectSlugs: ['claimappealpro'],
    iconName: 'ShieldCheck',
  },
  {
    id: 'startups',
    name: 'Startups',
    challenge:
      'Founders need to validate MVPs quickly without accumulating brittle code or fragmented customer communication tools.',
    solution:
      'Modular SaaS architectures, AI product prototypes, and automated CRM/WhatsApp pipelines built for rapid iteration.',
    capabilities: ['Rapid SaaS MVPs', 'AI Product Prototyping', 'Automated Lead Pipelines'],
    relatedProjectSlugs: ['omivian-crm', 'petbody-ai', 'leadflow-crm'],
    iconName: 'Rocket',
  },
  {
    id: 'professional-services',
    name: 'Professional Services',
    challenge:
      'Agencies, legal advisors, and consultants lose billable hours to manual inquiry follow-ups, routing logistics, and scattered spreadsheets.',
    solution:
      'AI-assisted informational platforms, smart routing tools, webhook CRMs, and automated client onboarding workflows.',
    capabilities: ['CRM & Pipeline Automation', 'AI Knowledge Assistants', 'Smart Routing Tools'],
    relatedProjectSlugs: ['ai-legal-suggestion-app', 'devito-smartroute', 'omivian-crm'],
    iconName: 'Briefcase',
  },
]

export const WHY_CHOOSE_US = [
  {
    title: 'Business-Focused Solutions',
    description:
      'Every feature starts with the operational bottleneck or revenue goal—we build software that solves real business problems, not vanity code.',
  },
  {
    title: 'Modern Technology Stack',
    description:
      'React, Next.js, TypeScript, React Native, Node.js, Spring Boot, PostgreSQL, and OpenAI APIs chosen for reliability and long-term maintainability.',
  },
  {
    title: 'Scalable Architecture',
    description:
      'Clean separation of frontend, API contracts, and persistence layers so your product can grow from MVP to multi-team operations.',
  },
  {
    title: 'AI-Powered Innovation',
    description:
      'Practical generative AI, vision scoring, and structured document workflows embedded seamlessly where intelligence adds measurable value.',
  },
  {
    title: 'User-Centric Design',
    description:
      'Mobile-first, accessible interfaces with clear information hierarchy so customers and internal staff adopt the system effortlessly.',
  },
  {
    title: 'Automation-First Approach',
    description:
      'We connect forms, WhatsApp Cloud API, n8n workflows, and CRMs from day one so leads and tasks never fall through the cracks.',
  },
  {
    title: 'End-to-End Development',
    description:
      'From discovery and UI/UX prototyping to full-stack engineering, deployment, and post-launch support with direct engineer access.',
  },
]

export const BEFORE_AFTER_COMPARISON = [
  {
    area: 'Lead Capture & Follow-Up',
    before: 'Inquiries sit in emails or spreadsheets; delayed manual replies lose hot prospects.',
    after: 'Webhooks capture leads instantly, qualify intent, sync to CRM, and trigger WhatsApp replies.',
  },
  {
    area: 'Operations & Order Tracking',
    before: 'Phone calls, paper slips, and scattered chats cause billing mistakes and handoff delays.',
    after: 'Role-based mobile & web workflows track every stage from intake to final delivery.',
  },
  {
    area: 'Customer Experience',
    before: 'Slow static sites with unclear offerings force visitors to bounce before contacting.',
    after: 'Fast, responsive platforms present clear services, trust signals, and 1-click booking.',
  },
]
