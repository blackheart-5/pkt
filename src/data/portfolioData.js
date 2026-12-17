// ============================================================
// PORTFOLIO DATA
// ============================================================

export const personalInfo = {
  name: "Paul Kwame Tsekpo",
  title: "Software Engineer",
  // Roles cycle in the Hero typing animation — keep at least one
  roles: [
    "Backend Engineer",
    "Distributed Systems Builder",
    "Cloud Engineer on AWS",
    "Founder of LiveLyn",
  ],
  tagline: "I build backend systems that stay fast and correct under load.",
  subtitle: "CS @ Michigan State, graduating May 2027 · Backend · Distributed Systems · AWS",
  bio: "I build backend systems that stay fast and correct under load. I'm a Computer Science student in Michigan State University's Honors College, pursuing a B.S. in Computer Science with a Minor in Business and graduating in May 2027. My work spans backend engineering, distributed systems, systems programming, and cloud infrastructure on AWS.",
  email: "nanakwame200217@outlook.com",
  github: "https://github.com/blackheart-5",
  linkedin: "https://www.linkedin.com/in/paul-k-tsekpo",
  location: "East Lansing, MI",
  availableForWork: true,
};

// Skills are grouped by category
export const skills = {
  "Languages": ["Go", "Python", "C", "C++", "JavaScript", "TypeScript", "SQL", "WebAssembly"],
  "Cloud (AWS)": [
    "S3", "IAM", "EC2", "Lambda", "SQS", "SNS", "EventBridge",
    "CloudWatch", "DynamoDB", "SAM", "CloudFormation",
  ],
  "Backend": [
    "Node.js", "Express", "Prisma", "FastAPI", "REST APIs",
    "PostgreSQL", "Supabase", "Stripe", "Redis", "Celery",
  ],
  "Distributed Systems": [
    "Kafka", "Event-Driven Architecture", "Consistent Hashing",
    "Concurrency", "Optimistic Concurrency Control", "Idempotency", "Redpanda",
  ],
  "DevOps & Testing": [
    "Linux", "Git", "GitHub Actions", "CI/CD", "Pytest", "GoogleTest",
    "Docker", "Terraform", "OpenTelemetry", "Wireshark", "Zeek",
  ],
};

export const coursework = [
  "Algorithms & Data Structures", "Algorithm Engineering",
  "Operating Systems", "Computer Networks", "Computer Organization",
  "Computer Systems", "Software Design", "Discrete Structures",
  "Information Management & the Cloud", "Probability & Statistics",
];

export const experiences = [
  {
    id: 6,
    role: "Founder & Developer",
    company: "LiveLyn",
    companyUrl: "https://github.com/blackheart-5/DJ-platform",
    period: "August 2026 – Present",
    location: "East Lansing, MI",
    description: [
      "Built an event-driven DJ booking marketplace, moving email and payment work off the request path into EventBridge and SQS queues consumed by Lambda workers",
      "Ensured zero double bookings with transactional overlap checks and a guarded booking state machine in PostgreSQL",
      "Secured client, artist and admin routes with JWT role guards, hiding others' bookings behind 404 responses",
      "Resolved 10+ security, payment and database flaws before launch with 9 purpose-built Claude Code subagent configurations",
    ],
    technologies: ["TypeScript", "Express", "Prisma", "PostgreSQL", "Next.js", "Stripe", "AWS SAM", "EventBridge", "SQS", "Lambda"],
  },
  {
    id: 5,
    role: "Software Security & Assurance Manager | Active Park Assist",
    company: "Ford Motor Company x Michigan State University | Industry-Sponsored Project",
    companyUrl: "https://www.egr.msu.edu/cse435/2026/apa2/",
    period: "August 2026 – Present",
    location: "East Lansing, MI",
    description: [
      "Identified 5 vulnerabilities by analyzing CAN bus spoofing, replay and DoS threats and specifying message authentication and intrusion detection countermeasures",
      "Achieved 100% threat-to-requirement traceability across 3 attack scenarios by leading UML misuse-case threat modeling",
      "Safeguarded confidential sponsor IP with role-based access controls, limiting sensitive deliverables to authorized stakeholders",
      "Designed a star-architecture system model in UML domain, use-case and class diagrams, applying object-oriented design principles",
    ],
    technologies: ["CAN Bus", "Threat Modeling", "TARA", "UML", "Cryptography", "MAC", "RBAC", "Agile"],
  },
  {
    id: 1,
    role: "Software Engineer Intern",
    company: "Michigan State University, College of Engineering",
    companyUrl: "https://engineering.msu.edu",
    period: "September 2025 – Present",
    location: "East Lansing, MI",
    description: [
      "Built a FastAPI service that queues ATA/NVMe secure-erase jobs with a polling status endpoint, processing 100+ wipes",
      "Replaced manual log searches by ingesting system logs and CI results through GitHub webhooks into queryable tables on a relational schema I designed",
      "Automated Docker builds in PowerShell across 3 environments, cutting setup time 40%",
      "Restored service for 1,000+ users by diagnosing a production fault with Wireshark packet-level protocol analysis and system logs, cutting resolution time 30%",
    ],
    technologies: ["FastAPI", "Python", "Docker", "PowerShell", "Terraform", "AWS S3", "IAM", "GitHub Actions", "Wireshark"],
  },
  {
    id: 2,
    role: "Software Research Engineer Intern",
    company: "Michigan State University, Honors College",
    companyUrl: "https://honorscollege.msu.edu",
    period: "August 2023 – May 2025",
    location: "East Lansing, MI",
    description: [
      "Built an LLM-powered clinical assessment tool in Python, turning patient speech into structured Alzheimer's cognitive-assessment outputs and increasing session throughput 35%",
      "Deployed a TensorFlow model behind a Flask REST API with strict patient-data validation for reliable inference",
      "Normalized 10,000+ patient records into a queryable SQLite pipeline, reducing researcher data-preparation time 75%",
    ],
    technologies: ["Python", "Google Cloud APIs", "Flask", "TensorFlow", "SQLite", "SQLAlchemy"],
  },
  {
    id: 3,
    role: "Software Engineer Fellow",
    company: "Uber Career Prep",
    companyUrl: "https://www.uber.com",
    period: "January 2025 – December 2025",
    location: "Remote",
    description: [
      "Built a distributed load balancer with consistent hashing and health-check failover, benchmarking 5,000+ req/sec locally across simulated backend node failures",
      "Completed a 6-month technical fellowship focused on data structures, graph algorithms and dynamic programming",
      "Practiced system design through real-world case studies emphasizing scalability, reliability and operational efficiency",
    ],
    technologies: ["C++", "Consistent Hashing", "Distributed Systems"],
  },
  {
    id: 4,
    role: "Undergraduate Teaching Assistant",
    company: "Michigan State University Computer Science Department",
    companyUrl: "https://www.cse.msu.edu",
    period: "March 2024 – Present",
    location: "East Lansing, MI",
    description: [
      "Built a submission server with a CI pipeline that tests student code against expected outputs, used by 400+ students",
      "Detected hardcoded solutions with randomized inputs, flagging submissions passing fixed cases but failing varied ones",
    ],
    technologies: ["CI/CD", "Python", "Testing", "Linux"],
  },
];

export const projects = [
  {
    id: 8,
    title: "LiveLyn",
    description:
      "An event-driven DJ booking marketplace built with Express, Prisma and PostgreSQL, with JWT role guards and transactional overlap checks. AWS infrastructure in a SAM template moves feed, payment and email work into EventBridge, SQS and Lambda.",
    technologies: ["TypeScript", "Express", "Prisma", "PostgreSQL", "Next.js", "Stripe", "AWS SAM"],
    github: "https://github.com/blackheart-5/DJ-platform",
    liveDemo: "",
    image: null,
    video: null,
    featured: true,
  },
  {
    id: 7,
    title: "Market-Data Engine",
    description:
      "A Go streaming engine that detects real-time price anomalies under heavy tick load, replaying 643,395 trades across 14 symbols and raising 1,062 anomaly alerts. The replay path improves throughput from 1.4k to 13.6k trades/sec using background offset commits.",
    technologies: ["Go", "Redpanda", "Kafka", "WebSocket", "Docker"],
    github: "https://github.com/blackheart-5/market-engine",
    liveDemo: "",
    image: null,
    video: null,
    featured: true,
  },
  {
    id: 9,
    title: "Institutional Portfolio Engine",
    description:
      "A FastAPI and PostgreSQL system that ingests SEC 13F filings, reconstructs institutional portfolios and backtests portfolio holdings against benchmarks without look-ahead bias. NumPy and pandas power Sharpe ratio, drawdown and Fama-French 3-factor analysis.",
    technologies: ["Python", "FastAPI", "PostgreSQL", "NumPy", "pandas", "Docker"],
    github: "https://github.com/blackheart-5/fintech",
    liveDemo: "",
    image: null,
    video: null,
    featured: true,
  },
  {
    id: 10,
    title: "triage-agent",
    description:
      "An Anthropic tool-use agent that investigates Zeek alerts and post-quantum cryptography findings through read-only tools and MITRE ATT&CK. A deterministic verifier rejects unknown evidence IDs and ATT&CK technique IDs before a report is produced.",
    technologies: ["Python", "Anthropic API", "Zeek", "SQLite", "MITRE ATT&CK"],
    github: "https://github.com/blackheart-5/triage-agent",
    liveDemo: "",
    image: null,
    video: null,
    featured: true,
  },
  {
    id: 11,
    title: "PQCScan",
    description:
      "A Python cryptography discovery tool that inventories RSA and ECC keys in TLS certificates and source code, then generates a CycloneDX CBOM with NIST migration mappings for FIPS 203, 204 and 205.",
    technologies: ["Python", "TLS", "X.509", "Cryptography", "CycloneDX"],
    github: "https://github.com/blackheart-5/pqcscan",
    liveDemo: "",
    image: null,
    video: null,
    featured: false,
  },
  {
    id: 1,
    title: "Network-Trace",
    description:
      "A low-latency network monitoring system built in C using raw ICMP sockets. Tracks per-hop RTT, jitter and packet loss, then visualizes routes and enriches hops with ASN, geographic and threat-intelligence data.",
    technologies: ["C", "ICMP", "Raw Sockets", "D3.js", "FastAPI", "Threat Intelligence"],
    github: "https://github.com/blackheart-5/network_mapping-simulator",
    liveDemo: "https://network-mapping-simulator-frontend.onrender.com/",
    image: null,
    video: null,
    featured: true,
  },
  {
    id: 2,
    title: "OS-Simulator",
    description:
      "A C11 operating-system simulator with virtual memory on a 3-level RISC-V page table that enforces R/W/X permissions during translation and faults on unmapped pages. Coordinates processes with circular-buffer pipe IPC (monotonic counters track unread bytes), Stride CPU scheduling, and Banker's deadlock detection.",
    technologies: ["C11", "Linux", "RISC-V", "Virtual Memory", "Concurrency"],
    github: "https://github.com/blackheart-5/os-simulator",
    liveDemo: "",
    image: null,
    video: null,
    featured: true,
  },
  {
    id: 3,
    title: "Image Storage & Retrieval REST API",
    description:
      "A production-grade REST API built in Python using Flask and boto3, managing cloud infrastructure for concurrent file retrieval and uploads via AWS S3. (~60 hours)",
    technologies: ["Python", "Flask", "boto3", "AWS S3"],
    github: "https://github.com/blackheart-5/Image-Storage-API-with-AWS-S3",
    liveDemo: "",
    image: null,
    video: null,
    featured: false,
  },
  {
    id: 4,
    title: "Literacy-App",
    description:
      "A full-stack learning platform built with Next.js and MongoDB. Increased active users by 60% in 3 months. Features a spaced repetition algorithm in JavaScript that improved long-term vocabulary retention by 35%. (~100 hours)",
    technologies: ["Next.js", "MongoDB", "JavaScript", "React"],
    github: "https://github.com/blackheart-5/Literacy-App",
    liveDemo: "https://literacy-app-ten.vercel.app",
    image: null,
    video: null,
    featured: false,
  },
  {
    id: 5,
    title: "CryptoTracker",
    description:
      "A real-time cryptocurrency dashboard built with React 18, tracking the top 100 coins by market cap with live prices and 24h changes auto-refreshing every 60s via the CoinGecko API. Features interactive Chart.js price-history charts (7/30/90-day), searchable coins, and a full portfolio module with holdings, weighted-average cost basis, profit/loss, and a doughnut allocation chart — all persisted per user in localStorage.",
    technologies: ["React", "JavaScript", "Chart.js", "CoinGecko API", "localStorage"],
    github: "https://github.com/blackheart-5/crpyto-tracker",
    liveDemo: "https://crpyto-tracker-blackheart-5.vercel.app",
    image: null,
    video: null,
    featured: false,
  },
  {
    id: 6,
    title: "Limit Order Book Simulator",
    description:
      "A C++ matching engine with roughly 30 ns median order-insert latency and pybind11 bindings for order-flow simulation and market-impact measurement. Slot-encoded order IDs accelerate order cancellation 3.3x, from 66.6 ns to 20.1 ns per operation.",
    technologies: ["C++", "Python", "pybind11"],
    github: "https://github.com/blackheart-5/order_sim",
    liveDemo: "https://order-sim.onrender.com/",
    image: null,
    video: null,
    featured: false,
  },
  {
    id: 12,
    title: "pyproxy",
    description:
      "A Python HTTP server and forwarding proxy built on TCP sockets with disk caching and multithreading. Warm-cache requests lower latency, while strict header checks and path resolution block request smuggling and path traversal.",
    technologies: ["Python", "TCP Sockets", "HTTP/1.1", "Caching", "Concurrency"],
    github: "https://github.com/blackheart-5/pyproxy",
    liveDemo: "",
    image: null,
    video: null,
    featured: false,
  },
];

export const openSourceContributions = [
  {
    id: 2,
    project: "dosbox-staging",
    repo: "https://github.com/dosbox-staging/dosbox-staging/pull/4930",
    period: "June 2026 – Present",
    type: "Open-Source Contribution",
    description: [
      "Added log_type and log_path config options to the [dosbox] section, enabling users to route logs to console, file, or both.",
      "Implemented file logging via Loguru's add_file API with Append mode, storing logs in a logs/ subfolder of the platform config directory.",
      "Resolved reviewer feedback on cross-platform path handling by using get_config_dir() for correct file placement on Windows, macOS, and Linux.",
    ],
    technologies: ["C++", "Loguru", "DOSBox", "Open Source"],
  },
  {
    id: 1,
    project: "Microsoft MarkItDown",
    repo: "https://github.com/microsoft/markitdown",
    period: "June 2026 – Present",
    type: "Open-Source PR - In Review",
    description: [
      "Improved archive-processing security by implementing ZIP validation checks to prevent zip bomb attacks and excessive recursive extraction.",
      "Improved converter maintainability by replacing dynamic configuration passing with a typed context abstraction.",
      "Preserved plugin compatibility while updating converter interfaces to support the new configuration model.",
    ],
    technologies: ["Python", "Security", "API Design", "Open Source"],
  },
];

export const achievements = [
  {
    id: 1,
    title: "5x Dean's Showcase of Stars – Gold Award",
    description:
      "Received the Gold Award five times from the MSU College of Engineering's Dean's Showcase of Stars, recognizing outstanding academic and project performance.",
    date: "2023 – Present",
    icon: "trophy",
  },
  {
    id: 2,
    title: "GPA: 3.80 – Michigan State University Honors College",
    description:
      "Maintaining a 3.80 GPA while pursuing a B.S. in Computer Science with a Minor in Business within the highly selective Honors College at MSU.",
    date: "2023 – Present",
    icon: "star",
  },
  {
    id: 3,
    title: "Uber Career Prep Fellowship",
    description:
      "Selected for the competitive UBER Career Prep Fellowship, where I collaborated with Uber engineers on scalable distributed systems and deepened expertise in system design.",
    date: "January 2025 – December 2025",
    icon: "certificate",
  },
  {
    id: 4,
    title: "400+ Hour Independent Project – Network-Trace",
    description:
      "Invested 400+ hours building a real-time network security monitoring system from scratch, spanning C raw sockets, ICMP tracing and threat intelligence enrichment.",
    date: "September 2025 – April 2026",
    icon: "code",
  },
];
