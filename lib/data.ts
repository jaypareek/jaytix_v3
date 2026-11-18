export const SITE = {
  name: "JaytiX",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://jaytix.com",
  email: "Operation@JaytiX.com",
  logo: "https://jaytix.com/wp-content/uploads/2025/02/cropped-cropped-jaytix_logo_1_cropped.png",
  favicon: "https://jaytix.com/wp-content/uploads/2025/02/cropped_image.png",
  description:
    "One partner for company structuring, marketing, financial consultancy and technology & blockchain services. Branches in Dubai and India.",
};

export type Service = {
  slug: string;
  title: string;
  tag: string;
  image: string;
  short: string;
  long: string;
  covers: [string, string][];
  extras: [string, string[]][];
  steps: string[];
};

export type Office = {
  city: string;
  country: string;
  role: string;
  image: string;
  details: string;
};

export type Review = {
  stars: number;
  quote: string;
  author: string;
  role: string;
};

export const SERVICES: Service[] = [
  {
    slug: "structuring",
    title: "Company Structuring",
    tag: "Entity, Fund & Governance",
    image: "/images/structuring-dubai.jpg",
    short: "The right structure protects what you build, from a first company to a multi-entity group or investment fund.",
    long: "With specialist teams in Dubai and India, we design, set up and look after your structure so it is compliant, tax-efficient and ready to scale. We handle formation, documentation, registration and the ongoing governance that keeps you on the right side of regulators.",
    covers: [
      ["Company incorporation", "Mainland, free zone and offshore company formation across premier jurisdictions."],
      ["Jurisdiction advisory", "Choosing the right base for tax efficiency, banking access, licensing and operations."],
      ["Holding & group structures", "Multi-entity set-ups engineered for asset protection, international expansion and exits."],
      ["Fund structuring", "Fund vehicle design, formation, offering documentation and regulatory registration."],
      ["Fund administration", "Day-to-day fund operations, NAV record-keeping and institutional investor reporting."],
      ["Governance & oversight", "Independent board supervision, internal risk controls and governance frameworks."],
      ["KYC & AML compliance", "Investor and shareholder verification and ongoing transaction monitoring."],
      ["Compliance & regulatory support", "Tracking regulatory rule changes and keeping all statutory filings current."],
      ["Fiduciary & legacy planning", "Trust and foundation structures that protect wealth for families and corporates."],
      ["Licensing & renewals", "Commercial trade licences, activity additions, renewals and corporate amendments."],
      ["Bank account & treasury set-up", "End-to-end documentation and institutional introductions for corporate banking."],
      ["Corporate documentation", "Bespoke shareholder agreements, board resolutions, statutory registers and policies."],
    ],
    extras: [
      ["Who we work with", ["Start-ups & SMEs", "Growing corporate groups", "Family businesses", "Fund managers", "Institutional investors", "High-net-worth families", "Web3 & tech ventures"]],
      ["Why it works", ["Investor-ready from day one", "Tax-efficient structures", "Strong compliance & risk control", "Clear, transparent reporting", "Scales as you grow", "Teams in Dubai & India"]],
    ],
    steps: [
      "Consultation to understand your goals, assets and target markets",
      "Structure: we design and set up the right entity or fund in line with regulations",
      "Administer: we take over routine filings, corporate records and reporting",
      "Govern: independent oversight, KYC/AML and compliance protect you and your investors",
      "Review and adapt the structure as your business expands across borders",
    ],
  },
  {
    slug: "marketing",
    title: "Marketing Services",
    tag: "SEO, AI GEO & Performance Growth",
    image: "/images/marketing-analytics.jpg",
    short: "Full-service, data-driven marketing that grows your business without guesswork.",
    long: "We start by looking at your whole marketing picture—ads, search visibility, customer retention and analytics—to find what is really holding growth back. Then we fix the most costly gaps first with campaigns built around measurable ROI.",
    covers: [
      ["Search engine optimisation (SEO)", "Technical SEO, authority content and link building in both English and Arabic."],
      ["AI search visibility (GEO)", "Get your brand cited, found and recommended across AI search engines and assistants."],
      ["PPC & search ads", "High-intent Google Ads and paid search campaigns engineered for qualified lead capture."],
      ["Display & native advertising", "Programmatic visual and in-feed ads that build brand authority across tier-1 publishers."],
      ["Social media advertising", "Targeted paid acquisition on LinkedIn, Meta, TikTok, X, YouTube and Pinterest."],
      ["Social media management", "Editorial calendars, studio creatives, daily publishing and community engagement."],
      ["Branding & positioning", "Brand architecture, executive messaging, tone of voice and visual identity systems."],
      ["Content marketing", "Long-form thought leadership, video production and conversion-focused landing pages."],
      ["Email & lifecycle marketing", "Automated CRM journeys and retention newsletters that nurture leads into clients."],
      ["Conversion rate optimisation (CRO)", "A/B and multivariate funnel testing to turn more existing traffic into revenue."],
      ["Analytics & attribution tracking", "GA4, server-side tracking, customer data platforms and live ROI dashboards."],
      ["Events & exhibitions", "End-to-end regional marketing support for trade shows, summits and product launches."],
    ],
    extras: [
      ["Channels we manage", ["Google Search", "AI Answer Engines (GEO)", "Google Ads", "LinkedIn", "Instagram & Facebook", "TikTok", "X", "YouTube", "Display & Native Networks", "Email & CRM"]],
      ["Industries we serve", ["Real estate", "Finance & FinTech", "Retail & eCommerce", "Healthcare", "Education", "Travel & hospitality", "Automotive", "Events", "Logistics", "Enterprise B2B"]],
    ],
    steps: [
      "Comprehensive marketing audit of your ads, search visibility, retention and tracking data",
      "Channel and messaging strategy built on buyer research and market benchmarks",
      "Fix the highest-impact conversion and tracking gaps first, then launch campaigns",
      "Transparent monthly dashboards showing spend, cost-per-lead and pipeline ROI",
      "Continuous creative testing and bid optimisation to scale what works",
    ],
  },
  {
    slug: "finance",
    title: "Financial Consultancy",
    tag: "M&A, Advisory, Tax & Capital",
    image: "/images/hero-finance.jpg",
    short: "Clear numbers and smart capital decisions, from accurate books and tax filings to raising funds and closing deals.",
    long: "Our finance team gives you objective analysis, tailored capital strategy and hands-on execution across Dubai, India and international markets.",
    covers: [
      ["Accounting & bookkeeping", "Accurate, audit-ready monthly books, ledger management and bank reconciliations."],
      ["Corporate Tax & VAT advisory", "UAE & India tax registration, timely statutory filings and tax-efficient structuring."],
      ["Corporate transaction advisory", "Strategic board guidance on mergers, acquisitions, joint ventures and restructurings."],
      ["M&A execution support", "End-to-end deal management from target screening and term sheets through to closing."],
      ["Equity & debt financing", "Structuring capital raises, identifying institutional investors and preparing pitch materials."],
      ["Due diligence & business valuation", "Rigorous financial, commercial and red-flag analysis to validate transaction value."],
      ["Treasury & liquidity services", "Working capital management, multi-currency FX strategy and cash-flow forecasting."],
      ["Financial planning & 3-statement modelling", "Dynamic budgets, scenario models and unit-economics forecasts that guide decisions."],
      ["Institutional investor reporting", "Board packs, quarterly LP updates and KPI scorecards for stakeholders."],
      ["Fund accounting", "Specialised portfolio accounting and capital-call tracking for investment vehicles."],
      ["Enterprise risk management", "Identifying financial, regulatory and operational exposures early and implementing controls."],
      ["Administrative & payroll services", "Multi-jurisdiction payroll, invoicing, audit preparation and back-office operations."],
    ],
    extras: [
      ["Who we work with", ["Start-ups raising seed to Series B", "Operating SMEs", "Multi-entity corporate groups", "Venture & private equity funds", "Family offices", "Acquirers & exit-ready founders"]],
      ["Why it works", ["Strategy tailored to your capital goals", "Objective, institutional-grade analysis", "Smooth cross-border deal execution", "Timely reporting & tax compliance", "Teams in Dubai & India"]],
    ],
    steps: [
      "Strategise: review your financial position and build a tailored capital and compliance plan",
      "Analyse: conduct valuation, scenario modelling and due diligence to quantify opportunities",
      "Execute: manage monthly books, tax filings, fundraising data rooms or M&A negotiations",
      "Report: deliver clear, decision-ready financial reporting every month and quarter",
    ],
  },
  {
    slug: "blockchain",
    title: "Tech & Blockchain",
    tag: "Web3, Smart Contracts, AI & Cloud",
    image: "/images/blockchain-india.jpg",
    short: "From first idea to a live, secure product: strategy, architecture, development, launch and long-term support.",
    long: "Whether you need a regulated Web3 tokenisation platform, an enterprise AI workflow, a mobile application or a full cloud modernisation, our engineering team builds it with clear milestones.",
    covers: [
      ["Blockchain & Web3 platforms", "Decentralised applications (dApps), institutional custody workflows, DeFi and Web3 portals."],
      ["Smart contracts & tokenisation", "RWA tokenisation architecture, tokenomics design, Solidity/Rust contracts and security audits."],
      ["AI & data engineering solutions", "Enterprise LLM integrations, autonomous AI agents, predictive analytics and data governance."],
      ["Custom software engineering", "High-throughput backend platforms, microservices, APIs and legacy system modernisation."],
      ["Modern web applications", "Next.js, React and high-performance corporate portals engineered for speed and conversion."],
      ["Native & cross-platform mobile apps", "iOS, Android, Flutter and React Native applications with biometric and wallet support."],
      ["Cloud architecture & DevOps", "AWS, GCP and Azure cloud migration, Kubernetes orchestration and CI/CD automation."],
      ["Cybersecurity & penetration testing", "Application security audits, vulnerability monitoring and compliance hardening."],
      ["Digital transformation consulting", "CTO-level technical roadmaps, vendor evaluation and enterprise architecture."],
      ["CRM & ERP integration", "Custom implementation and API synchronisation across enterprise CRM and ERP suites."],
      ["Managed IT & SLA support", "24/7 production monitoring, preventative maintenance and dedicated L2/L3 engineering."],
      ["Dedicated agile teams & MVPs", "Rapid start-up MVP delivery, UI/UX product design and dedicated engineering squads."],
    ],
    extras: [
      ["Technologies we deploy", ["Next.js", "React", "TypeScript", "Node.js", "Python", "Go", "Rust", "Solidity", "Ethereum & L2s", "Flutter", "React Native", "iOS & Android", "AWS", "Azure", "Docker & Kubernetes"]],
      ["Engagement models", ["Dedicated engineering squad", "Specialist staff augmentation", "Fixed-scope turnkey project", "Technical discovery & architecture", "Rapid Start-up MVP", "Ongoing SLA maintenance"]],
    ],
    steps: [
      "Book a technical discovery session to align on product scope and architecture",
      "NDA protection and deep-dive engineering review by our leads in Dubai and India",
      "Detailed technical proposal with system blueprint, sprint milestones and fixed budget",
      "Agile development, automated QA testing, security review and production deployment",
      "Continuous post-launch monitoring, feature iteration and scaling support",
    ],
  },
];

export const STEPS = [
  { t: "Understand", d: "We map your business goals, target markets and current entity or technical setup before recommending a roadmap." },
  { t: "Structure", d: "We design the legal entities, financial controls, brand positioning and technology systems that fit those goals." },
  { t: "Launch", d: "Our teams in Dubai and India handle registrations, filings, software builds and growth campaigns through to go-live." },
  { t: "Support", d: "We stay alongside you for ongoing compliance, accounting, reporting and the next stage of international growth." },
];

export const OFFICES: Office[] = [
  {
    city: "Dubai",
    country: "United Arab Emirates",
    role: "MENA Regional Headquarters & Corporate Structuring Hub",
    image: "/images/structuring-dubai.jpg",
    details: "Supporting mainland, free zone (DIFC, ADGM, DMCC, IFZA), offshore formations, fund structuring, corporate banking and Web3 licensing across the UAE and GCC.",
  },
  {
    city: "India",
    country: "Operations, Finance & Technology Delivery Hub",
    role: "Engineering, Financial Advisory & Global Growth Center",
    image: "/images/blockchain-india.jpg",
    details: "Full-stack software & blockchain engineering, financial modelling, accounting, tax compliance and performance marketing delivery supporting global enterprises.",
  },
];

export const REVIEWS: Review[] = [
  {
    stars: 5,
    quote: "JaytiX handled our Dubai holding structure, operational licensing and corporate bank account opening from start to finish. Clear regulatory advice, fast turnaround and a team that is always reachable.",
    author: "Managing Partner",
    role: "Cross-Border Investment & Trading Group · Dubai, UAE",
  },
  {
    stars: 5,
    quote: "Their finance and advisory team cleaned up our multi-entity books, managed our VAT compliance and built a 3-statement financial model we took directly to institutional investors.",
    author: "Chief Executive Officer",
    role: "B2B SaaS & Enterprise Technology Platform · India & UAE",
  },
  {
    stars: 5,
    quote: "From Web3 entity structuring to smart contract architecture and go-to-market SEO, JaytiX guided our platform launch with genuine depth on both technology and regulation.",
    author: "Co-Founder & CTO",
    role: "Digital Asset & Web3 Infrastructure Venture",
  },
];
