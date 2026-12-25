export interface SystemTrack {
  id: 'agents' | 'ml' | 'data';
  label: string;
  summary: string;
  nodes: { id: string; title: string; detail: string; x: number; y: number }[];
  outputLabel: string;
  stack: string[];
}

export const PROFILE = {
  name: 'Vasilis Katsikas',
  role: 'Data Scientist',
  company: 'Amplifyd',
  location: 'Athens, Greece',
  email: 'vasilis6194@gmail.com',
  github: 'https://github.com/vasilis6194',
  linkedin: 'https://www.linkedin.com/in/vasiliskatsikas/',
  formspreeAction: 'https://formspree.io/f/mwpkdynk',
  motto: 'In God we trust, all others must bring data.',
  mottoAuthor: 'W. Edwards Deming',
  personalClosing:
    'Life is war. Conquer yourself, silence your doubts, and turn your dreams into reality.',
};

export const SYSTEM_TRACKS: SystemTrack[] = [
  {
    id: 'agents',
    label: 'Multi-Agent AI',
    summary:
      'Tool-using Gemini and Google ADK pipelines that scrape web sources, inspect imagery with Vision, and return structured outputs.',
    nodes: [
      { id: 'n1', title: 'Web Sources', detail: 'URLs, text & images', x: 16, y: 42 },
      { id: 'n2', title: 'ADK Orchestrator', detail: 'Routes sub-agents', x: 208, y: 42 },
      { id: 'n3', title: 'Playwright + Vision', detail: 'Scraping & vision', x: 208, y: 158 },
      { id: 'n4', title: 'Structured Output', detail: 'JSON & React UI', x: 400, y: 100 },
    ],
    outputLabel: 'Deployed on Cloud Run + React UI',
    stack: ['Google ADK', 'Gemini', 'Playwright', 'Python', 'Cloud Run'],
  },
  {
    id: 'ml',
    label: 'Predictive ML',
    summary:
      'End-to-end modeling for churn prediction, demand forecasting, and pricing analytics with tuned tree models behind live APIs.',
    nodes: [
      { id: 'm1', title: 'Feature Store', detail: 'Customer & RFM data', x: 16, y: 42 },
      { id: 'm2', title: 'Optuna + XGBoost', detail: 'Tuned risk models', x: 208, y: 42 },
      { id: 'm3', title: 'FastAPI Service', detail: 'Real-time inference', x: 208, y: 158 },
      { id: 'm4', title: 'Docker + Nginx', detail: 'AWS EC2 + Dashboard', x: 400, y: 100 },
    ],
    outputLabel: 'Containerized inference & analytics UI',
    stack: ['Scikit-learn', 'XGBoost', 'Optuna', 'FastAPI', 'Docker'],
  },
  {
    id: 'data',
    label: 'Marketing Data',
    summary:
      'Automated pipelines unifying ad and web telemetry into warehouse models and executive BI views for client teams.',
    nodes: [
      { id: 'd1', title: 'Ad & Web APIs', detail: 'GA4, Ads, Meta, TikTok', x: 16, y: 42 },
      { id: 'd2', title: 'BigQuery + SQL', detail: 'Warehouse & models', x: 208, y: 42 },
      { id: 'd3', title: 'Python Pipelines', detail: 'Scheduled GCP jobs', x: 208, y: 158 },
      { id: 'd4', title: 'Looker & Power BI', detail: 'ROAS, CPA & revenue', x: 400, y: 100 },
    ],
    outputLabel: 'Automated reporting on Google Cloud Platform',
    stack: ['BigQuery', 'SQL', 'GCP', 'dbt', 'Looker Studio'],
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
    note: 'Highest total spend despite representing only 14.2% of accounts — primary retention target.',
  },
  {
    name: 'Growing',
    customers: 1041,
    sharePct: 26.6,
    monetaryEurM: 0.95,
    frequencyK: 3.3,
    note: 'Highest purchase frequency (3.3K transactions) with strong expansion potential.',
  },
  {
    name: 'Loyal',
    customers: 316,
    sharePct: 8.1,
    monetaryEurM: 0.93,
    frequencyK: 2.3,
    note: 'Smallest cohort by headcount yet drives €0.93M in sustained revenue.',
  },
  {
    name: 'Inactive',
    customers: 1997,
    sharePct: 51.1,
    monetaryEurM: 0.59,
    frequencyK: 3.0,
    note: 'Over half of the customer base contributing the lowest monetary share (€0.59M).',
  },
];

export interface ArchiveProject {
  title: string;
  domain: string;
  summary: string;
  stack: string;
  href: string;
  ctaLabel: string;
  status?: string;
}

export const ARCHIVE_PROJECTS: ArchiveProject[] = [
  {
    title: 'PAOK FC Player Performance Analysis',
    domain: 'Sports Analytics',
    summary:
      'Scraped player statistics from the official club site with BeautifulSoup, processed goals, assists, accuracy, and defensive metrics in Pandas, and built an interactive DAX-driven Power BI dashboard.',
    stack: 'Python · BeautifulSoup · Pandas · Power BI · DAX',
    href: 'https://github.com/vasilis6194/football-scrape-project',
    ctaLabel: 'GitHub',
  },
  {
    title: 'Netflix Catalog & Geospatial Insights',
    domain: 'Exploratory Analytics',
    summary:
      'Analyzed Netflix catalog trends and release distribution across geographies using external API enrichment and interactive Folium maps.',
    stack: 'Python · Pandas · APIs · Folium',
    href: 'https://github.com/vasilis6194/Netflix-project',
    ctaLabel: 'GitHub',
  },
  {
    title: 'US Traffic Accident Risk Analytics',
    domain: 'Geospatial & Risk',
    summary:
      'Explored multi-state US accident records to isolate seasonal spikes and high-risk corridors relevant to insurance pricing and urban safety.',
    stack: 'Python · Pandas · EDA · Visualization',
    href: 'https://github.com/vasilis6194/US-Accidents-Project',
    ctaLabel: 'GitHub',
  },
  {
    title: 'GymAI',
    domain: 'Applied Computer Vision',
    summary:
      'Deep learning experiment exploring exercise assistance and computer vision workflows.',
    stack: 'Python · Deep Learning',
    href: 'https://www.linkedin.com/posts/vasiliskatsikas_machinelearning-ai-deeplearning-activity-7303076906021666816-Z4Zk',
    ctaLabel: 'LinkedIn Teaser',
    status: 'In progress',
  },
];

export interface VideoDemo {
  id: string;
  title: string;
  context: string;
  description: string;
  repoUrl?: string;
}

export const VIDEO_DEMOS: VideoDemo[] = [
  {
    id: 'sSgoRS7HOwE',
    title: 'Social Agent: Live Booking.com Run',
    context: 'Google 5-Day AI Agents Intensive · Capstone Walkthrough',
    description:
      'Live walkthrough of the multi-agent pipeline turning a Booking.com hotel URL into 23 image-aware captions and hashtags via Google ADK, Gemini Vision, Cloud Run, and React.',
    repoUrl: 'https://github.com/vasilis6194/social-media-agent-for-hospitality',
  },
  {
    id: 'N1QSKewtI2c',
    title: 'AI-Powered Competitor Insights Dashboard for Hotels',
    context: 'rapidbounce × Big Blue Data Academy',
    description:
      'Interactive hospitality analytics prototype combining competitor rate benchmarking with AI-assisted market commentary for hotel revenue teams.',
  },
];

export const TOOLKIT_GROUPS = [
  {
    category: 'Machine Learning & AI',
    items: [
      'Python (Pandas, NumPy, Scikit-learn)',
      'XGBoost & Optuna hyperparameter tuning',
      'Google ADK, Gemini & Vision models',
      'Multi-agent pipelines & tool orchestration',
      'Predictive modeling & K-Means clustering',
    ],
  },
  {
    category: 'Data Engineering & Cloud',
    items: [
      'Google Cloud Platform (BigQuery, Cloud Run, Vertex AI)',
      'SQL, dbt & automated analytics pipelines',
      'FastAPI inference services',
      'Docker, Nginx & AWS EC2 deployment',
      'MongoDB & automated data ingestion',
    ],
  },
  {
    category: 'Marketing Analytics & BI',
    items: [
      'GA4, Google Ads, Meta & TikTok Ads data',
      'Looker Studio automated client reporting',
      'Power BI & DAX analytical models',
      'Streamlit & React analytics interfaces',
      'BeautifulSoup scraping & Folium geospatial maps',
    ],
  },
];
