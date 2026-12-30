export interface SocialLink {
  label: string;
  href: string;
  handle: string;
  id: "github" | "linkedin" | "leetcode" | "email";
}

export interface StatItem {
  value: string;
  label: string;
  detail: string;
}

export interface SkillCategory {
  id: string;
  title: string;
  subtitle: string;
  accent: string;
  skills: string[];
}

export interface ProjectImage {
  src: string;
  alt: string;
  caption: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  shortTitle: string;
  period: string;
  category: "AI & RAG" | "Deep Learning" | "Full-Stack MERN";
  summary: string;
  highlights: string[];
  tech: string[];
  metrics: string[];
  repoUrl: string;
  liveUrl?: string;
  extraLinks?: { label: string; url: string }[];
  images: ProjectImage[];
  customPreview?: "efarmer";
  previewNote?: string;
}

export interface BonusRepo {
  name: string;
  language: string;
  description: string;
  url: string;
}

export interface EducationItem {
  degree: string;
  institution: string;
  location: string;
  period: string;
  score: string;
  badge: string;
  details: string;
}

export interface CertificationItem {
  title: string;
  issuer: string;
  date: string;
  type: "AI & ML" | "Full-Stack" | "Java" | "Cloud" | "Leadership";
}

export const PROFILE = {
  name: "Awneesh Mishra",
  brand: "Awneesh",
  headline: "MERN Stack & Full-Stack Developer",
  roles: [
    "MERN Stack Developer",
    "Java & Microservices Developer",
    "AI & ML Enthusiast",
    "LLM Agents & RAG Builder",
  ],
  location: "Greater Noida, UP, India",
  email: "awneeshmishra433@gmail.com",
  phone: "+91-6394577225",
  resumePath: "/Awneesh_Mishra_Resume.pdf",
  avatar: "/images/profile.jpg",
  bio: "B.Tech CSE student at Galgotias College (8.35 CGPA) focused on full-stack MERN development, Java & Spring Boot microservices, and AI/ML systems (LLM agents, RAG, and PyTorch) — backed by 500+ LeetCode problems solved in Java and Python.",
  availability: "Open to SDE & AI/ML Internships · 2026",
} as const;

export const SOCIAL_LINKS: SocialLink[] = [
  {
    id: "github",
    label: "GitHub",
    handle: "@awneeshmishra433",
    href: "https://github.com/awneeshmishra433",
  },
  {
    id: "linkedin",
    label: "LinkedIn",
    handle: "awneesh-mishra",
    href: "https://www.linkedin.com/in/awneesh-mishra-530bab377",
  },
  {
    id: "leetcode",
    label: "LeetCode",
    handle: "AwneeshMishra",
    href: "https://leetcode.com/u/AwneeshMishra/",
  },
  {
    id: "email",
    label: "Email",
    handle: "awneeshmishra433@gmail.com",
    href: "mailto:awneeshmishra433@gmail.com",
  },
];

export const NAV_ITEMS = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Education", href: "#education" },
  { label: "Certs", href: "#certifications" },
  { label: "Contact", href: "#contact" },
] as const;

export const STATS: StatItem[] = [
  { value: "500+", label: "LeetCode Solved", detail: "Java & Python DSA" },
  { value: "70K+", label: "Images Trained", detail: "38 crop disease classes" },
  { value: "Rank 9", label: "UP Board State", detail: "95.8% of 2.5M+ students" },
  { value: "8.35", label: "B.Tech CGPA", detail: "CSE · Galgotias College" },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: "ai-ml",
    title: "AI, ML & RAG",
    subtitle: "LLM systems & deep learning",
    accent: "from-violet-500/20 to-fuchsia-500/10 border-violet-500/30",
    skills: [
      "PyTorch",
      "Deep Learning",
      "NLP",
      "LLM Agents",
      "Multi-Agent Systems",
      "Prompt Engineering",
      "Guardrails",
      "RAG Pipelines",
      "Structured Outputs (JSON)",
      "Embedding Pipelines",
      "Chroma",
      "Semantic Search",
      "Data Processing",
    ],
  },
  {
    id: "backend",
    title: "Backend & Databases",
    subtitle: "APIs, microservices & stores",
    accent: "from-cyan-500/20 to-blue-500/10 border-cyan-500/30",
    skills: [
      "FastAPI",
      "Uvicorn",
      "Spring Boot",
      "Node.js",
      "Express.js",
      "Microservices",
      "Event-Driven Architecture",
      "RESTful APIs",
      "SQL",
      "PostgreSQL",
      "pgvector",
      "MongoDB",
      "MySQL",
      "Redis",
      "Schema Design",
      "Query Optimization",
    ],
  },
  {
    id: "languages",
    title: "Languages & Core",
    subtitle: "Core programming & OOD",
    accent: "from-indigo-500/20 to-violet-500/10 border-indigo-500/30",
    skills: [
      "Python",
      "Java (Core & Advanced)",
      "JavaScript (ES6+)",
      "C",
      "Object-Oriented Design",
      "SDLC",
    ],
  },
  {
    id: "frontend",
    title: "Frontend",
    subtitle: "Responsive modern UIs",
    accent: "from-sky-500/20 to-cyan-500/10 border-sky-500/30",
    skills: ["React.js", "HTML5", "CSS3", "Tailwind CSS"],
  },
  {
    id: "cloud",
    title: "Cloud & DevOps",
    subtitle: "Deployment & workflows",
    accent: "from-emerald-500/20 to-teal-500/10 border-emerald-500/30",
    skills: [
      "Docker",
      "Kubernetes",
      "AWS Cloud",
      "AWS EC2",
      "AWS S3",
      "CI/CD Pipelines",
      "Linux",
      "Render",
      "Railway",
      "Git",
      "GitHub",
      "Agile / Scrum",
    ],
  },
  {
    id: "dsa",
    title: "DSA & Testing",
    subtitle: "500+ LeetCode & quality",
    accent: "from-amber-500/20 to-orange-500/10 border-amber-500/30",
    skills: [
      "500+ LeetCode",
      "Graphs",
      "Trees",
      "Dynamic Programming",
      "Backtracking",
      "Sliding Window",
      "Unit Testing",
      "Integration Testing",
    ],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: "finance-rag",
    title: "Finance RAG System & Document Summarizer",
    shortTitle: "FinanceRAG",
    period: "Aug 2026 – Present",
    category: "AI & RAG",
    summary:
      "End-to-end LLM agent and RAG research assistant indexing 10+ company financial filings with source-cited answers, risk evaluation, and hallucination guardrails.",
    highlights: [
      "Engineered an end-to-end LLM Agent & Retrieval-Augmented Generation (RAG) pipeline using FastAPI, pdfplumber, PostgreSQL (pgvector), and MongoDB featuring semantic search, embedding pipelines, conversational memory, and context management across 10+ financial filings.",
      "Integrated Google Gemini with multi-agent tool use / function calling, prompt engineering, and structured JSON outputs for automated retrieval, financial risk evaluation (revenue, EPS, debt ratios), and hallucination mitigation.",
      "Containerized asynchronous FastAPI microservices with Docker for real-time ingestion, cutting query response latency by 35% with strict schema validation and automated unit testing.",
    ],
    tech: [
      "Python 3.10",
      "FastAPI",
      "Uvicorn",
      "pdfplumber",
      "PostgreSQL (pgvector)",
      "MongoDB",
      "Google Gemini",
      "RAG",
      "Docker",
      "React.js",
    ],
    metrics: ["10+ filings indexed", "Cited retrieval", "Hallucination guard"],
    repoUrl: "https://github.com/awneeshmishra433/FinanceRagAi",
    images: [
      {
        src: "/images/projects/finance-rag-1.png",
        alt: "FinanceRAG Filings and Findings dark interface showing company library and hallucination guard",
        caption: "Company Library & Hallucination-Guarded Analyst Workspace",
      },
      {
        src: "/images/projects/finance-rag-2.png",
        alt: "FinanceRAG indexed Apple SEC filings table and query input bar",
        caption: "Indexed SEC Filings (10-Q / 10-K) & Natural-Language Query Bar",
      },
    ],
  },
  {
    id: "harisathi",
    title: "Harisathi — AI-Powered Agricultural Prediction System",
    shortTitle: "Harisathi",
    period: "Oct 2025 – Jun 2026",
    category: "Deep Learning",
    summary:
      "Smart farming AI platform combining a custom PyTorch ResNet-9 leaf disease classifier across 38 categories with soil-based crop recommendation and fertilizer guidance.",
    highlights: [
      "Developed a custom ResNet-9 CNN trained on 70K+ images from the augmented PlantVillage dataset for multi-class crop disease classification across 38 categories.",
      "Engineered a Flask-based REST API integrating PyTorch disease detection with a scikit-learn crop recommendation model predicting suitable crops from soil nutrient attributes (N, P, K, pH, rainfall, humidity) and live weather data.",
      "Containerized scalable Flask microservices with Docker on Linux environments, incorporating unit testing and Agile/Scrum delivery workflows for real-time inference.",
    ],
    tech: [
      "Python",
      "PyTorch",
      "ResNet-9 CNN",
      "scikit-learn",
      "Flask",
      "Docker",
      "Linux",
      "REST APIs",
      "OpenWeatherMap",
    ],
    metrics: ["ResNet-9 PyTorch", "70K+ training imgs", "38 disease classes"],
    repoUrl:
      "https://github.com/awneeshmishra433/Harisathi-Disease_and_Crop_prediction",
    liveUrl:
      "https://harisathi-diseaseandcropprediction-production.up.railway.app/",
    images: [
      {
        src: "/images/projects/harisathi-home.jpg",
        alt: "Harisathi Smart Farming AI landing page",
        caption: "Harisathi Smart Farming AI — Home Page",
      },
      {
        src: "/images/projects/harisathi-disease-result.jpg",
        alt: "Harisathi disease detection result showing Strawberry Leaf Scorch diagnosis and cure",
        caption: "AI Disease Diagnosis & Treatment Guidance (Strawberry Leaf Scorch)",
      },
      {
        src: "/images/projects/harisathi-disease-upload.jpg",
        alt: "Harisathi plant disease image upload form",
        caption: "Plant Disease Detection — Upload & Live Leaf Preview",
      },
      {
        src: "/images/projects/harisathi-crop.jpg",
        alt: "Harisathi soil nutrient crop recommendation form",
        caption: "Crop Recommendation Form (N, P, K, pH & Weather)",
      },
      {
        src: "/images/projects/harisathi-fertilizer.jpg",
        alt: "Harisathi smart fertilizer advisor form",
        caption: "Smart Fertilizer Advisor",
      },
    ],
  },
  {
    id: "efarmer",
    title: "Efarmer — Agricultural E-Commerce Web Platform",
    shortTitle: "e-farmers",
    period: "Aug 2025 – Dec 2025",
    category: "Full-Stack MERN",
    summary:
      "Full-stack MERN farmer-to-buyer marketplace with role-based JWT auth, admin dashboard, government schemes portal, and Stripe/Razorpay/COD checkout workflows.",
    highlights: [
      "Developed a full-stack MERN marketplace featuring product listings, end-to-end order management, and JWT-based user authentication enabling farmers to connect directly with buyers.",
      "Built scalable Express.js REST APIs backed by MongoDB with JWT role-based access control, integrating secure Stripe, Razorpay, and Cash on Delivery (COD) payment workflows with asynchronous retry and validation mechanisms.",
    ],
    tech: [
      "React.js",
      "Node.js",
      "Express.js",
      "MongoDB",
      "JWT Auth",
      "Tailwind CSS",
      "Stripe",
      "Razorpay",
    ],
    metrics: ["3-app MERN arch", "Stripe + Razorpay", "Govt Schemes hub"],
    repoUrl: "https://github.com/awneeshmishra433/efarmers",
    liveUrl: "https://efarmers.vercel.app/",
    extraLinks: [
      { label: "Admin Dashboard", url: "https://efarmers-admin.vercel.app/" },
    ],
    images: [
      {
        src: "/images/projects/efarmer-home.jpg",
        alt: "e-farmers home page showcasing Harvesting Nature's Best For Your Table",
        caption: "e-farmers Storefront — Home Page",
      },
      {
        src: "/images/projects/efarmer-collection.jpg",
        alt: "e-farmers product catalog with category filters, ratings, prices in INR, and Add to Cart",
        caption: "All Collections — Filters, Ratings & Product Catalog",
      },
      {
        src: "/images/projects/efarmer-schemes.png",
        alt: "e-farmers government schemes portal showing PM-KISAN and PMFBY schemes",
        caption: "Government Schemes Portal (PM-KISAN & PMFBY)",
      },
      {
        src: "/images/projects/efarmer-subsidies.png",
        alt: "e-farmers subsidy details for wheat, rice, and vegetables",
        caption: "Agricultural Subsidy Details",
      },
      {
        src: "/images/projects/efarmer-cart.png",
        alt: "e-farmers shopping cart with WELCOME10 promo code discount and checkout",
        caption: "Shopping Cart, Promo Codes & Checkout Totals",
      },
    ],
  },
];

export const BONUS_REPOS: BonusRepo[] = [
  {
    name: "AwneeshDsaByjava",
    language: "Java",
    description: "Data structures, algorithms, and structured problem solutions in Java.",
    url: "https://github.com/awneeshmishra433/AwneeshDsaByjava",
  },
  {
    name: "SDE_DSA_IMP",
    language: "Java",
    description: "Curated high-frequency DSA problems for Software Engineering interviews.",
    url: "https://github.com/awneeshmishra433/SDE_DSA_IMP",
  },
  {
    name: "jpMorganInternImpQues",
    language: "Java",
    description: "Focused coding interview preparation repository for SWE internships.",
    url: "https://github.com/awneeshmishra433/jpMorganInternImpQues",
  },
];

export const EDUCATION: EducationItem[] = [
  {
    degree: "B.Tech — Computer Science & Engineering",
    institution: "Galgotias College of Engineering and Technology",
    location: "Greater Noida, UP",
    period: "Aug 2024 – Jun 2028",
    score: "CGPA: 8.35 / 10.0",
    badge: "Undergraduate",
    details:
      "Focused on Data Structures & Algorithms, Machine Learning, Database Systems, Operating Systems, and Full-Stack Web Engineering.",
  },
  {
    degree: "Class XII — UP Board",
    institution: "Gramodaya I.C. Rampur Sardha",
    location: "Ayodhya, UP",
    period: "Apr 2023",
    score: "95.8% · Statewide Rank 9",
    badge: "Top 0.0004%",
    details:
      "Secured Statewide Rank 9 out of 2.5+ million candidates across Uttar Pradesh in the Senior Secondary Board Examination.",
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    title: "Artificial Intelligence – NxtWave | IBM SkillsBuild",
    issuer: "NxtWave University Engagement – GLE 2026–27",
    date: "Nov 2026",
    type: "AI & ML",
  },
  {
    title: "Lenovo Leap Full Stack Web Development Training",
    issuer: "Lenovo",
    date: "2026",
    type: "Full-Stack",
  },
  {
    title: "Java Fundamentals | Spring Framework",
    issuer: "Infosys Springboard",
    date: "2026",
    type: "Java",
  },
  {
    title: "AWS Cloud: Operations | Solutions Architect | CI/CD Pipeline",
    issuer: "AWS College Summer Internship",
    date: "2026",
    type: "Cloud",
  },
  {
    title: "Be10X AI Prompt Engineer",
    issuer: "Be10X",
    date: "2025",
    type: "AI & ML",
  },
  {
    title: "PW Campus Ambassador & Channel Partner (Galgotias College & University)",
    issuer: "Physics Wallah",
    date: "2025 – 2026",
    type: "Leadership",
  },
];
