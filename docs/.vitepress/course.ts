// Single source of truth for the curriculum.
// The sidebar, progress tracking and "next lesson" navigation are all generated from this file.
// Every lesson listed here MUST exist as `docs/<base><slug>.md`.

export interface Lesson {
  slug: string // file name without .md ('' or 'index' = overview page)
  title: string
  minutes: number // estimated reading + walkthrough time
}

export interface Module {
  id: string // '01'
  title: string
  base: string // url base, e.g. '/modules/01-foundations/'
  summary: string
  workshop?: string // folder under workshops/
  lessons: Lesson[]
}

export const modules: Module[] = [
  {
    id: '00',
    title: 'Start Here',
    base: '/start/',
    summary: 'How the course works, your BD toolkit, and the business mental model for engineers.',
    lessons: [
      { slug: 'index', title: 'Welcome & how to learn', minutes: 8 },
      { slug: 'setup', title: 'Set up your BD toolkit', minutes: 15 },
      { slug: 'mental-model', title: 'The business mental model', minutes: 15 },
    ],
  },
  {
    id: '01',
    title: 'BD Foundations',
    base: '/modules/01-foundations/',
    summary: 'What business development really is, who does it, and where engineers fit in.',
    workshop: '01-foundations',
    lessons: [
      { slug: 'index', title: 'Module overview', minutes: 3 },
      { slug: '01-what-is-bd', title: 'What business development really is', minutes: 15 },
      { slug: '02-revenue-engine', title: 'The revenue engine: marketing, sales, BD, success', minutes: 18 },
      { slug: '03-technical-roles', title: 'Technical roles in BD: SE, DevRel, solutions', minutes: 15 },
      { slug: '04-engineer-advantage', title: 'The engineer\'s unfair advantage (and blind spots)', minutes: 15 },
      { slug: 'workshop', title: 'Workshop: map your company\'s revenue engine', minutes: 60 },
    ],
  },
  {
    id: '02',
    title: 'Markets & Customers',
    base: '/modules/02-markets/',
    summary: 'Who buys, why they buy, how big the opportunity is, and who else wants it.',
    workshop: '02-markets',
    lessons: [
      { slug: 'index', title: 'Module overview', minutes: 3 },
      { slug: '01-segmentation-icp', title: 'Segmentation & the ideal customer profile', minutes: 18 },
      { slug: '02-personas-buying-committee', title: 'Personas & the buying committee', minutes: 18 },
      { slug: '03-market-sizing', title: 'Market sizing: TAM, SAM, SOM', minutes: 18 },
      { slug: '04-competitive-landscape', title: 'Competitive landscape & positioning', minutes: 18 },
      { slug: 'workshop', title: 'Workshop: an ICP and market map', minutes: 75 },
    ],
  },
  {
    id: '03',
    title: 'Value & Business Models',
    base: '/modules/03-value/',
    summary: 'Value propositions, pricing models and the unit economics that decide everything.',
    workshop: '03-value',
    lessons: [
      { slug: 'index', title: 'Module overview', minutes: 3 },
      { slug: '01-value-proposition', title: 'Value propositions that engineers believe', minutes: 18 },
      { slug: '02-business-models', title: 'Business models: SaaS, usage, services, open core', minutes: 20 },
      { slug: '03-pricing-packaging', title: 'Pricing & packaging', minutes: 20 },
      { slug: '04-unit-economics', title: 'Unit economics: CAC, LTV, payback, NRR', minutes: 22 },
      { slug: 'workshop', title: 'Workshop: model a product\'s economics', minutes: 75 },
    ],
  },
  {
    id: '04',
    title: 'Customer Discovery',
    base: '/modules/04-discovery/',
    summary: 'Learning what customers really need before you build, pitch or price anything.',
    workshop: '04-discovery',
    lessons: [
      { slug: 'index', title: 'Module overview', minutes: 3 },
      { slug: '01-problem-first', title: 'Problem first: jobs-to-be-done', minutes: 18 },
      { slug: '02-interviews', title: 'Running customer interviews that do not lie', minutes: 22 },
      { slug: '03-synthesis', title: 'Synthesizing evidence into decisions', minutes: 18 },
      { slug: '04-validation', title: 'Validation experiments: landing pages to pilots', minutes: 18 },
      { slug: 'workshop', title: 'Workshop: five interviews and a synthesis', minutes: 120 },
    ],
  },
  {
    id: '05',
    title: 'Prospecting & Outreach',
    base: '/modules/05-outreach/',
    summary: 'Finding the right accounts and starting conversations people actually reply to.',
    workshop: '05-outreach',
    lessons: [
      { slug: 'index', title: 'Module overview', minutes: 3 },
      { slug: '01-lead-sources', title: 'Lead sources: inbound, outbound, community', minutes: 15 },
      { slug: '02-research-signals', title: 'Account research & buying signals', minutes: 18 },
      { slug: '03-cold-outreach', title: 'Cold email & LinkedIn that gets replies', minutes: 22 },
      { slug: '04-sequences-warm-intros', title: 'Sequences, follow-ups & warm intros', minutes: 18 },
      { slug: 'workshop', title: 'Workshop: build a 20-account outreach campaign', minutes: 90 },
    ],
  },
  {
    id: '06',
    title: 'Discovery Calls & Qualification',
    base: '/modules/06-qualification/',
    summary: 'Running first meetings, finding real pain, and deciding which deals deserve your time.',
    workshop: '06-qualification',
    lessons: [
      { slug: 'index', title: 'Module overview', minutes: 3 },
      { slug: '01-first-meeting', title: 'Anatomy of a great first meeting', minutes: 18 },
      { slug: '02-questioning', title: 'Questioning: from symptoms to business impact', minutes: 20 },
      { slug: '03-qualification-frameworks', title: 'Qualification: BANT, MEDDICC & friends', minutes: 22 },
      { slug: '04-next-steps', title: 'Mutual action plans & next steps', minutes: 15 },
      { slug: 'workshop', title: 'Workshop: role-play and score a discovery call', minutes: 75 },
    ],
  },
  {
    id: '07',
    title: 'Technical Selling',
    base: '/modules/07-technical-selling/',
    summary: 'Demos, proofs of concept, solution design and security reviews, where engineers shine.',
    workshop: '07-technical-selling',
    lessons: [
      { slug: 'index', title: 'Module overview', minutes: 3 },
      { slug: '01-demos', title: 'Demos that sell, not tour', minutes: 20 },
      { slug: '02-poc-pilots', title: 'Proofs of concept & pilots with success criteria', minutes: 20 },
      { slug: '03-solution-design', title: 'Solution design & technical proposals', minutes: 18 },
      { slug: '04-rfps-security', title: 'RFPs, security questionnaires & procurement', minutes: 18 },
      { slug: 'workshop', title: 'Workshop: a discovery-led demo and POC plan', minutes: 90 },
    ],
  },
  {
    id: '08',
    title: 'Proposals, Pricing & Negotiation',
    base: '/modules/08-negotiation/',
    summary: 'Turning interest into signed agreements without leaving value on the table.',
    workshop: '08-negotiation',
    lessons: [
      { slug: 'index', title: 'Module overview', minutes: 3 },
      { slug: '01-proposals', title: 'Writing proposals & business cases', minutes: 18 },
      { slug: '02-objections', title: 'Handling objections', minutes: 18 },
      { slug: '03-negotiation', title: 'Negotiation: BATNA, anchors & trades', minutes: 22 },
      { slug: '04-contracts', title: 'Contracts for engineers: MSA, SOW, SLA, DPA', minutes: 18 },
      { slug: 'workshop', title: 'Workshop: proposal and negotiation simulation', minutes: 90 },
    ],
  },
  {
    id: '09',
    title: 'Partnerships & Ecosystems',
    base: '/modules/09-partnerships/',
    summary: 'Integrations, resellers, marketplaces and platforms: growing through other companies.',
    workshop: '09-partnerships',
    lessons: [
      { slug: 'index', title: 'Module overview', minutes: 3 },
      { slug: '01-partner-types', title: 'Partner types & partnership models', minutes: 18 },
      { slug: '02-integration-partnerships', title: 'Integration & technology partnerships', minutes: 20 },
      { slug: '03-channels-marketplaces', title: 'Channels, resellers & cloud marketplaces', minutes: 18 },
      { slug: '04-platform-devrel', title: 'APIs, platforms & developer-led growth', minutes: 20 },
      { slug: 'workshop', title: 'Workshop: a partnership proposal', minutes: 75 },
    ],
  },
  {
    id: '10',
    title: 'Pipeline, CRM & Metrics',
    base: '/modules/10-pipeline/',
    summary: 'Treat revenue like a system: stages, conversion rates, forecasts and automation.',
    workshop: '10-pipeline',
    lessons: [
      { slug: 'index', title: 'Module overview', minutes: 3 },
      { slug: '01-pipeline-stages', title: 'Pipeline stages & exit criteria', minutes: 18 },
      { slug: '02-funnel-math', title: 'Funnel math & capacity planning', minutes: 20 },
      { slug: '03-crm-hygiene', title: 'CRM as a database: hygiene & data model', minutes: 18 },
      { slug: '04-forecasting-automation', title: 'Forecasting & automating the boring parts', minutes: 20 },
      { slug: 'workshop', title: 'Workshop: build a pipeline dashboard', minutes: 90 },
    ],
  },
  {
    id: '11',
    title: 'Relationships & Account Growth',
    base: '/modules/11-relationships/',
    summary: 'Executive communication, networking, and growing the customers you already have.',
    workshop: '11-relationships',
    lessons: [
      { slug: 'index', title: 'Module overview', minutes: 3 },
      { slug: '01-executive-communication', title: 'Executive communication & storytelling', minutes: 18 },
      { slug: '02-networking', title: 'Networking without feeling fake', minutes: 15 },
      { slug: '03-account-management', title: 'Onboarding, adoption & account management', minutes: 18 },
      { slug: '04-expansion', title: 'Expansion, renewals & customer advocacy', minutes: 18 },
      { slug: 'workshop', title: 'Workshop: an account plan', minutes: 75 },
    ],
  },
  {
    id: '12',
    title: 'Capstone: Go-to-Market Plan',
    base: '/modules/12-capstone/',
    summary: 'Take a developer product from idea to a first-year go-to-market plan and pitch.',
    workshop: '12-capstone',
    lessons: [
      { slug: 'index', title: 'Capstone overview', minutes: 5 },
      { slug: '01-strategy', title: 'Strategy: market, ICP, value & pricing', minutes: 30 },
      { slug: '02-execution', title: 'Execution: pipeline, partners & 90-day plan', minutes: 30 },
      { slug: '03-pitch', title: 'The pitch & review checklist', minutes: 25 },
    ],
  },
]

export const reference = {
  title: 'Reference',
  base: '/reference/',
  pages: [
    { slug: 'index', title: 'Reference home' },
    { slug: 'decision-guides', title: 'Decision guides' },
    { slug: 'cheatsheets', title: 'Cheat sheets & templates' },
    { slug: 'glossary', title: 'Glossary' },
    { slug: 'resources', title: 'Further resources' },
  ],
}

export function lessonPath(m: Module, l: Lesson): string {
  return l.slug === 'index' ? m.base : `${m.base}${l.slug}`
}

export const allLessons = modules.flatMap((m) =>
  m.lessons.map((l) => ({ module: m, lesson: l, path: lessonPath(m, l) })),
)
