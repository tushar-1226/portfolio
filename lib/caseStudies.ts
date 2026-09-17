export type CaseStudySection = {
  heading: string;
  body: string[];
};

export type CaseStudy = {
  slug: string;
  title: string;
  tagline: string;
  role: string;
  timeframe: string;
  stack: string[];
  summary: string;
  problem: string[];
  approach: CaseStudySection[];
  outcomes: string[];
  links: { label: string; href: string }[];
  /** Optional hero screenshot. Drop the file in public/projects/ and set src to '/projects/<file>'. */
  image?: { src: string; alt: string; width: number; height: number };
};

export const caseStudies: CaseStudy[] = [
  {
    slug: 'alactic-agi',
    title: 'Alactic AGI',
    tagline: 'Enterprise AI dataset creation platform for multi-source web and document content.',
    role: 'Full-stack engineer — processing engine, Azure integration, dashboard',
    timeframe: 'Alactic Inc., Nov 2025 – Apr 2026',
    stack: ['Python', 'Flask', 'Next.js', 'Azure Cosmos DB', 'Azure Blob Storage', 'Azure OpenAI', 'BeautifulSoup4', 'Socket.IO'],
    summary:
      'Alactic AGI turns raw websites, PDFs and documents into structured, quality-scored datasets. I built the ingestion and real-time processing engine, the AI quality-scoring layer, and the Azure-backed storage and analytics that let the platform ship on the Azure Marketplace.',
    problem: [
      'Enterprise teams preparing AI training data were curating content by hand: scraping pages, cleaning text, and judging quality one document at a time.',
      'Sources were heterogeneous — HTML pages, PDFs, office documents — and arrived in batches of thousands, so anything that ran serially fell over.',
      'Customers needed to see progress and quality signals while a run was in flight, not after a long batch job finished.',
    ],
    approach: [
      {
        heading: 'Multi-source ingestion',
        body: [
          'Wrote extractors for web content (BeautifulSoup4) and document formats behind a single normalised document model, so the scoring and export stages never depend on where content came from.',
          'Stored extracted content in Azure Blob Storage with metadata and run state in Cosmos DB, keeping the Flask API stateless and horizontally scalable.',
        ],
      },
      {
        heading: 'Real-time quality scoring',
        body: [
          'Built the processing engine that scores content with Azure OpenAI and applies adaptive filtering thresholds per project, instead of a single global cutoff that either over- or under-filters.',
          'Streamed per-document progress and scores to the Next.js dashboard over Socket.IO so users can watch a run as it happens.',
        ],
      },
      {
        heading: 'Scale and operations',
        body: [
          'Designed runs as concurrent batch operations so a single project can process thousands of sources without blocking other work.',
          'Added a project-management dashboard with analytics on accepted vs. rejected content and throughput, making the quality trade-offs visible to customers.',
        ],
      },
    ],
    outcomes: [
      'Structures large-scale content with 95%+ accuracy on quality classification.',
      'Cut content processing time by ~70% compared with the manual curation workflow it replaced.',
      'Handles concurrent batch operations across thousands of sources per project.',
      'Shipped with Azure Marketplace integration for enterprise procurement.',
    ],
    links: [{ label: 'Live platform', href: 'https://platform.alactic.io/' }],
  },
  {
    slug: 'alactic-crm',
    title: 'Alactic CRM',
    tagline: 'Multi-tenant CRM that unifies leads, email and sales pipelines in one dashboard.',
    role: 'Full-stack engineer — tenant model, integrations, AI features',
    timeframe: 'Alactic Inc., 2026',
    stack: ['React', 'Node.js', 'Express', 'MongoDB', 'OpenAI', 'Docker', 'Meta Lead Ads', 'OAuth'],
    summary:
      'A CRM for sales teams that run paid social campaigns. Leads from Meta Lead Ads land directly in a pipeline, email is handled from the same screen, and OpenAI-backed features help reps work the lead history.',
    problem: [
      'Businesses were exporting Meta Lead Ads results by hand and following up from a separate inbox — leads went cold in the gap between the two.',
      'Each customer needed isolated data, their own integrations and their own users, but a separate deployment per customer was not affordable.',
      'Connecting third-party accounts (Meta, email) had to be done with OAuth rather than stored credentials.',
    ],
    approach: [
      {
        heading: 'Multi-tenancy from day one',
        body: [
          'Modelled every record in MongoDB against a tenant so one deployment serves every customer with strict data isolation, and tenant scoping is applied in the Express API layer rather than left to individual routes.',
          'Kept tenant-level configuration (pipeline stages, integrations, users) as data so onboarding a customer does not require a deploy.',
        ],
      },
      {
        heading: 'Meta Lead Ads and email integration',
        body: [
          'Integrated the Meta Lead Ads API so new leads flow straight into the pipeline as contacts, with their form answers attached.',
          'Implemented OAuth for connected accounts so users authorise access without the CRM ever holding their passwords.',
        ],
      },
      {
        heading: 'AI capabilities and delivery',
        body: [
          'Added OpenAI-powered features that work from the lead\'s history in the CRM to help reps respond faster.',
          'Containerised the API and web app with Docker so the same image runs locally, in CI and in production.',
        ],
      },
    ],
    outcomes: [
      'Leads from Meta campaigns appear in the pipeline automatically instead of after a manual export.',
      'One deployment serves every customer with per-tenant data isolation.',
      'Reps manage leads, email and pipeline stages from a single dashboard.',
      'In production for Alactic customers.',
    ],
    links: [{ label: 'Live app', href: 'https://crm.alactic.io/login' }],
  },
  {
    slug: 'hakeem-chatbot',
    title: 'Hakeem Chatbot',
    tagline: 'Fine-tuned GPT-4 assistant for a chiropractic clinic, with offline fallback.',
    role: 'Backend engineer — training pipeline, fine-tuning, API and persistence',
    timeframe: 'Alactic Inc., 2026',
    stack: ['FastAPI', 'Python', 'OpenAI', 'MongoDB', 'Pandas', 'JavaScript', 'HTML5', 'CSS3'],
    summary:
      'A patient-facing chatbot for a chiropractic clinic that answers questions about treatments, hours and booking in the clinic\'s own voice. I built the data pipeline that prepares training material, fine-tuned the model, and shipped a FastAPI service that degrades gracefully when the model API is unavailable.',
    problem: [
      'A general-purpose model gave generic or wrong answers about the clinic\'s specific services and policies.',
      'The clinic\'s knowledge lived in unstructured documents and FAQs — not in a format a model could be trained on.',
      'The widget had to keep working on the clinic\'s website even if the OpenAI API was slow or down.',
    ],
    approach: [
      {
        heading: 'Data processing pipeline',
        body: [
          'Built Pandas pipelines that clean, deduplicate and normalise the clinic\'s source material into training examples, with validation that rejects malformed records before they reach training.',
        ],
      },
      {
        heading: 'Custom fine-tuned model',
        body: [
          'Fine-tuned GPT-4 on the curated dataset so responses match the clinic\'s tone and stay within its actual services, rather than relying on prompt engineering alone.',
        ],
      },
      {
        heading: 'Resilient serving',
        body: [
          'Exposed the model through a FastAPI service with conversation history persisted in MongoDB, so multi-turn context survives page reloads.',
          'Implemented an offline fallback so that when the model API fails or times out the visitor still gets a useful response and a way to reach the clinic, rather than an error.',
        ],
      },
    ],
    outcomes: [
      'Answers reflect the clinic\'s real services and policies instead of generic model knowledge.',
      'Conversations persist across sessions with full history in MongoDB.',
      'The widget stays useful during OpenAI outages thanks to the offline fallback.',
      'Deployed on the clinic\'s production website.',
    ],
    links: [{ label: 'Live chatbot', href: 'https://hakeemproduction.alactic.io/' }],
  },
];

export function getCaseStudy(slug: string) {
  return caseStudies.find((study) => study.slug === slug);
}
