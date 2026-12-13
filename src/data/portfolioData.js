// ============================================================
// PORTFOLIO DATA
// ============================================================

export const personalInfo = {
  name: "Paul Kwame Tsekpo",
  title: "Software Developer",
  // Roles cycle in the Hero typing animation — keep at least one
  roles: [
    "Backend Engineer",
    "Distributed Systems Builder",
    "Cloud Engineer on AWS",
    "Founder of LiveLyn",
  ],
  tagline: "I build backend systems that stay fast and correct under load.",
  subtitle: "CS @ Michigan State, graduating May 2027 · Backend · Distributed systems · Cloud infrastructure on AWS",
  bio: "I build backend systems that stay fast and correct under load. I'm a Computer Science student in Michigan State University's Honors College (B.S., Minor in Business, graduating May 2027) focused on backend engineering, distributed systems, and cloud infrastructure on AWS — from event-driven booking platforms to low-latency matching engines.",
  email: "nanakwame200217@outlook.com",
  github: "https://github.com/blackheart-5",
  linkedin: "https://www.linkedin.com/in/paul-k-tsekpo",
  location: "East Lansing, MI",
  availableForWork: true,
};

// Skills are grouped by category
export const skills = {
  "Languages": ["Go", "Python", "C", "C++", "JavaScript", "TypeScript", "SQL"],
  "Cloud (AWS)": [
    "S3", "IAM", "EC2", "Lambda", "SQS", "SNS", "EventBridge",
    "CloudWatch", "DynamoDB", "SAM", "CloudFormation",
  ],
  "Backend": [
    "Node.js", "Express", "Prisma", "FastAPI", "REST APIs",
    "PostgreSQL", "Supabase", "Stripe",
  ],
  "Distributed Systems": [
    "Kafka", "Event-Driven Architecture", "Microservices", "Consistent Hashing",
    "Concurrency", "Optimistic Concurrency Control", "Idempotency",
  ],
  "DevOps & Testing": [
    "Linux", "Git", "GitHub Actions", "CI/CD", "Pytest", "GoogleTest",
    "Docker", "Terraform", "OpenTelemetry",
  ],
};

export const coursework = [
  "Distributed Systems", "Algorithms & Data Structures",
  "Operating Systems", "Software Engineering Practice",
];

export const experiences = [
  {
    id: 6,
    role: "Founder & Developer",
    company: "LiveLyn",
    companyUrl: "",
    period: "August 2026 – Present",
    location: "East Lansing, MI",
    description: [
      "Built an event-driven DJ booking marketplace handling 100+ live bookings, moving email and payment work off the request path into EventBridge and SQS queues consumed by Lambda workers",
      "Prevented double bookings with concurrency control in ACID transactions, and duplicate Stripe charges with idempotency keys, protecting client payments and DJ schedules",
      "Instrumented Lambda handlers with OpenTelemetry distributed tracing and CloudWatch metrics, cutting mean time to diagnose failed bookings from 30 to 10 minutes",
      "Isolated webhooks and payouts into independently scaling Lambdas, provisioned as infrastructure as code with AWS SAM",
    ],
    technologies: ["TypeScript", "PostgreSQL", "AWS Lambda", "EventBridge", "SQS", "Stripe", "OpenTelemetry", "AWS SAM"],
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
      "Protected proprietary sponsor materials by implementing role-based, password-protected access to the project platform, restricting confidential assets to authorized stakeholders",
    ],
    technologies: ["CAN Bus", "Threat Modeling", "UML", "Access Control"],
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
      "Migrated environment and storage setup to Docker and Terraform-managed S3 lifecycle and IAM policies, removing 40% of setup time and 30% of backup overhead",
      "Diagnosed a production fault affecting 1,000+ users through log and protocol analysis, shortening resolution time 30%",
    ],
    technologies: ["FastAPI", "Python", "Docker", "Terraform", "AWS S3", "IAM", "GitHub Webhooks", "SQL"],
  },
  {
    id: 2,
    role: "Software Research Engineer Intern",
    company: "Michigan State University, Honors College",
    companyUrl: "https://honorscollege.msu.edu",
    period: "August 2023 – May 2025",
    location: "East Lansing, MI",
    description: [
      "Developed an LLM-powered assessment tool in Python using Google Cloud APIs, increasing response throughput by 35% for Alzheimer's memory assessments",
      "Built a microservice prediction API with Flask and TensorFlow to detect memory decline patterns, improving clinical accuracy by 15%",
      "Designed an ETL pipeline using SQLite and SQLAlchemy to ingest and normalize 10,000+ patient records, improving diagnostic accuracy by 10%",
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
      "Built a distributed load balancer with consistent hashing and failover, sustaining 5,000+ req/sec under node failures",
      "Completed a 6-month technical fellowship focused on Data Structures, Graph Algorithms, and Dynamic Programming; enhanced technical interview skills through coaching from Uber Engineers",
      "Practiced system design through real-world case studies, emphasizing scalability, reliability, and operational efficiency in consumer tech platforms",
    ],
    technologies: ["C++", "Consistent Hashing", "Distributed Systems"],
  },
  {
    id: 4,
    role: "Undergraduate Teaching Assistant",
    company: "Michigan State University Computer Science Department",
    companyUrl: "https://www.cse.msu.edu",
    period: "March 2025 – Present",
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
    id: 7,
    title: "Market-Data Engine",
    description:
      "A Go streaming engine that detects real-time price anomalies under heavy tick load, processing 13,600 trades/sec across 14 symbols from a Kafka stream and pushing updates over WebSocket. A deterministic replay engine re-runs 640,000+ trades to isolate performance regressions from network noise.",
    technologies: ["Go", "Kafka", "WebSocket", "AWS"],
    github: "",
    liveDemo: "",
    image: null,
    video: null,
    featured: true,
  },
  {
    id: 1,
    title: "Network-Trace",
    description:
      "A real-time network security monitoring system built in Python using raw ICMP sockets. Detects RTT anomalies, packet loss, and threat intelligence data across distributed nodes via FastAPI streaming. (~400+ hours)",
    technologies: ["Python", "FastAPI", "ICMP", "D3.js", "ASN/Threat Intelligence"],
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
      "A C++ matching engine sustaining 8.8M orders/sec at 30ns median latency, with pybind11 bindings for order-flow simulation. Eliminated hash-lookup bottlenecks, cutting order cancellation latency 3.3x with index-based tracking.",
    technologies: ["C++", "Python", "pybind11"],
    github: "https://github.com/blackheart-5/order_sim",
    liveDemo: "https://order-sim.onrender.com/",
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
    type: "Open-Source Contribution",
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
    title: "600+ Hour Independent Project – Network-Trace",
    description:
      "Invested 400+ hours building a production-level real-time network security monitoring system from scratch, spanning Python sockets, FastAPI streaming, and threat intelligence enrichment.",
    date: "September 2025 – April 2026",
    icon: "code",
  },
];
