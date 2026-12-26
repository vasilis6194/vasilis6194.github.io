import type { ArchiveProject, RfmSegment, SystemTrack, VideoDemo } from './portfolio';

export type Locale = 'en' | 'el';

export interface SiteCopy {
  lang: Locale;
  profileName: string;
  location: string;
  skipToContent: string;
  meta: {
    title: string;
    description: string;
    ogAlt: string;
  };
  nav: {
    homeAria: string;
    primaryAria: string;
    mobileAria: string;
    toggleMenu: string;
    work: string;
    demos: string;
    about: string;
    contact: string;
  };
  hero: {
    heading: string;
    bioBeforeName: string;
    bioAfterName: string;
    bioAfterCompany: string;
    bioAfterAcademy: string;
    ctaWork: string;
    ctaContact: string;
    tablistAria: string;
    tracks: SystemTrack[];
  };
  work: {
    heading: string;
    flagship: {
      date: string;
      event: string;
      title: string;
      description: string;
      noteLabel: string;
      noteBody: string;
      ctaRepo: string;
      ctaDemo: string;
      imgAlt: string;
    };
    hospitality: {
      date: string;
      event: string;
      title: string;
      description: string;
      noteLabel: string;
      noteBody: string;
      ctaRepo: string;
      explorerTitle: string;
      illustrativeLabel: string;
      leadTimeLabel: string;
      daySingular: string;
      dayPlural: string;
      seasonLabel: string;
      seasons: { peak: string; shoulder: string; low: string };
      depositLabel: string;
      deposits: { none: string; refundable: string; nonref: string };
      cancelRiskLabel: string;
      adrLabel: string;
      disclaimer: string;
    };
    rfm: {
      date: string;
      accounts: string;
      title: string;
      description: string;
      noteLabel: string;
      noteBody: string;
      ctaPowerBi: string;
      ctaRepo: string;
      captionMonetary: string;
      captionCustomers: string;
      toggleAria: string;
      btnRevenue: string;
      btnShare: string;
      footnote: string;
      segments: RfmSegment[];
    };
    churn: {
      title: string;
      date: string;
      description: string;
      ctaRepo: string;
      splitTitle: string;
      splitAria: string;
      retainedLabel: string;
      churnedLabel: string;
    };
  };
  archive: {
    heading: string;
    projects: ArchiveProject[];
  };
  demos: {
    heading: string;
    playBtn: string;
    playAriaPrefix: string;
    openYoutube: string;
    sourceCode: string;
    items: VideoDemo[];
  };
  about: {
    heading: string;
    portraitAlt: string;
    p1Start: string;
    p1AfterCompany: string;
    p2Start: string;
    p2AfterAcademy: string;
    p2Degree: string;
    p2AfterDegree: string;
    ledger: {
      industryLabel: string;
      industryTitle: string;
      industrySub: string;
      teachingLabel: string;
      teachingTitle: string;
      teachingSub: string;
      gradLabel: string;
      gradTitle: string;
      gradSub: string;
    };
    toolkitHeading: string;
    toolkitGroups: { category: string; items: string[] }[];
  };
  contact: {
    heading: string;
    intro: string;
    emailLabel: string;
    localTimeLabel: string;
    nameLabel: string;
    namePlaceholder: string;
    emailPlaceholder: string;
    messageLabel: string;
    messagePlaceholder: string;
    submitBtn: string;
    sectionsTitle: string;
    elsewhereTitle: string;
  };
}

const EN_COPY: SiteCopy = {
  lang: 'en',
  profileName: 'Vasilis Katsikas',
  location: 'Athens, Greece',
  skipToContent: 'Skip to main content',
  meta: {
    title: 'Vasilis Katsikas - Data Scientist & Instructor',
    description:
      'Portfolio of Vasilis Katsikas, Data Scientist at Amplifyd and Data Science Instructor at Big Blue Data Academy in Athens. Predictive machine learning, automated cloud data pipelines, and multi-agent AI systems.',
    ogAlt: 'Vasilis Katsikas, Data Scientist at Amplifyd and Data Science Instructor at Big Blue Data Academy',
  },
  nav: {
    homeAria: 'Vasilis Katsikas Home',
    primaryAria: 'Primary navigation',
    mobileAria: 'Mobile navigation',
    toggleMenu: 'Toggle navigation menu',
    work: 'Work',
    demos: 'Demos',
    about: 'About',
    contact: 'Contact',
  },
  hero: {
    heading: 'Applied ML, cloud data, and AI agents',
    bioBeforeName: 'I am ',
    bioAfterName: ', a Data Scientist at ',
    bioAfterCompany: ' and Instructor at ',
    bioAfterAcademy:
      '. I build forecasting models behind production APIs, run Google Cloud analytics pipelines, and ship multi-agent AI tools.',
    ctaWork: 'Explore selected work',
    ctaContact: 'Start a conversation',
    tablistAria: 'Engineering architecture domains',
    tracks: [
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
        stack: ['Google ADK', 'Gemini', 'Playwright', 'Cloud Run', 'Python'],
      },
      {
        id: 'ml',
        label: 'Predictive ML',
        summary:
          'Forecasting and classification models tuned with Optuna and XGBoost, shipped as containerized FastAPI services.',
        stages: [
          { role: 'Features', title: 'Customer & Pricing Signals', detail: 'Handles class imbalance, outliers, and RFM behavioral aggregations.' },
          { role: 'Model', title: 'XGBoost + Optuna Tuning', detail: 'Trains calibrated risk and rate forecasts with cross-validation.' },
          { role: 'Serve', title: 'FastAPI, Docker & Nginx', detail: 'Exposes real-time prediction endpoints with SSL on AWS EC2.' },
        ],
        stack: ['XGBoost', 'Scikit-learn', 'Optuna', 'FastAPI', 'Docker'],
      },
      {
        id: 'data',
        label: 'Marketing Data',
        summary:
          'Automated Google Cloud pipelines that unify ad and analytics telemetry into tested warehouse tables and client dashboards.',
        stages: [
          { role: 'Ingest', title: 'GA4, Google Ads, Meta & TikTok', detail: 'Pulls daily spend, conversion, and web telemetry automatically.' },
          { role: 'Transform', title: 'BigQuery, SQL & dbt', detail: 'Standardizes attribution and campaign grain into tested models.' },
          { role: 'Report', title: 'Looker Studio & Power BI', detail: 'Surfaces ROAS, CPA, and revenue pacing for client teams.' },
        ],
        stack: ['BigQuery', 'SQL', 'dbt', 'Prefect', 'Looker Studio'],
      },
    ],
  },
  work: {
    heading: 'Selected work',
    flagship: {
      date: 'Nov 2025',
      event: 'Google 5-Day AI Agents Intensive',
      title: 'Hospitality Social Media AI Agent',
      description:
        'Multi-agent pipeline built with Google ADK and Gemini Vision. Give it a Booking.com listing URL and optional hotel site; it scrapes structured details and photos, inspects each photo with Vision, and serves ready-to-copy social captions from Cloud Run to a React UI.',
      noteLabel: 'Build note:',
      noteBody:
        'Prompting Gemini was the easy half. Most of the real engineering went into keeping Playwright scraping steady across messy listing pages and preventing captions from hallucinating amenities missing from the photo.',
      ctaRepo: 'Inspect repository',
      ctaDemo: 'Watch walkthrough',
      imgAlt:
        'Hospitality Social Agent web interface showing the Booking.com URL form and generated image-matched social posts',
    },
    hospitality: {
      date: 'Feb 2025',
      event: 'End-to-End AWS Deployment',
      title: 'Hospitality Cancellations & ADR Forecasting',
      description:
        'Machine learning pipeline predicting hotel booking cancellations and Average Daily Rate (ADR), tuned with Optuna and shipped behind FastAPI, React, Docker, Nginx, and Let’s Encrypt SSL on AWS EC2.',
      noteLabel: 'Why I built it:',
      noteBody:
        'Shipped all the way to HTTPS on EC2 to practice full production ML deployment. Debugging Nginx reverse-proxy headers and curbing Optuna overfitting took more work than training the baseline model.',
      ctaRepo: 'View on GitHub',
      explorerTitle: 'Booking Risk & ADR Explorer',
      illustrativeLabel: 'Illustrative',
      leadTimeLabel: 'Booking lead time',
      daySingular: 'day',
      dayPlural: 'days',
      seasonLabel: 'Season',
      seasons: { peak: 'Peak Summer', shoulder: 'Shoulder', low: 'Off-Peak' },
      depositLabel: 'Deposit policy',
      deposits: { none: 'No deposit', refundable: 'Refundable', nonref: 'Non-refundable' },
      cancelRiskLabel: 'Cancellation risk',
      adrLabel: 'Illustrative ADR',
      disclaimer:
        'Demonstrates directional sensitivity modeled by the FastAPI service; not connected to live AWS inference.',
    },
    rfm: {
      date: 'Mar 2025',
      accounts: '3,911 retail accounts',
      title: 'RFM Customer Segmentation for Retail',
      description:
        'Converted raw invoice rows into Recency, Frequency, and Monetary features and segmented 3,911 retail accounts with K-Means clustering inside an interactive Power BI report.',
      noteLabel: 'Key finding:',
      noteBody:
        'The 14.2% Churn Risk cohort held €1.00M, more revenue than the Loyal segment, which changed the retention priority immediately.',
      ctaPowerBi: 'Open Power BI report',
      ctaRepo: 'GitHub repository',
      captionMonetary: 'Monetary value by cluster (€ millions)',
      captionCustomers: 'Customer headcount & share by cluster (n = 3,911)',
      toggleAria: 'Switch RFM chart metric',
      btnRevenue: 'Revenue (€M)',
      btnShare: 'Customer share',
      footnote: 'Verified figures from the published Power BI report (€3.47M total across 3,911 customers).',
      segments: [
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
      ],
    },
    churn: {
      title: 'Churnflix: Bank Churn Prediction App',
      date: 'Feb 2025',
      description:
        'Full-stack XGBoost churn classifier pairing a React analytics dashboard with a FastAPI inference service in Docker Compose. Handles the 20.4% churn imbalance during training and exposes live predictions over HTTP.',
      ctaRepo: 'View on GitHub',
      splitTitle: 'Observed dataset retention split',
      splitAria: '79.6 percent retained customers versus 20.4 percent churned customers',
      retainedLabel: 'retained',
      churnedLabel: 'churned',
    },
  },
  archive: {
    heading: 'More analytical work',
    projects: [
      {
        title: 'PAOK FC Player Performance Analysis',
        year: 'Jan 2025',
        domain: 'Sports Analytics',
        summary:
          'Scraped squad stats from the official PAOK FC site with BeautifulSoup and built a DAX-driven Power BI dashboard comparing goals, assists, and defensive actions.',
        stack: ['Python', 'BeautifulSoup', 'Power BI', 'DAX'],
        href: 'https://github.com/vasilis6194/football-scrape-project',
        ctaLabel: 'GitHub',
      },
      {
        title: 'Netflix Catalog & Geospatial Insights',
        year: 'Dec 2024',
        domain: 'Exploratory Analytics',
        summary:
          'Mapped catalog growth and country-level release trends using API enrichment and interactive Folium maps.',
        stack: ['Python', 'Pandas', 'Folium', 'APIs'],
        href: 'https://github.com/vasilis6194/Netflix-project',
        ctaLabel: 'GitHub',
      },
      {
        title: 'US Traffic Accident Risk Analytics',
        year: 'Dec 2024',
        domain: 'Risk & EDA',
        summary:
          'Analyzed multi-state US accident records to isolate seasonal spikes and high-risk corridors.',
        stack: ['Python', 'Pandas', 'EDA'],
        href: 'https://github.com/vasilis6194/US-Accidents-Project',
        ctaLabel: 'GitHub',
      },
      {
        title: 'GymAI',
        year: 'In progress',
        domain: 'Computer Vision',
        summary: 'Early deep-learning prototype testing exercise pose feedback from video.',
        stack: ['Python', 'Deep Learning'],
        href: 'https://www.linkedin.com/posts/vasiliskatsikas_machinelearning-ai-deeplearning-activity-7303076906021666816-Z4Zk',
        ctaLabel: 'LinkedIn Teaser',
      },
    ],
  },
  demos: {
    heading: 'Recorded project demos',
    playBtn: 'Play demo video',
    playAriaPrefix: 'Play video:',
    openYoutube: 'Open on YouTube',
    sourceCode: 'Source code',
    items: [
      {
        id: 'sSgoRS7HOwE',
        title: 'Social Agent: Live Booking.com Run',
        date: 'Nov 2025',
        context: 'Google 5-Day AI Agents Intensive',
        description:
          'Walkthrough of the multi-agent pipeline turning a Booking.com URL into 23 image-matched captions and hashtags via Google ADK, Gemini Vision, Cloud Run, and React.',
        poster: '/images/demos/social-agent-frame.webp',
        posterAlt: 'Hospitality Social Agent React interface showing generated image-matched posts',
        repoUrl: 'https://github.com/vasilis6194/social-media-agent-for-hospitality',
      },
      {
        id: 'N1QSKewtI2c',
        title: 'AI-Powered Competitor Insights Dashboard',
        date: 'May 2025',
        context: 'rapidbounce × Big Blue Data Academy',
        description:
          'Live presentation of our Streamlit prototype pairing competitor ADR trend benchmarking with an AI Q&A layer for hotel pricing decisions.',
        poster: '/images/demos/competitor-dashboard-frame.webp',
        posterAlt: 'Vasilis Katsikas presenting the live Streamlit ADR Trend Comparison dashboard',
      },
    ],
  },
  about: {
    heading: 'About me',
    portraitAlt: 'Portrait of Vasilis Katsikas',
    p1Start: 'Most weeks at ',
    p1AfterCompany:
      ' I maintain automated Google Cloud pipelines across GA4, Google Ads, Meta, and TikTok, build forecasting models, and help client teams see what their marketing spend is actually driving.',
    p2Start: 'Outside client work, I teach Python, SQL, and applied machine learning to cohorts at ',
    p2AfterAcademy: ' while finishing my ',
    p2Degree: 'M.Sc. in Data Science & Machine Learning',
    p2AfterDegree: ' at the Hellenic Open University.',
    ledger: {
      industryLabel: 'Industry',
      industryTitle: 'Data Scientist, Amplifyd',
      industrySub: 'Marketing analytics & AI pipelines',
      teachingLabel: 'Teaching',
      teachingTitle: 'Data Science Instructor',
      teachingSub: 'Big Blue Data Academy',
      gradLabel: 'Graduate Studies',
      gradTitle: 'M.Sc. Data Science & ML',
      gradSub: 'Hellenic Open University',
    },
    toolkitHeading: 'Tools I work in daily',
    toolkitGroups: [
      {
        category: 'Data & Cloud',
        items: ['Python & SQL (BigQuery)', 'dbt & Prefect pipelines', 'Google Cloud (Cloud Run, Vertex AI)'],
      },
      {
        category: 'AI & Modeling',
        items: ['Pandas, Scikit-learn & XGBoost', 'LLMs, Gemini & AI Agents (ADK, MCP)', 'FastAPI & Docker'],
      },
      {
        category: 'Analytics & BI',
        items: ['GA4, Google Ads, Meta & TikTok Ads', 'Looker Studio & Power BI (DAX)', 'Git & GitHub Actions'],
      },
    ],
  },
  contact: {
    heading: 'Get in touch.',
    intro:
      'Open to conversations about applied machine learning, marketing data pipelines, AI agents, or data science mentoring.',
    emailLabel: 'Email',
    localTimeLabel: 'Local time',
    nameLabel: 'Name',
    namePlaceholder: 'Your name',
    emailPlaceholder: 'you@company.com',
    messageLabel: 'Message',
    messagePlaceholder: 'Tell me about the dataset, problem, or project you have in mind.',
    submitBtn: 'Send message',
    sectionsTitle: 'Sections',
    elsewhereTitle: 'Elsewhere',
  },
};

const EL_COPY: SiteCopy = {
  lang: 'el',
  profileName: 'Βασίλης Κατσίκας',
  location: 'Αθήνα, Ελλάδα',
  skipToContent: 'Μετάβαση στο περιεχόμενο',
  meta: {
    title: 'Βασίλης Κατσίκας - Data Scientist & Instructor',
    description:
      'Portfolio του Βασίλη Κατσίκα, Data Scientist στην Amplifyd και Data Science Instructor στην Big Blue Data Academy στην Αθήνα. Predictive ML, αυτοματοποιημένα cloud pipelines και AI agents.',
    ogAlt: 'Βασίλης Κατσίκας, Data Scientist στην Amplifyd και Data Science Instructor στην Big Blue Data Academy',
  },
  nav: {
    homeAria: 'Βασίλης Κατσίκας Αρχική',
    primaryAria: 'Κύρια πλοήγηση',
    mobileAria: 'Πλοήγηση κινητού',
    toggleMenu: 'Άνοιγμα μενού πλοήγησης',
    work: 'Έργα',
    demos: 'Demos',
    about: 'Σχετικά',
    contact: 'Επικοινωνία',
  },
  hero: {
    heading: 'Applied ML, cloud data και AI agents',
    bioBeforeName: 'Είμαι ο ',
    bioAfterName: ', Data Scientist στην ',
    bioAfterCompany: ' και Instructor στην ',
    bioAfterAcademy:
      '. Αναπτύσσω μοντέλα πρόβλεψης πίσω από production APIs, συντηρώ Google Cloud analytics pipelines και χτίζω multi-agent AI εργαλεία.',
    ctaWork: 'Δες τα έργα',
    ctaContact: 'Επικοινωνία',
    tablistAria: 'Τομείς αρχιτεκτονικής',
    tracks: [
      {
        id: 'agents',
        label: 'AI Agents',
        summary:
          'Multi-agent ροές με Gemini και Google ADK που συλλέγουν δεδομένα από το web, αναλύουν εικόνες με Vision και επιστρέφουν δομημένα outputs.',
        stages: [
          { role: 'Συλλογή', title: 'Playwright & Web Sources', detail: 'Αντλεί δομημένα κείμενα και φωτογραφίες από live URLs.' },
          { role: 'Ανάλυση', title: 'Google ADK + Gemini Vision', detail: 'Συντονίζει sub-agents ώστε το κείμενο να ταιριάζει ακριβώς με κάθε εικόνα.' },
          { role: 'Παράδοση', title: 'Cloud Run API & React UI', detail: 'Επιστρέφει έτοιμο JSON σε ένα καθαρό, άμεσα αξιοποιήσιμο interface.' },
        ],
        stack: ['Google ADK', 'Gemini', 'Playwright', 'Cloud Run', 'Python'],
      },
      {
        id: 'ml',
        label: 'Predictive ML',
        summary:
          'Μοντέλα πρόβλεψης και classification με Optuna και XGBoost, ανεβασμένα ως containerized FastAPI services.',
        stages: [
          { role: 'Features', title: 'Δεδομένα πελατών & τιμών', detail: 'Διαχείριση class imbalance, outliers και RFM συμπεριφορικών μετρικών.' },
          { role: 'Μοντέλο', title: 'XGBoost + Optuna Tuning', detail: 'Εκπαίδευση και cross-validation για αξιόπιστες εκτιμήσεις ρίσκου και τιμής.' },
          { role: 'Παραγωγή', title: 'FastAPI, Docker & Nginx', detail: 'Real-time prediction endpoints με SSL σε AWS EC2.' },
        ],
        stack: ['XGBoost', 'Scikit-learn', 'Optuna', 'FastAPI', 'Docker'],
      },
      {
        id: 'data',
        label: 'Marketing Data',
        summary:
          'Αυτοματοποιημένα Google Cloud pipelines που ενοποιούν διαφημιστικά και web δεδομένα σε αξιόπιστα warehouse tables και client dashboards.',
        stages: [
          { role: 'Συλλογή', title: 'GA4, Google Ads, Meta & TikTok', detail: 'Καθημερινή αυτοματοποιημένη άντληση spend, conversions και traffic.' },
          { role: 'Μοντελοποίηση', title: 'BigQuery, SQL & dbt', detail: 'Ενιαίο attribution και καθαρά, ελεγμένα data models στο warehouse.' },
          { role: 'Reporting', title: 'Looker Studio & Power BI', detail: 'Καθαρή εικόνα για ROAS, CPA και ρυθμό εσόδων στις ομάδες πελατών.' },
        ],
        stack: ['BigQuery', 'SQL', 'dbt', 'Prefect', 'Looker Studio'],
      },
    ],
  },
  work: {
    heading: 'Επιλεγμένα έργα',
    flagship: {
      date: 'Νοε 2025',
      event: 'Google 5-Day AI Agents Intensive',
      title: 'Hospitality Social Media AI Agent',
      description:
        'Multi-agent pipeline με Google ADK και Gemini Vision. Δέχεται ένα Booking.com URL και προαιρετικά το site του καταλύματος, αντλεί στοιχεία και φωτογραφίες, αναλύει κάθε εικόνα με Vision και παράγει έτοιμα captions και hashtags από Cloud Run σε React UI.',
      noteLabel: 'Σημείωση:',
      noteBody:
        'Το prompting στο Gemini ήταν το εύκολο κομμάτι. Η πραγματική δουλειά ήταν να κρατήσω σταθερό το Playwright scraping σε ανομοιόμορφες σελίδες και να αποτρέψω τα captions από το να επινοούν παροχές που δεν υπάρχουν στη φωτογραφία.',
      ctaRepo: 'Δες το repository',
      ctaDemo: 'Δες το walkthrough',
      imgAlt:
        'Περιβάλλον του Hospitality Social Agent με τη φόρμα Booking.com URL και τα παραγόμενα social posts',
    },
    hospitality: {
      date: 'Φεβ 2025',
      event: 'End-to-End AWS Deployment',
      title: 'Hospitality Cancellations & ADR Forecasting',
      description:
        'Ολοκληρωμένο ML pipeline για πρόβλεψη ακυρώσεων κρατήσεων και Average Daily Rate (ADR), με hyperparameter tuning σε Optuna και deployment πίσω από FastAPI, React, Docker, Nginx και Let’s Encrypt SSL σε AWS EC2.',
      noteLabel: 'Γιατί το έφτιαξα:',
      noteBody:
        'Το ανέβασα μέχρι HTTPS σε EC2 για να εξασκηθώ σε πραγματικό production ML deployment. Το debugging σε Nginx reverse-proxy headers και ο περιορισμός του overfitting στο Optuna απαίτησαν περισσότερη δουλειά από την ίδια την εκπαίδευση του baseline μοντέλου.',
      ctaRepo: 'Δες στο GitHub',
      explorerTitle: 'Booking Risk & ADR Explorer',
      illustrativeLabel: 'Ενδεικτικό',
      leadTimeLabel: 'Κράτηση νωρίτερα',
      daySingular: 'μέρα',
      dayPlural: 'μέρες',
      seasonLabel: 'Σεζόν',
      seasons: { peak: 'Υψηλή (Καλοκαίρι)', shoulder: 'Ενδιάμεση', low: 'Χαμηλή' },
      depositLabel: 'Πολιτική προκαταβολής',
      deposits: { none: 'Χωρίς προκαταβολή', refundable: 'Επιστρέψιμη', nonref: 'Μη επιστρέψιμη' },
      cancelRiskLabel: 'Πιθανότητα ακύρωσης',
      adrLabel: 'Ενδεικτικό ADR',
      disclaimer:
        'Δείχνει ενδεικτικά τη συμπεριφορά που μοντελοποιεί το FastAPI service. Δεν συνδέεται με live AWS inference.',
    },
    rfm: {
      date: 'Μαρ 2025',
      accounts: '3.911 πελάτες retail',
      title: 'RFM Customer Segmentation for Retail',
      description:
        'Μετατροπή συναλλακτικών δεδομένων σε Recency, Frequency και Monetary features και ομαδοποίηση 3.911 πελατών με K-Means clustering μέσα σε διαδραστικό Power BI report.',
      noteLabel: 'Βασικό εύρημα:',
      noteBody:
        'Το 14,2% των πελατών στην κατηγορία Churn Risk συγκέντρωνε €1,00M, μεγαλύτερο τζίρο από τους Loyal πελάτες, κάτι που άλλαξε αμέσως τις προτεραιότητες retention.',
      ctaPowerBi: 'Άνοιξε το Power BI report',
      ctaRepo: 'GitHub repository',
      captionMonetary: 'Τζίρος ανά κατηγορία (€ εκατ.)',
      captionCustomers: 'Πλήθος & ποσοστό πελατών ανά κατηγορία (n = 3.911)',
      toggleAria: 'Εναλλαγή μετρικής RFM',
      btnRevenue: 'Τζίρος (€M)',
      btnShare: 'Μερίδιο πελατών',
      footnote: 'Πραγματικά στοιχεία από το δημοσιευμένο Power BI report (σύνολο €3,47M σε 3.911 πελάτες).',
      segments: [
        {
          name: 'Churn Risk',
          customers: 557,
          sharePct: 14.2,
          monetaryEurM: 1.0,
          frequencyK: 2.9,
          note: 'Υψηλότερος συνολικός τζίρος παρά το 14,2% των λογαριασμών, κορυφαία προτεραιότητα retention.',
        },
        {
          name: 'Growing',
          customers: 1041,
          sharePct: 26.6,
          monetaryEurM: 0.95,
          frequencyK: 3.3,
          note: 'Οι πιο συχνοί αγοραστές (3,3K παραγγελίες) με προοπτική μετάβασης σε Loyal.',
        },
        {
          name: 'Loyal',
          customers: 316,
          sharePct: 8.1,
          monetaryEurM: 0.93,
          frequencyK: 2.3,
          note: 'Η μικρότερη ομάδα αριθμητικά, αλλά αποδίδει €0,93M σε σταθερά έσοδα.',
        },
        {
          name: 'Inactive',
          customers: 1997,
          sharePct: 51.1,
          monetaryEurM: 0.59,
          frequencyK: 3.0,
          note: 'Πάνω από τους μισούς πελάτες με τη χαμηλότερη συνεισφορά στον τζίρο.',
        },
      ],
    },
    churn: {
      title: 'Churnflix: Bank Churn Prediction App',
      date: 'Φεβ 2025',
      description:
        'Full-stack εφαρμογή πρόβλεψης αποχώρησης πελατών με XGBoost, React analytics dashboard και FastAPI backend σε Docker Compose. Διαχειρίζεται το 20,4% churn imbalance στην εκπαίδευση και σερβίρει live προβλέψεις μέσω HTTP.',
      ctaRepo: 'Δες στο GitHub',
      splitTitle: 'Πραγματική κατανομή διατήρησης στο dataset',
      splitAria: '79,6 τοις εκατό πελάτες που παρέμειναν έναντι 20,4 τοις εκατό που αποχώρησαν',
      retainedLabel: 'παρέμειναν',
      churnedLabel: 'αποχώρησαν',
    },
  },
  archive: {
    heading: 'Περισσότερα έργα',
    projects: [
      {
        title: 'PAOK FC Player Performance Analysis',
        year: 'Ιαν 2025',
        domain: 'Sports Analytics',
        summary:
          'Web scraping στατιστικών παικτών από το επίσημο site του ΠΑΟΚ με BeautifulSoup και διαδραστικό Power BI dashboard με DAX για γκολ, ασίστ και αμυντικές επιδόσεις.',
        stack: ['Python', 'BeautifulSoup', 'Power BI', 'DAX'],
        href: 'https://github.com/vasilis6194/football-scrape-project',
        ctaLabel: 'GitHub',
      },
      {
        title: 'Netflix Catalog & Geospatial Insights',
        year: 'Δεκ 2024',
        domain: 'Exploratory Analytics',
        summary:
          'Ανάλυση καταλόγου και γεωγραφικής κατανομής κυκλοφοριών με API enrichment και διαδραστικούς χάρτες Folium.',
        stack: ['Python', 'Pandas', 'Folium', 'APIs'],
        href: 'https://github.com/vasilis6194/Netflix-project',
        ctaLabel: 'GitHub',
      },
      {
        title: 'US Traffic Accident Risk Analytics',
        year: 'Δεκ 2024',
        domain: 'Risk & EDA',
        summary:
          'Εξερευνητική ανάλυση τροχαίων ατυχημάτων στις ΗΠΑ για εντοπισμό εποχικών κορυφώσεων και ζωνών υψηλού ρίσκου.',
        stack: ['Python', 'Pandas', 'EDA'],
        href: 'https://github.com/vasilis6194/US-Accidents-Project',
        ctaLabel: 'GitHub',
      },
      {
        title: 'GymAI',
        year: 'Σε εξέλιξη',
        domain: 'Computer Vision',
        summary: 'Πρώιμο deep-learning prototype για αξιολόγηση στάσης ασκήσεων από βίντεο.',
        stack: ['Python', 'Deep Learning'],
        href: 'https://www.linkedin.com/posts/vasiliskatsikas_machinelearning-ai-deeplearning-activity-7303076906021666816-Z4Zk',
        ctaLabel: 'LinkedIn Teaser',
      },
    ],
  },
  demos: {
    heading: 'Βίντεο & demos',
    playBtn: 'Αναπαραγωγή demo',
    playAriaPrefix: 'Αναπαραγωγή βίντεο:',
    openYoutube: 'Άνοιγμα στο YouTube',
    sourceCode: 'Κώδικας',
    items: [
      {
        id: 'sSgoRS7HOwE',
        title: 'Social Agent: Live Booking.com Run',
        date: 'Νοε 2025',
        context: 'Google 5-Day AI Agents Intensive',
        description:
          'Παρουσίαση του multi-agent pipeline που μετατρέπει ένα Booking.com URL σε 23 captions και hashtags προσαρμοσμένα σε κάθε φωτογραφία με Google ADK, Gemini Vision, Cloud Run και React.',
        poster: '/images/demos/social-agent-frame.webp',
        posterAlt: 'Περιβάλλον React του Hospitality Social Agent με παραγόμενα posts',
        repoUrl: 'https://github.com/vasilis6194/social-media-agent-for-hospitality',
      },
      {
        id: 'N1QSKewtI2c',
        title: 'AI-Powered Competitor Insights Dashboard',
        date: 'Μάι 2025',
        context: 'rapidbounce × Big Blue Data Academy',
        description:
          'Ζωντανή παρουσίαση του Streamlit prototype που συνδυάζει ανάλυση ADR ανταγωνιστών με AI Q&A για αποφάσεις τιμολόγησης.',
        poster: '/images/demos/competitor-dashboard-frame.webp',
        posterAlt: 'Ο Βασίλης Κατσίκας παρουσιάζει live το Streamlit dashboard ανάλυσης ADR',
      },
    ],
  },
  about: {
    heading: 'Σχετικά με εμένα',
    portraitAlt: 'Πορτρέτο του Βασίλη Κατσίκα',
    p1Start: 'Τις περισσότερες εβδομάδες στην ',
    p1AfterCompany:
      ' συντηρώ αυτοματοποιημένα Google Cloud pipelines για GA4, Google Ads, Meta και TikTok, φτιάχνω forecasting μοντέλα και βοηθάω τις ομάδες των πελατών να βλέπουν τι πραγματικά αποδίδει το marketing spend τους.',
    p2Start: 'Πέρα από τη δουλειά με πελάτες, διδάσκω Python, SQL και Machine Learning σε τμήματα της ',
    p2AfterAcademy: ', ενώ ολοκληρώνω το ',
    p2Degree: 'M.Sc. in Data Science & Machine Learning',
    p2AfterDegree: ' στο Ελληνικό Ανοικτό Πανεπιστήμιο.',
    ledger: {
      industryLabel: 'Εργασία',
      industryTitle: 'Data Scientist, Amplifyd',
      industrySub: 'Marketing analytics & AI pipelines',
      teachingLabel: 'Διδασκαλία',
      teachingTitle: 'Data Science Instructor',
      teachingSub: 'Big Blue Data Academy',
      gradLabel: 'Μεταπτυχιακό',
      gradTitle: 'M.Sc. Data Science & ML',
      gradSub: 'Ελληνικό Ανοικτό Πανεπιστήμιο',
    },
    toolkitHeading: 'Καθημερινά εργαλεία',
    toolkitGroups: [
      {
        category: 'Data & Cloud',
        items: ['Python & SQL (BigQuery)', 'dbt & Prefect pipelines', 'Google Cloud (Cloud Run, Vertex AI)'],
      },
      {
        category: 'AI & Modeling',
        items: ['Pandas, Scikit-learn & XGBoost', 'LLMs, Gemini & AI Agents (ADK, MCP)', 'FastAPI & Docker'],
      },
      {
        category: 'Analytics & BI',
        items: ['GA4, Google Ads, Meta & TikTok Ads', 'Looker Studio & Power BI (DAX)', 'Git & GitHub Actions'],
      },
    ],
  },
  contact: {
    heading: 'Επικοινωνία',
    intro:
      'Ανοιχτός σε συζητήσεις για Machine Learning, marketing data pipelines, AI agents ή mentoring στο Data Science.',
    emailLabel: 'Email',
    localTimeLabel: 'Τοπική ώρα',
    nameLabel: 'Όνομα',
    namePlaceholder: 'Το όνομά σου',
    emailPlaceholder: 'you@company.com',
    messageLabel: 'Μήνυμα',
    messagePlaceholder: 'Πες μου λίγα λόγια για το dataset, το πρόβλημα ή το project που έχεις στο μυαλό σου.',
    submitBtn: 'Αποστολή μηνύματος',
    sectionsTitle: 'Ενότητες',
    elsewhereTitle: 'Σύνδεσμοι',
  },
};

export function getCopy(lang: Locale = 'en'): SiteCopy {
  return lang === 'el' ? EL_COPY : EN_COPY;
}
