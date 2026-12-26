export interface SchematicStage {
  role: string;
  title: string;
  detail: string;
}

export interface SystemTrack {
  id: 'agents' | 'ml' | 'data';
  label: string;
  summary: string;
  stages: SchematicStage[];
  outputLabel: string;
  stack: string[];
}

export const PROFILE = {
  name: 'Vasilis Katsikas',
  role: 'Data Scientist',
  company: 'Amplifyd',
  academy: 'Big Blue Data Academy',
  location: 'Athens, Greece',
  email: 'vasilis6194@gmail.com',
  github: 'https://github.com/vasilis6194',
  linkedin: 'https://www.linkedin.com/in/vasiliskatsikas/',
  formspreeAction: 'https://formspree.io/f/mwpkdynk',
};

export const SYSTEM_TRACKS: SystemTrack[] = [
  {
    id: 'agents',
    label: 'AI Agents',
    summary:
      'Multi-agent Gemini and Google ADK workflows that scrape live web sources, inspect photos with Vision, and return structured outputs.',
    stages: [
      { role: 'Collect', title: 'Playwright & Web Sources', detail: 'Extracts structured copy and property photos from live URLs.' },
      { role: 'Reason', title: 'Google ADK + Gemini Vision', detail: 'Coordinates sub-agents to match text strictly to each image.' },
      { role: 'Ship', title: 'Cloud Run API & React UI', detail: 'Delivers copy-ready JSON payloads behind a lightweight interface.' },
    ],
    outputLabel: 'Cloud Run · React UI',
    stack: ['Google ADK', 'Gemini', 'Playwright', 'Python'],
  },
  {
    id: 'ml',
    label: 'Predictive ML',
    summary:
      'Forecasting and classification models tuned with Optuna and XGBoost, shipped as containerized FastAPI services instead of static notebooks.',
    stages: [
      { role: 'Features', title: 'Customer & Pricing Signals', detail: 'Handles class imbalance, outliers, and RFM behavioral aggregations.' },
      { role: 'Model', title: 'XGBoost + Optuna Tuning', detail: 'Trains calibrated risk and rate forecasts with cross-validation.' },
      { role: 'Serve', title: 'FastAPI, Docker & Nginx', detail: 'Exposes real-time prediction endpoints with SSL on AWS EC2.' },
    ],
    outputLabel: 'FastAPI · Docker · AWS EC2',
    stack: ['XGBoost', 'Scikit-learn', 'Optuna', 'FastAPI'],
  },
  {
    id: 'data',
    label: 'Marketing Data',
    summary:
      'Automated Google Cloud pipelines that unify ad and analytics telemetry into clean warehouse tables and client BI dashboards.',
    stages: [
      { role: 'Ingest', title: 'GA4, Google Ads, Meta & TikTok', detail: 'Pulls daily spend, conversion, and web telemetry automatically.' },
      { role: 'Transform', title: 'BigQuery, SQL & dbt', detail: 'Standardizes attribution and campaign grain into tested models.' },
      { role: 'Report', title: 'Looker Studio & Power BI', detail: 'Surfaces ROAS, CPA, and revenue pacing for client teams.' },
    ],
    outputLabel: 'Google Cloud · BigQuery',
    stack: ['BigQuery', 'SQL', 'dbt', 'Looker Studio'],
  },
];

export interface RfmSegment {
  name: string;
  customers: number;
  sharePct: number;
  monetaryEurM: number;
  frequencyK: number;
  note: string;
}

// Verified directly from Vasilis's Customer Segmentation Power BI report (3,911 customers)
export const RFM_SEGMENTS: RfmSegment[] = [
  {
    name: 'Churn Risk',
    customers: 557,
    sharePct: 14.2,
    monetaryEurM: 1.0,
    frequencyK: 2.9,
    note: 'Highest total spend despite only 14.2% of accounts, making it the top retention priority.',
  },
  {
    name: 'Growing',
    customers: 1041,
    sharePct: 26.6,
    monetaryEurM: 0.95,
    frequencyK: 3.3,
    note: 'Most frequent buyers (3.3K orders) with room to convert into Loyal.',
  },
  {
    name: 'Loyal',
    customers: 316,
    sharePct: 8.1,
    monetaryEurM: 0.93,
    frequencyK: 2.3,
    note: 'Smallest cohort by headcount yet generates €0.93M in sustained revenue.',
  },
  {
    name: 'Inactive',
    customers: 1997,
    sharePct: 51.1,
    monetaryEurM: 0.59,
    frequencyK: 3.0,
    note: 'Over half of all accounts contributing the lowest monetary share.',
  },
];

export interface ArchiveProject {
  title: string;
  year: string;
  domain: string;
  summary: string;
  stack: string;
  href: string;
  ctaLabel: string;
}

export const ARCHIVE_PROJECTS: ArchiveProject[] = [
  {
    title: 'PAOK FC Player Performance Analysis',
    year: 'Jan 2025',
    domain: 'Sports Analytics',
    summary:
      'Scraped squad stats from the official PAOK FC site with BeautifulSoup and built a DAX-driven Power BI dashboard comparing goals, assists, and defensive actions.',
    stack: 'Python · BeautifulSoup · Power BI · DAX',
    href: 'https://github.com/vasilis6194/football-scrape-project',
    ctaLabel: 'GitHub',
  },
  {
    title: 'Netflix Catalog & Geospatial Insights',
    year: 'Dec 2024',
    domain: 'Exploratory Analytics',
    summary:
      'Mapped catalog growth and country-level release trends using API enrichment and interactive Folium maps.',
    stack: 'Python · Pandas · Folium · APIs',
    href: 'https://github.com/vasilis6194/Netflix-project',
    ctaLabel: 'GitHub',
  },
  {
    title: 'US Traffic Accident Risk Analytics',
    year: 'Dec 2024',
    domain: 'Risk & EDA',
    summary:
      'Analyzed multi-state US accident records to isolate seasonal spikes and high-risk corridors.',
    stack: 'Python · Pandas · EDA',
    href: 'https://github.com/vasilis6194/US-Accidents-Project',
    ctaLabel: 'GitHub',
  },
  {
    title: 'GymAI',
    year: 'In progress',
    domain: 'Computer Vision',
    summary:
      'Early deep-learning prototype testing exercise pose feedback from video.',
    stack: 'Python · Deep Learning',
    href: 'https://www.linkedin.com/posts/vasiliskatsikas_machinelearning-ai-deeplearning-activity-7303076906021666816-Z4Zk',
    ctaLabel: 'LinkedIn Teaser',
  },
];

export interface VideoDemo {
  id: string;
  title: string;
  context: string;
  description: string;
  poster: string;
  posterAlt: string;
  repoUrl?: string;
}

export const VIDEO_DEMOS: VideoDemo[] = [
  {
    id: 'sSgoRS7HOwE',
    title: 'Social Agent: Live Booking.com Run',
    context: 'Nov 2025 · Google 5-Day AI Agents Intensive',
    description:
      'Walkthrough of the multi-agent pipeline turning a Booking.com URL into 23 image-matched captions and hashtags via Google ADK, Gemini Vision, Cloud Run, and React.',
    poster: '/images/demos/social-agent-frame.webp',
    posterAlt: 'Hospitality Social Agent React interface showing generated image-matched posts',
    repoUrl: 'https://github.com/vasilis6194/social-media-agent-for-hospitality',
  },
  {
    id: 'N1QSKewtI2c',
    title: 'AI-Powered Competitor Insights Dashboard',
    context: '2025 · rapidbounce × Big Blue Data Academy',
    description:
      'Live presentation of our Streamlit prototype pairing competitor ADR trend benchmarking with an AI Q&A layer for hotel pricing decisions.',
    poster: '/images/demos/competitor-dashboard-frame.webp',
    posterAlt: 'Vasilis Katsikas presenting the live Streamlit ADR Trend Comparison dashboard',
  },
];

export const TOOLKIT_GROUPS = [
  {
    category: 'Data & Cloud',
    items: [
      'Python & SQL (BigQuery)',
      'dbt & Prefect pipelines',
      'Google Cloud (Cloud Run, Vertex AI)',
    ],
  },
  {
    category: 'AI & Modeling',
    items: [
      'Pandas, Scikit-learn & XGBoost',
      'LLMs, Gemini & AI Agents (ADK, MCP)',
      'FastAPI & Docker',
    ],
  },
  {
    category: 'Analytics & BI',
    items: [
      'GA4, Google Ads, Meta & TikTok Ads',
      'Looker Studio & Power BI (DAX)',
      'Git & GitHub Actions',
    ],
  },
];
