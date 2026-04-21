import {
  Shield,
  Code2,
  Server,
  Globe,
  Database,
  Cloud,
  Terminal,
  Lock,
  Bug,
  Network,
  Cpu,
  FileCode,
  Layers,
  Zap,
  GitBranch,
  Container,
  Brain,
  Search,
  BarChart3,
  type LucideIcon,
} from "lucide-react";

// ─── Personal Info ────────────────────────────────────────────────────
export const personalInfo = {
  name: "Dilip Pal",
  firstName: "Dilip",
  lastName: "Pal",
  tagline: "IT Engineering Student | Cybersecurity Enthusiast | Cloud & AI/ML",
  email: "dilp3184@gmail.com",
  phone: "+91 7304186657",
  github: "https://github.com/Legend-coding",
  githubUsername: "Legend-coding",
  linkedin: "https://www.linkedin.com/in/dilip-pal3184/",
  location: "Mumbai, India",
  resumeUrl: "/resume.pdf",
  availableForWork: true,
  availabilityText: "Available for Jobs & Internships",
  typingTexts: [
    "Cybersecurity Enthusiast",
    "Full Stack Developer",
    "Cloud Engineer",
    "OSINT Investigator",
    "AI/ML Explorer",
  ],
};

// ─── About ────────────────────────────────────────────────────────────
export const aboutData = {
  bio: `Motivated third-year IT engineering student at Vidhyalankar Institute of Technology (CGPA: 8.32/10) with hands-on experience in cybersecurity (OSINT investigations), cloud platforms (Azure, AWS, GCP), and full-stack development. Passionate about threat detection, ethical hacking, and building secure systems.`,
  extendedBio: `I bridge the gap between building robust applications and securing them against modern threats. From conducting OSINT investigations at Cyber Knights to deploying serverless cloud applications on Azure and AWS, I bring a security-first mindset to every project.

When I'm not writing code or hunting for vulnerabilities, I'm exploring AI/ML applications in cybersecurity, participating in CTF challenges on TryHackMe and HackTheBox, and contributing to open-source security tools.`,
  highlights: [
    { label: "CGPA", value: "8.32" },
    { label: "Projects", value: "8+" },
    { label: "Technologies", value: "20+" },
    { label: "Certifications", value: "3+" },
  ],
  focus: [
    "Cybersecurity & OSINT Investigations",
    "Cloud Architecture (Azure, AWS, GCP)",
    "Full Stack Web Development",
    "AI/ML & Data Science",
  ],
};

// ─── Skills ───────────────────────────────────────────────────────────
export interface Skill {
  name: string;
  icon: LucideIcon;
  level: number;
}

export interface SkillCategory {
  title: string;
  icon: LucideIcon;
  color: string;
  skills: Skill[];
}

export const skillCategories: SkillCategory[] = [
  {
    title: "Cybersecurity",
    icon: Shield,
    color: "from-red-500 to-orange-500",
    skills: [
      { name: "OSINT & Threat Intelligence", icon: Search, level: 85 },
      { name: "Network Analysis & Wireshark", icon: Network, level: 80 },
      { name: "Ethical Hacking (learning)", icon: Bug, level: 65 },
      { name: "Kali Linux", icon: Terminal, level: 75 },
      { name: "Web App Security (SQLi, XSS)", icon: Lock, level: 80 },
    ],
  },
  {
    title: "Cloud Platforms",
    icon: Cloud,
    color: "from-blue-500 to-cyan-500",
    skills: [
      { name: "Microsoft Azure", icon: Cloud, level: 80 },
      { name: "AWS (Lambda, S3, DynamoDB)", icon: Cloud, level: 75 },
      { name: "Google Cloud Platform (GCP)", icon: Globe, level: 65 },
      { name: "CI/CD Pipelines", icon: GitBranch, level: 70 },
      { name: "Azure Functions & Blob Storage", icon: Database, level: 80 },
    ],
  },
  {
    title: "Programming & Web Dev",
    icon: Code2,
    color: "from-green-500 to-emerald-500",
    skills: [
      { name: "Python & Bash Scripting", icon: Terminal, level: 85 },
      { name: "Java & C", icon: Cpu, level: 75 },
      { name: "HTML, CSS, JavaScript", icon: FileCode, level: 85 },
      { name: "React / Next.js / TypeScript", icon: Layers, level: 75 },
      { name: "REST APIs & Databases", icon: Server, level: 80 },
    ],
  },
  {
    title: "AI/ML & Tools",
    icon: Brain,
    color: "from-purple-500 to-pink-500",
    skills: [
      { name: "ML Fundamentals (MATLAB)", icon: Brain, level: 60 },
      { name: "NumPy, Pandas, Scikit-learn", icon: BarChart3, level: 55 },
      { name: "Git & GitHub", icon: GitBranch, level: 85 },
      { name: "Docker Basics", icon: Container, level: 55 },
      { name: "MySQL & MongoDB", icon: Database, level: 75 },
    ],
  },
];

// ─── Projects ─────────────────────────────────────────────────────────
export interface Project {
  id: string;
  title: string;
  description: string;
  longDescription: string;
  techStack: string[];
  category: string[];
  github: string;
  liveDemo?: string;
  featured: boolean;
  year: string;
}

export const projects: Project[] = [
  {
    id: "cloud-compute-metadata",
    title: "Azure Image Metadata Extractor",
    description:
      "A serverless cloud application using Azure Functions that automatically extracts GPS/EXIF metadata from images uploaded to Blob Storage, enabling automated digital forensics workflows.",
    longDescription:
      "Designed and deployed a serverless cloud application using Azure Functions that automatically extracts metadata — including GPS/EXIF data — from images uploaded to Azure Blob Storage, enabling automated digital forensics workflows. Integrated CI/CD pipelines for automated testing and deployment; open-sourced the project on GitHub with detailed documentation, attracting community interest. Demonstrates applied cloud engineering and cybersecurity relevance (metadata forensics) — directly applicable to digital investigation use cases.",
    techStack: ["Azure Functions", "Blob Storage", "Python", "CI/CD", "Pillow"],
    category: ["Cloud", "Security"],
    github: "https://github.com/Legend-coding/cloudCompute",
    featured: true,
    year: "2024",
  },
  {
    id: "osint-threat-dashboard",
    title: "OSINT Threat Intelligence Dashboard",
    description:
      "A personal OSINT aggregation tool that queries multiple public threat intelligence APIs (Shodan, VirusTotal) to profile IP addresses and domains for potential threats.",
    longDescription:
      "Built a personal OSINT aggregation tool that queries multiple public threat intelligence APIs (Shodan, VirusTotal) to profile IP addresses and domains for potential threats. Automated report generation in PDF format, reducing manual investigation time; used as a learning tool for threat hunting techniques. The dashboard provides a clean interface for security researchers to quickly assess threat levels of suspicious IPs and domains.",
    techStack: ["Python", "Shodan API", "VirusTotal API", "PDF Generation"],
    category: ["Security", "Backend"],
    github: "https://github.com/Legend-coding",
    featured: true,
    year: "2024",
  },
  {
    id: "snip-url-shortener",
    title: "SNIP — Serverless URL Shortener",
    description:
      "A fully serverless URL shortener built on AWS with zero server management. Lambda, API Gateway, DynamoDB, S3, and CloudFront power the entire stack.",
    longDescription:
      "SNIP is a production-grade serverless URL shortener powered by AWS. The frontend is hosted on S3 + CloudFront, POST requests to /shorten route through API Gateway to a Lambda function that generates unique 6-character short codes and stores them in DynamoDB. Redirect requests use a separate Lambda function for fast lookups. The entire stack runs with zero server management, automatic scaling, and minimal cost.",
    techStack: ["AWS Lambda", "API Gateway", "DynamoDB", "S3", "CloudFront", "Python"],
    category: ["Cloud", "Backend"],
    github: "https://github.com/Legend-coding/SNIP---url-shortener",
    featured: true,
    year: "2024",
  },
  {
    id: "network-traffic-analyzer",
    title: "Network Traffic Analyzer",
    description:
      "Captures and analyzes live network packets using Wireshark and Python's Scapy library to identify anomalous traffic patterns and simulate basic intrusion detection.",
    longDescription:
      "Captured and analyzed live network packets using Wireshark and Python's Scapy library to identify anomalous traffic patterns and simulate basic intrusion detection concepts. Documented findings in a structured security report format, building skills directly applicable to SOC analyst roles. The tool provides real-time packet monitoring, protocol analysis, and generates comprehensive security reports.",
    techStack: ["Wireshark", "Python", "Scapy", "Kali Linux", "Network Analysis"],
    category: ["Security", "Backend"],
    github: "https://github.com/Legend-coding",
    featured: true,
    year: "2024",
  },
  {
    id: "retail-dashboard",
    title: "Retail Store Dashboard",
    description:
      "A comprehensive TypeScript-based retail store dashboard for managing inventory, tracking sales, and visualizing business metrics in real-time.",
    longDescription:
      "A feature-rich retail management dashboard built with TypeScript and modern web technologies. It provides real-time inventory tracking, sales analytics, product management, and visual reporting. The dashboard features a clean, responsive UI with data visualization charts, filtering capabilities, and role-based access patterns.",
    techStack: ["TypeScript", "React", "Next.js", "Tailwind CSS", "REST API"],
    category: ["Frontend", "Backend"],
    github: "https://github.com/Legend-coding/retailstore-dashboard",
    featured: false,
    year: "2024",
  },
  {
    id: "web-security-lab",
    title: "Web Security Assessment Lab",
    description:
      "A dual-mode (secure/insecure) Flask web application demonstrating SQL Injection and XSS vulnerabilities with an attack logging dashboard.",
    longDescription:
      "An educational cybersecurity laboratory built with Flask that provides both vulnerable and secure implementations of web applications. It demonstrates OWASP Top 10 vulnerabilities including SQL Injection and Cross-Site Scripting (XSS). Features include a real-time attack logging dashboard, side-by-side comparison of secure vs. insecure code, and comprehensive documentation.",
    techStack: ["Python", "Flask", "SQLite", "JavaScript", "HTML/CSS", "Security Testing"],
    category: ["Security", "Backend", "Frontend"],
    github: "https://github.com/Legend-coding",
    featured: false,
    year: "2025",
  },
  {
    id: "portfolio-website",
    title: "Portfolio Website",
    description:
      "This very portfolio — built with Next.js 14, Tailwind CSS, and Framer Motion with premium animations, dark/light mode, and responsive design.",
    longDescription:
      "Built with Next.js 14 App Router, Tailwind CSS, and Framer Motion. Features include animated typing effects, smooth scroll animations, glassmorphism UI elements, responsive design, SEO optimization, and a premium dark-mode-first design system with parallax effects.",
    techStack: ["Next.js 14", "TypeScript", "Tailwind CSS", "Framer Motion"],
    category: ["Frontend"],
    github: "https://github.com/Legend-coding",
    featured: false,
    year: "2025",
  },
];

// ─── Experience / Education Timeline ──────────────────────────────────
export interface TimelineItem {
  id: string;
  type: "education" | "experience" | "certification";
  title: string;
  organization: string;
  period: string;
  location?: string;
  description: string;
  highlights?: string[];
  skills?: string[];
  current?: boolean;
}

export const timeline: TimelineItem[] = [
  {
    id: "edu-1",
    type: "education",
    title: "Bachelor of Technology — Information Technology",
    organization: "Vidhyalankar Institute of Technology",
    period: "July 2023 — Present",
    location: "Mumbai, Maharashtra",
    description:
      "Pursuing B.Tech in Information Technology with focus on Cybersecurity, Cloud Computing, and AI/ML. Maintaining a CGPA of 8.32/10.",
    highlights: [
      "CGPA: 8.32 / 10",
      "Focus: Cybersecurity, Cloud Computing, AI/ML",
      "Active in coding competitions and CTF events",
    ],
    skills: ["Data Structures", "Algorithms", "DBMS", "Computer Networks", "Operating Systems"],
    current: true,
  },
  {
    id: "exp-1",
    type: "experience",
    title: "OSINT Investigator Intern",
    organization: "Cyber Knights (Remote)",
    period: "July 2024 — August 2024",
    description:
      "Conducted open-source intelligence (OSINT) investigations using publicly available tools and methodologies to support real-time cyber cases and research projects.",
    highlights: [
      "Analyzed intelligence from social media, websites, public records, and dark web sources",
      "Produced documented intelligence reports with measurable data accuracy improvements",
      "Collaborated cross-functionally to deliver actionable intelligence reports",
      "Maintained strict compliance with ethical OSINT frameworks and GDPR awareness",
    ],
    skills: ["OSINT", "Threat Intelligence", "Dark Web Analysis", "GDPR", "Report Writing"],
  },
  {
    id: "cert-1",
    type: "certification",
    title: "Cloud Computing — CDAC Certification",
    organization: "Centre for Development of Advanced Computing",
    period: "2024",
    description:
      "Comprehensive course covering cloud architecture, deployment models, and services on AWS, Azure, and GCP.",
    skills: ["AWS", "Azure", "GCP", "Cloud Architecture", "Deployment Models"],
  },
  {
    id: "cert-2",
    type: "certification",
    title: "Cisco Packet Tracer — Networking",
    organization: "Cisco Networking Academy",
    period: "2024",
    description:
      "Network simulation and design fundamentals; practical exposure to routing, switching, and network security concepts.",
    skills: ["Routing", "Switching", "Network Security", "Packet Tracer"],
  },
  {
    id: "cert-3",
    type: "certification",
    title: "MATLAB Onramp — MathWorks",
    organization: "MathWorks",
    period: "2024",
    description:
      "Data analysis, algorithm prototyping, and signal processing basics; relevant to AI/ML and data science workflows.",
    skills: ["MATLAB", "Data Analysis", "Signal Processing", "Algorithm Design"],
  },
];

// ─── Achievements ─────────────────────────────────────────────────────
export interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: LucideIcon;
}

export const achievements: Achievement[] = [
  {
    id: "ach-1",
    title: "Merit-Based Scholarship Recipient",
    description:
      "Awarded by the Muktangan Foundation for academic excellence (CGPA 8.32) and demonstrated technical initiative in cloud and cybersecurity projects.",
    icon: Zap,
  },
  {
    id: "ach-2",
    title: "Open-Source Contributor",
    description:
      "Published Azure metadata extraction project on GitHub with complete documentation and CI/CD setup; actively building public portfolio demonstrating practical engineering skills.",
    icon: GitBranch,
  },
  {
    id: "ach-3",
    title: "Cybersecurity CTF Participant",
    description:
      "Actively participating in online cybersecurity communities (TryHackMe / HackTheBox — learning track) to build hands-on penetration testing and CTF skills.",
    icon: Shield,
  },
  {
    id: "ach-4",
    title: "OSINT Research & Reporting",
    description:
      "Delivered actionable intelligence reports during internship at Cyber Knights, analyzing data from social media, public records, and dark web sources.",
    icon: Search,
  },
];

// ─── Security Labs ────────────────────────────────────────────────────
export interface SecurityLab {
  id: string;
  title: string;
  category: string;
  severity: "Critical" | "High" | "Medium" | "Low";
  description: string;
  techniques: string[];
  icon: LucideIcon;
}

export const securityLabs: SecurityLab[] = [
  {
    id: "lab-1",
    title: "OSINT Investigation Techniques",
    category: "Intelligence Gathering",
    severity: "High",
    description:
      "Comprehensive OSINT methodology covering social media analysis, dark web reconnaissance, public records mining, and automated threat intelligence gathering.",
    techniques: ["Social Media OSINT", "Dark Web Analysis", "Public Records", "Shodan Recon"],
    icon: Search,
  },
  {
    id: "lab-2",
    title: "SQL Injection Analysis",
    category: "Web Application Security",
    severity: "Critical",
    description:
      "Deep analysis of SQL injection vectors including union-based, blind, and error-based techniques. Built a lab to demonstrate exploitation and prevention methods.",
    techniques: ["Union-based SQLi", "Blind SQLi", "Error-based SQLi", "Parameterized Queries"],
    icon: Database,
  },
  {
    id: "lab-3",
    title: "Cross-Site Scripting (XSS)",
    category: "Web Application Security",
    severity: "High",
    description:
      "Study of reflected, stored, and DOM-based XSS attacks. Developed demonstration apps showcasing attack vectors and CSP-based mitigations.",
    techniques: ["Reflected XSS", "Stored XSS", "DOM-based XSS", "CSP Headers"],
    icon: Code2,
  },
  {
    id: "lab-4",
    title: "Network Traffic Analysis",
    category: "Network Security",
    severity: "Medium",
    description:
      "Packet capture and analysis using Wireshark and Scapy. Identifying anomalous traffic patterns and simulating intrusion detection scenarios.",
    techniques: ["Wireshark", "Scapy", "Packet Analysis", "Anomaly Detection"],
    icon: Network,
  },
];

// ─── Currently Learning ──────────────────────────────────────────────
export const currentlyLearning = [
  {
    title: "Advanced Ethical Hacking",
    description: "Deep-diving into penetration testing methodologies, post-exploitation, and red team techniques via TryHackMe & HackTheBox.",
    progress: 45,
    icon: Bug,
  },
  {
    title: "Cloud Security (AWS/Azure/GCP)",
    description: "Learning cloud-native security controls, IAM best practices, and security automation across multi-cloud environments.",
    progress: 60,
    icon: Cloud,
  },
  {
    title: "AI/ML for Cybersecurity",
    description: "Exploring machine learning applications for threat detection, anomaly analysis, and automated security response.",
    progress: 35,
    icon: Brain,
  },
  {
    title: "DevSecOps & CI/CD Security",
    description: "Integrating security scanning (SAST/DAST) into CI/CD pipelines for automated vulnerability detection.",
    progress: 30,
    icon: GitBranch,
  },
];

// ─── Navigation ───────────────────────────────────────────────────────
export const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Security", href: "#security" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
];

// ─── Project filter categories ────────────────────────────────────────
export const projectCategories = ["All", "Security", "Cloud", "Frontend", "Backend"];
