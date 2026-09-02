import React, { useState, useEffect } from 'react';
import {
  Code2,
  Terminal,
  Cpu,
  Layers,
  Award,
  BookOpen,
  Briefcase,
  Mail,
  Phone,
  MapPin,
  ExternalLink,
  FileText,
  ChevronRight,
  Sparkles,
  CheckCircle2,
  ShieldCheck,
  Zap,
  Activity,
  Server,
  Database,
  ArrowUpRight,
  Menu,
  X,
  Copy,
  Check,
  Download,
  Send,
  Globe
} from 'lucide-react';

// ==========================================
// INLINE BRAND ICONS (Zero external dependency issues)
// ==========================================
const Github = ({ className = "w-4 h-4", ...props }) => (
  <svg
    viewBox="0 0 24 24"
    width="24"
    height="24"
    stroke="currentColor"
    strokeWidth="2"
    fill="none"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    {...props}
  >
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

const Linkedin = ({ className = "w-4 h-4", ...props }) => (
  <svg
    viewBox="0 0 24 24"
    width="24"
    height="24"
    stroke="currentColor"
    strokeWidth="2"
    fill="none"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    {...props}
  >
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect width="4" height="12" x="2" y="9" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

// ==========================================
// CONSTANTS & VERIFIED DATA ONLY
// ==========================================
const PERSONAL_INFO = {
  name: "Saujanya Das",
  roleHeadline: "Software Developer | QA Automation Engineer | AI & Backend Enthusiast",
  location: "West Bengal, India",
  email: "dassaujanya1911@gmail.com",
  phone: "+91-8777497088",
  degree: "B.Tech. in Computer Science and Engineering",
  college: "Netaji Subhash Engineering College",
  gpa: "8.5 / 10",
  graduation: "June 2026",
  
  // Pre-configured email redirect links for 100% reliability across all devices & browsers
  emailSubject: "Opportunity / Inquiry for Saujanya Das",
  emailBody: "Hi Saujanya,\n\nI came across your portfolio and would like to connect regarding an opportunity/project.\n\nBest regards,",
  
  // Direct Webmail Compose URLs
  gmailComposeLink: "https://mail.google.com/mail/?view=cm&fs=1&to=dassaujanya1911@gmail.com&su=Opportunity%20%2F%20Inquiry%20for%20Saujanya%20Das&body=Hi%20Saujanya%2C%0A%0AI%20came%20across%20your%20portfolio%20and%20would%20like%20to%20connect%20regarding%20an%20opportunity%2Fproject.%0A%0ABest%20regards%2C",
  outlookComposeLink: "https://outlook.live.com/mail/0/deeplink/compose?to=dassaujanya1911@gmail.com&subject=Opportunity%20%2F%20Inquiry%20for%20Saujanya%20Das&body=Hi%20Saujanya%2C%0A%0AI%20came%20across%20your%20portfolio%20and%20would%20like%20to%20connect%20regarding%20an%20opportunity%2Fproject.%0A%0ABest%20regards%2C",
  mailToLink: "mailto:dassaujanya1911@gmail.com?subject=Opportunity%20%2F%20Inquiry%20for%20Saujanya%20Das&body=Hi%20Saujanya%2C%0A%0AI%20came%20across%20your%20portfolio%20and%20would%20like%20to%20connect%20regarding%20an%20opportunity%2Fproject.%0A%0ABest%20regards%2C",
  
  // Resume Direct Download Link
  resumeDirectDownload: "https://drive.google.com/uc?export=download&id=1rsWWmvUaC1DoEs86URooB9Hb2vnhCPf1",
  resumeViewLink: "https://drive.google.com/file/d/1rsWWmvUaC1DoEs86URooB9Hb2vnhCPf1/view?usp=sharing",
  links: {
    github: "https://github.com/Saujanya77",
    linkedin: "https://www.linkedin.com/in/saujanya-das-854a50254/"
  }
};

const STATS_DATA = [
  { label: "B.Tech GPA", value: "8.5", sub: "/ 10 CGPA", icon: BookOpen, tag: "Academics" },
  { label: "LeetCode Global", value: "Top 9.4%", sub: "Competitive rank", icon: Activity, tag: "DSA & Problem Solving" },
  { label: "Contest Rating", value: "1767", sub: "LeetCode peak", icon: Zap, tag: "Algorithms" },
  { label: "AuthenTech Build", value: "48 Hrs", sub: "Hackathon delivery", icon: Cpu, tag: "Sprint Execution" },
  { label: "Internship", value: "2026", sub: "Cognizant QA Automation", icon: Briefcase, tag: "Industry Experience" },
];

const FOCUS_AREAS = [
  {
    title: "Automation Engineering",
    icon: ShieldCheck,
    description: "Automated testing, regression testing, Selenium WebDriver, TestNG, CI/CD integration, and high-standard software quality verification.",
    tags: ["Selenium", "TestNG", "STLC", "CI/CD", "Regression"]
  },
  {
    title: "Backend Development",
    icon: Server,
    description: "REST APIs, structured RESTful API design, database schemas, scalable backend execution architectures, and real-time event systems.",
    tags: ["REST APIs", "SQL", "MongoDB", "WebSockets", "Architecture"]
  },
  {
    title: "AI-Powered Applications",
    icon: Sparkles,
    description: "LLM APIs, prompt-driven engineering workflows, OCR document parsing, fraud detection pipelines, and intelligent response generation.",
    tags: ["LLM APIs", "OCR", "Context Workflows", "Structured Extraction"]
  },
  {
    title: "Software Engineering",
    icon: Code2,
    description: "Solid grounding in Data Structures & Algorithms, Object-Oriented Programming, debugging, SDLC lifecycles, and reliable software delivery.",
    tags: ["Java", "DSA", "OOP", "Debugging", "SDLC"]
  }
];

const EXPERIENCE_DATA = [
  {
    role: "QA Automation Intern",
    company: "Cognizant",
    period: "February 2026 – June 2026",
    type: "Internship",
    description: "Engineering robust automated testing solutions and regression frameworks for enterprise-grade web applications.",
    responsibilities: [
      "Developed and maintained automated web testing solutions using Java, Selenium WebDriver, and TestNG.",
      "Built reusable test frameworks to improve test automation and regression testing efficiency across enterprise applications.",
      "Performed comprehensive software validation and debugging to ensure reliable releases.",
      "Gained hands-on exposure to STLC, CI/CD workflows, test execution pipelines, and enterprise software quality practices."
    ],
    skills: [
      "Java",
      "Selenium WebDriver",
      "TestNG",
      "Automation Testing",
      "Regression Testing",
      "CI/CD",
      "STLC",
      "Debugging"
    ]
  }
];

const SKILL_CATEGORIES = [
  {
    category: "Programming Languages",
    icon: Code2,
    skills: ["Java", "Python", "JavaScript", "C", "C++"]
  },
  {
    category: "Automation & Testing",
    icon: ShieldCheck,
    skills: [
      "Selenium WebDriver",
      "TestNG",
      "Cucumber",
      "Automation Testing",
      "Test Automation",
      "Regression Testing",
      "Software Testing",
      "Debugging"
    ]
  },
  {
    category: "API & Web Technologies",
    icon: Server,
    skills: [
      "Postman",
      "REST APIs",
      "RESTful API Design",
      "API Development",
      "HTML",
      "CSS",
      "TAILWIND CSS"
    ]
  },
  {
    category: "Databases & Version Control",
    icon: Database,
    skills: [
      "SQL",
      "MySQL",
      "MongoDB",
      "DBMS",
      "Git",
      "GitHub"
    ]
  },
  {
    category: "Testing & Core Computer Science",
    icon: Cpu,
    skills: [
      "STLC",
      "SDLC",
      "CI/CD",
      "Software Quality Engineering",
      "Data Structures & Algorithms",
      "Operating Systems",
      "Computer Networks",
      "Object-Oriented Programming"
    ]
  },
  {
    category: "Professional Skills",
    icon: Layers,
    skills: [
      "Communication",
      "Problem Solving",
      "Teamwork",
      "Adaptability",
      "Leadership"
    ]
  }
];

const PROJECTS_DATA = [
  {
    id: "elderease",
    title: "ElderEase",
    subtitle: "AI-Powered Healthcare Assistant",
    period: "January 2025 – March 2025",
    badge: "Hackathon Runner-Up (SPARKHACK JUEE)",
    categories: ["AI", "Backend"],
    featured: true,
    description: "Developed an AI-powered healthcare assistant using LLM APIs for intelligent and context-aware response generation to support elderly care workflows.",
    features: [
      "Prompt-driven workflows for conversational health queries",
      "Personalized health query answering and context memory",
      "Automated reminders and real-time emergency alert triggers",
      "Secure authentication and real-time REST API integration"
    ],
    techStack: ["LLM APIs", "REST APIs", "Authentication", "Prompt Workflows", "Alerts"],
    githubUrl: "https://github.com/Mayukh0108/ElderEase",
    liveDemoUrl: "https://poetic-salmiakki-6e36ca.netlify.app/"
  },
  {
    id: "authentech",
    title: "AuthenTech",
    subtitle: "AI & OCR-Based Document Verification System",
    period: "September 2025",
    badge: "Completed in 48 Hours",
    categories: ["AI", "Backend", "Automation"],
    featured: true,
    description: "Built an end-to-end AI and OCR-driven validation pipeline designed to inspect official documents, flag fraudulent patterns, and parse structured fields.",
    features: [
      "OCR-based document scanning and text extraction pipeline",
      "Automated document validation and fraud anomaly detection",
      "Structured key-value data extraction via LLM pipelines",
      "Real-time fraud alerts and secure encrypted data handling"
    ],
    techStack: ["OCR", "LLM Pipelines", "Fraud Detection", "Document Validation", "Real-Time Alerts"],
    githubUrl: "https://github.com/Mayukh0108/HackOdhisha-TeamFB",
    liveDemoUrl: "https://hack-odhisha-team-fb.vercel.app/"
  },
  {
    id: "devsync",
    title: "DevSync",
    subtitle: "Real-Time Code Collaborator & Online Compiler",
    period: "September 2024 – October 2024",
    badge: "Real-Time Systems",
    categories: ["Backend", "Real-Time"],
    featured: true,
    description: "Architected a synchronized online coding platform supporting multi-user concurrent editing and remote code compilation through execution APIs.",
    features: [
      "Real-time dual-way collaboration via WebSockets",
      "Multi-user state synchronization and cursor awareness",
      "API-based sandboxed remote code execution engine",
      "Scalable backend architecture for persistent state"
    ],
    techStack: ["WebSockets", "Execution Engine", "REST APIs", "Backend Architecture", "Real-Time Sync"],
    githubUrl: "https://github.com/Saujanya77/DevSync",
    liveDemoUrl: "https://devsync-frontend-peh8.onrender.com/"
  }
];

const ACHIEVEMENTS_DATA = [
  {
    title: "LeetCode Global Ranking",
    highlight: "Top 9.4% Worldwide",
    score: "1767 Contest Rating",
    issuer: "LeetCode",
    description: "Demonstrated strong computational problem solving, data structures, and algorithmic optimization under contest time constraints.",
    icon: Activity,
    accent: "from-amber-500/20 to-orange-500/20",
    border: "border-amber-500/30",
    textAccent: "text-amber-400"
  },
  {
    title: "SPARKHACK JUEE",
    highlight: "1st Runner-Up",
    score: "ElderEase Project",
    issuer: "Jadavpur University EE Event",
    description: "Awarded 1st Runner-Up for conceptualizing and engineering ElderEase, an AI-driven healthcare assistant built to assist elderly care.",
    icon: Award,
    accent: "from-blue-500/20 to-indigo-500/20",
    border: "border-blue-500/30",
    textAccent: "text-blue-400"
  },
  {
    title: "SQL Certification",
    highlight: "Proficiency Verified",
    score: "Database Querying & Optimization",
    issuer: "HackerRank",
    description: "Demonstrated technical proficiency in relational databases, complex joins, subqueries, grouping, aggregations, and query optimization.",
    icon: Database,
    accent: "from-emerald-500/20 to-teal-500/20",
    border: "border-emerald-500/30",
    textAccent: "text-emerald-400"
  }
];

// ==========================================
// MAIN APP COMPONENT
// ==========================================
export default function App() {
  const [activeFilter, setActiveFilter] = useState("All");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [emailModalOpen, setEmailModalOpen] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedPhone, setCopiedPhone] = useState(false);
  const [activeSection, setActiveSection] = useState("hero");

  // Track active section on scroll
  useEffect(() => {
    const handleScroll = () => {
      const sections = ["hero", "about", "experience", "skills", "projects", "achievements", "education", "contact"];
      const scrollPosition = window.scrollY + 200;

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close modal on escape key
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setEmailModalOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleCopy = (text, type, e) => {
    if (e) e.stopPropagation();
    if (navigator && navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text);
    } else {
      const textArea = document.createElement("textarea");
      textArea.value = text;
      document.body.appendChild(textArea);
      textArea.select();
      document.execCommand("copy");
      document.body.removeChild(textArea);
    }

    if (type === 'email') {
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } else {
      setCopiedPhone(true);
      setTimeout(() => setCopiedPhone(false), 2000);
    }
  };

  const handleOpenEmailAction = (e) => {
    if (e) e.preventDefault();
    setEmailModalOpen(true);
  };

  const filteredProjects = activeFilter === "All"
    ? PROJECTS_DATA
    : PROJECTS_DATA.filter(p => p.categories.includes(activeFilter));

  const navItems = [
    { label: "Home", href: "#hero" },
    { label: "About", href: "#about" },
    { label: "Experience", href: "#experience" },
    { label: "Skills", href: "#skills" },
    { label: "Projects", href: "#projects" },
    { label: "Achievements", href: "#achievements" },
    { label: "Education", href: "#education" },
    { label: "Contact", href: "#contact" },
  ];

  return (
    <div className="min-h-screen bg-[#090D16] text-slate-100 font-sans antialiased selection:bg-indigo-500 selection:text-white">
      {/* Subtle Background Glows */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
        <div className="absolute -top-40 -left-40 w-96 h-96 bg-blue-600/10 rounded-full blur-[120px]" />
        <div className="absolute top-1/3 -right-40 w-[30rem] h-[30rem] bg-indigo-600/10 rounded-full blur-[140px]" />
        <div className="absolute bottom-10 left-1/3 w-96 h-96 bg-cyan-600/5 rounded-full blur-[130px]" />
        <div className="absolute inset-0 bg-[radial-gradient(#1e293b_1px,transparent_1px)] [background-size:24px_24px] opacity-[0.18]" />
      </div>

      {/* ========================================== */}
      {/* 1. STICKY NAVBAR                           */}
      {/* ========================================== */}
      <header className="sticky top-0 z-50 backdrop-blur-xl bg-[#090D16]/80 border-b border-slate-800/80 transition-all duration-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 sm:h-20">
            {/* Brand Logo */}
            <a 
              href="#hero" 
              className="flex items-center gap-3 group focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 rounded-lg p-1"
            >
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-blue-600 via-indigo-600 to-purple-600 p-[1px] shadow-lg shadow-indigo-500/20 group-hover:shadow-indigo-500/40 transition-shadow">
                <div className="w-full h-full bg-[#0b0f19] rounded-[11px] flex items-center justify-center">
                  <span className="font-mono font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-indigo-300">
                    SD
                  </span>
                </div>
              </div>
              <div className="flex flex-col">
                <span className="font-bold tracking-tight text-slate-100 group-hover:text-blue-400 transition-colors">
                  {PERSONAL_INFO.name}
                </span>
                <span className="text-[11px] font-mono text-slate-400 tracking-wider">
                  ENGINEER &bull; QA &bull; AI
                </span>
              </div>
            </a>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center gap-1 bg-slate-900/60 p-1.5 rounded-full border border-slate-800/80 shadow-inner">
              {navItems.map((item) => {
                const isActive = activeSection === item.href.substring(1);
                return (
                  <a
                    key={item.label}
                    href={item.href}
                    className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-all duration-200 ${
                      isActive
                        ? "bg-gradient-to-r from-blue-600/90 to-indigo-600/90 text-white shadow-sm"
                        : "text-slate-400 hover:text-slate-200 hover:bg-slate-800/50"
                    }`}
                  >
                    {item.label}
                  </a>
                );
              })}
            </nav>

            {/* Top Right Quick Actions */}
            <div className="hidden lg:flex items-center gap-3">
              <a
                href={PERSONAL_INFO.resumeDirectDownload}
                target="_blank"
                rel="noopener noreferrer"
                download="Saujanya_Das_Resume.pdf"
                className="inline-flex items-center gap-2 text-xs font-semibold px-4 py-2 rounded-lg bg-slate-800/90 hover:bg-slate-700 text-slate-200 hover:text-white border border-slate-700/80 transition-all hover:border-slate-600 shadow-sm"
                title="Directly download resume to your device"
              >
                <Download className="w-3.5 h-3.5 text-blue-400" />
                <span>Download Resume</span>
              </a>
              
              {/* Reliable Email Modal Trigger */}
              <button
                type="button"
                onClick={handleOpenEmailAction}
                className="inline-flex items-center gap-2 text-xs font-semibold px-4 py-2 rounded-lg bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white shadow-md shadow-indigo-600/20 transition-all cursor-pointer"
                title="Send me an email directly"
              >
                <Mail className="w-3.5 h-3.5" />
                <span>Get in Touch</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Mobile Hamburger Toggle */}
            <div className="flex md:hidden">
              <button
                type="button"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800/60 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                aria-label="Toggle Navigation Menu"
              >
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Dropdown Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-[#0c121e]/98 border-b border-slate-800 px-4 pt-2 pb-6 space-y-2 backdrop-blur-2xl">
            <div className="grid grid-cols-2 gap-2 pt-2">
              {navItems.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="px-3 py-2.5 rounded-lg text-sm font-medium text-slate-300 hover:text-white hover:bg-slate-800/80 border border-slate-800/50"
                >
                  {item.label}
                </a>
              ))}
            </div>
            <div className="pt-4 flex flex-col gap-2">
              <a
                href={PERSONAL_INFO.resumeDirectDownload}
                target="_blank"
                rel="noopener noreferrer"
                download="Saujanya_Das_Resume.pdf"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full text-center py-2.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-sm font-medium border border-slate-700 flex items-center justify-center gap-2"
              >
                <Download className="w-4 h-4 text-blue-400" />
                Download Resume
              </a>
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  setEmailModalOpen(true);
                }}
                className="w-full text-center py-2.5 rounded-lg bg-gradient-to-r from-blue-600 to-indigo-600 text-white text-sm font-medium shadow-md flex items-center justify-center gap-2 cursor-pointer"
              >
                <Mail className="w-4 h-4" />
                Email Me Directly
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}
      </header>

      <main className="relative z-10">
        {/* ========================================== */}
        {/* 2. HERO SECTION                            */}
        {/* ========================================== */}
        <section id="hero" className="pt-12 pb-20 sm:pt-20 sm:pb-28 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
            
            {/* Left Hero Content */}
            <div className="lg:col-span-7 space-y-6">
              
              {/* Status Pill */}
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-800/80 border border-slate-700/60 shadow-sm">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                </span>
                <span className="text-xs font-mono font-medium text-slate-300">
                  CSE Grad &bull; Available for Engineering &amp; QA Roles
                </span>
              </div>

              {/* Headline */}
              <div className="space-y-3">
                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-tight">
                  Hi, I'm{" "}
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-indigo-300 to-purple-400">
                    {PERSONAL_INFO.name}
                  </span>
                </h1>
                <p className="text-lg sm:text-xl font-semibold text-slate-300">
                  {PERSONAL_INFO.roleHeadline}
                </p>
              </div>

              {/* Supporting Bio */}
              <p className="text-base sm:text-lg text-slate-400 leading-relaxed max-w-2xl">
                Computer Science graduate with hands-on experience in Java-based test automation, backend development, REST APIs, CI/CD workflows, and AI-powered applications. Passionate about building reliable software, automating workflows, and solving complex engineering problems.
              </p>

              {/* Location & Quick Meta */}
              <div className="flex flex-wrap items-center gap-4 text-xs font-mono text-slate-400 pt-1">
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-indigo-400" />
                  {PERSONAL_INFO.location}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <BookOpen className="w-3.5 h-3.5 text-blue-400" />
                  {PERSONAL_INFO.college}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Award className="w-3.5 h-3.5 text-cyan-400" />
                  GPA: {PERSONAL_INFO.gpa}
                </span>
              </div>

              {/* Primary Call to Actions */}
              <div className="pt-3 flex flex-wrap items-center gap-4">
                <a
                  href="#projects"
                  className="px-6 py-3.5 rounded-xl bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 hover:from-blue-500 hover:via-indigo-500 hover:to-purple-500 text-white font-medium text-sm shadow-lg shadow-indigo-600/25 hover:shadow-indigo-600/40 transition-all flex items-center gap-2 group"
                >
                  <span>View Projects</span>
                  <ChevronRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                </a>

                {/* Direct Download Button */}
                <a
                  href={PERSONAL_INFO.resumeDirectDownload}
                  target="_blank"
                  rel="noopener noreferrer"
                  download="Saujanya_Das_Resume.pdf"
                  className="px-6 py-3.5 rounded-xl bg-slate-900/90 hover:bg-slate-800 text-slate-200 hover:text-white font-medium text-sm border border-slate-700/80 hover:border-slate-600 transition-all flex items-center gap-2 shadow-sm"
                >
                  <Download className="w-4 h-4 text-blue-400" />
                  <span>Download Resume</span>
                </a>
              </div>

              {/* Social / Contact Quick Badges */}
              <div className="pt-2 flex flex-wrap items-center gap-3">
                <a
                  href={PERSONAL_INFO.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-slate-900/70 border border-slate-800 hover:border-slate-700 text-slate-300 hover:text-white text-xs font-mono transition-colors"
                  title="GitHub Profile"
                >
                  <Github className="w-4 h-4 text-slate-400" />
                  <span>GitHub</span>
                  <ExternalLink className="w-3 h-3 text-slate-500" />
                </a>

                <a
                  href={PERSONAL_INFO.links.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-slate-900/70 border border-slate-800 hover:border-slate-700 text-slate-300 hover:text-white text-xs font-mono transition-colors"
                  title="LinkedIn Profile"
                >
                  <Linkedin className="w-4 h-4 text-blue-400" />
                  <span>LinkedIn</span>
                  <ExternalLink className="w-3 h-3 text-slate-500" />
                </a>

                {/* Direct Email Modal Trigger */}
                <button
                  type="button"
                  onClick={handleOpenEmailAction}
                  className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-slate-900/70 border border-slate-800 hover:border-blue-500/50 hover:bg-slate-850 text-slate-300 hover:text-white text-xs font-mono transition-all group cursor-pointer"
                  title="Click to send an email"
                >
                  <Mail className="w-4 h-4 text-cyan-400 group-hover:scale-110 transition-transform" />
                  <span>{PERSONAL_INFO.email}</span>
                  <Send className="w-3 h-3 text-slate-500 group-hover:text-cyan-400 transition-colors" />
                </button>
              </div>
            </div>

            {/* Right Developer Terminal UI Visual */}
            <div className="lg:col-span-5">
              <div className="relative rounded-2xl bg-slate-900/90 border border-slate-800 shadow-2xl overflow-hidden backdrop-blur-xl">
                {/* Terminal Header */}
                <div className="flex items-center justify-between px-4 py-3 bg-[#0d1322] border-b border-slate-800/80">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-red-500/80" />
                    <div className="w-3 h-3 rounded-full bg-amber-500/80" />
                    <div className="w-3 h-3 rounded-full bg-emerald-500/80" />
                  </div>
                  <div className="flex items-center gap-1.5 text-[11px] font-mono text-slate-400">
                    <Terminal className="w-3.5 h-3.5 text-blue-400" />
                    <span>engineer@saujanya:~/profile</span>
                  </div>
                  <div className="text-[10px] font-mono text-emerald-400 flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                    LIVE
                  </div>
                </div>

                {/* Terminal Body */}
                <div className="p-5 font-mono text-xs space-y-3.5 text-slate-300 overflow-x-auto">
                  <div>
                    <span className="text-purple-400">const</span>{" "}
                    <span className="text-blue-300">engineer</span> = &#123;
                  </div>
                  <div className="pl-4 space-y-1 text-slate-400">
                    <div>
                      <span className="text-slate-300">name:</span>{" "}
                      <span className="text-emerald-300">"{PERSONAL_INFO.name}"</span>,
                    </div>
                    <div>
                      <span className="text-slate-300">experience:</span>{" "}
                      <span className="text-emerald-300">"Cognizant QA Automation Intern"</span>,
                    </div>
                    <div>
                      <span className="text-slate-300">stack:</span> [
                      <span className="text-amber-300">"Java"</span>,{" "}
                      <span className="text-amber-300">"Selenium"</span>,{" "}
                      <span className="text-amber-300">"TestNG"</span>,{" "}
                      <span className="text-amber-300">"REST APIs"</span>
                      ],
                    </div>
                    <div>
                      <span className="text-slate-300">aiIntegration:</span> [
                      <span className="text-amber-300">"LLM APIs"</span>,{" "}
                      <span className="text-amber-300">"OCR"</span>
                      ],
                    </div>
                    <div>
                      <span className="text-slate-300">problemSolving:</span> &#123;
                    </div>
                    <div className="pl-4">
                      <span className="text-slate-300">leetCodeRating:</span>{" "}
                      <span className="text-cyan-300">1767</span>,
                    </div>
                    <div className="pl-4">
                      <span className="text-slate-300">globalRank:</span>{" "}
                      <span className="text-cyan-300">"Top 9.4%"</span>
                    </div>
                    <div>&#125;,</div>
                    <div>
                      <span className="text-slate-300">status:</span>{" "}
                      <span className="text-emerald-400 font-semibold">"Ready to deploy &amp; build"</span>
                    </div>
                  </div>
                  <div>&#125;;</div>

                  {/* Terminal Execution Simulation */}
                  <div className="pt-2 border-t border-slate-800/80 space-y-1 text-slate-400">
                    <div className="flex items-center gap-2 text-slate-300">
                      <span className="text-emerald-400">&gt;</span>
                      <span>mvn test -Dtest=SanitySuite</span>
                    </div>
                    <div className="text-emerald-400/90 pl-3">
                      [INFO] Running TestNG Suite: Regression &amp; API Tests...
                    </div>
                    <div className="text-blue-400/90 pl-3">
                      [INFO] Tests run: 48, Failures: 0, Errors: 0, Skipped: 0
                    </div>
                    <div className="text-emerald-400 font-semibold pl-3">
                      [INFO] BUILD SUCCESS [0.842s]
                    </div>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </section>

        {/* ========================================== */}
        {/* 3. KEY STATISTICS CARDS                    */}
        {/* ========================================== */}
        <section className="py-8 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4">
            {STATS_DATA.map((item, idx) => {
              const Icon = item.icon;
              return (
                <div
                  key={idx}
                  className="relative group p-4 sm:p-5 rounded-xl bg-slate-900/60 border border-slate-800 hover:border-slate-700 transition-all hover:shadow-lg hover:shadow-indigo-500/5 backdrop-blur-sm flex flex-col justify-between"
                >
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-[10px] font-mono uppercase tracking-wider text-slate-400 bg-slate-800/70 px-2 py-0.5 rounded border border-slate-700/50">
                      {item.tag}
                    </span>
                    <Icon className="w-4 h-4 text-blue-400 group-hover:text-indigo-400 transition-colors" />
                  </div>
                  <div>
                    <div className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight font-mono">
                      {item.value}
                    </div>
                    <div className="text-xs font-semibold text-slate-300 mt-1">
                      {item.label}
                    </div>
                    <div className="text-[11px] text-slate-400">
                      {item.sub}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* ========================================== */}
        {/* 4. ABOUT ME SECTION                        */}
        {/* ========================================== */}
        <section id="about" className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            
            <div className="lg:col-span-5 space-y-4">
              <div className="inline-flex items-center gap-2 text-xs font-mono text-blue-400 uppercase tracking-widest bg-blue-500/10 px-3 py-1 rounded-full border border-blue-500/20">
                <Code2 className="w-3.5 h-3.5" />
                Engineering Background
              </div>
              <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
                Architecting Reliability from Backend to Test Automation.
              </h2>
              <p className="text-sm text-slate-400 leading-relaxed">
                A disciplined engineering approach combining robust Java test automation frameworks, REST API validation, and practical implementations of LLM pipelines and real-time collaboration protocols.
              </p>

              <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-800 space-y-2">
                <div className="text-xs font-mono text-slate-400 uppercase">Core Philosophy</div>
                <div className="text-sm font-medium text-slate-200">
                  "High quality software isn't tested in at the end; it is designed through repeatable automation, solid data structures, and dependable architectures."
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 bg-slate-900/50 border border-slate-800/90 rounded-2xl p-6 sm:p-8 backdrop-blur-md space-y-6">
              <h3 className="text-xl font-bold text-white flex items-center gap-2">
                <span>About Saujanya Das</span>
              </h3>
              
              <div className="space-y-4 text-slate-300 text-sm sm:text-base leading-relaxed">
                <p>
                  I am a Computer Science graduate with hands-on experience in automation testing, backend development, APIs, and AI-powered applications.
                </p>
                <p>
                  My professional background includes working as a <strong className="text-white font-semibold">QA Automation Intern at Cognizant</strong> (Feb 2026 – June 2026), where I developed and maintained automated web testing solutions using Java, Selenium WebDriver, and TestNG.
                </p>
                <p>
                  I hold extensive practical exposure to regression testing, debugging, STLC, CI/CD workflows, software validation, REST APIs, databases, Git, and backend development.
                </p>
                <p>
                  Beyond testing, I have engineered multiple applied technology projects featuring LLM APIs, OCR-driven document verification pipelines, real-time collaboration with WebSockets, sandboxed API-based code execution engines, secure authentication, and real-time alerts.
                </p>
              </div>

              {/* Verified Feature Chips */}
              <div className="pt-2 border-t border-slate-800/80 grid grid-cols-2 sm:grid-cols-3 gap-2 text-xs font-mono text-slate-300">
                <div className="flex items-center gap-2 p-2 rounded bg-slate-800/40">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Java + Selenium</span>
                </div>
                <div className="flex items-center gap-2 p-2 rounded bg-slate-800/40">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>REST API Design</span>
                </div>
                <div className="flex items-center gap-2 p-2 rounded bg-slate-800/40">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>CI/CD &amp; STLC</span>
                </div>
                <div className="flex items-center gap-2 p-2 rounded bg-slate-800/40">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>LLM Workflows</span>
                </div>
                <div className="flex items-center gap-2 p-2 rounded bg-slate-800/40">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>OCR Extraction</span>
                </div>
                <div className="flex items-center gap-2 p-2 rounded bg-slate-800/40">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>WebSockets</span>
                </div>
              </div>

            </div>

          </div>
        </section>

        {/* ========================================== */}
        {/* 5. ENGINEERING FOCUS ("WHAT I BUILD")      */}
        {/* ========================================== */}
        <section className="py-16 bg-[#080c14] border-y border-slate-800/60">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
              <div className="inline-flex items-center gap-2 text-xs font-mono text-indigo-400 uppercase tracking-widest bg-indigo-500/10 px-3 py-1 rounded-full border border-indigo-500/20">
                <Layers className="w-3.5 h-3.5" />
                Technical Competency
              </div>
              <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
                What I Build
              </h2>
              <p className="text-slate-400 text-sm sm:text-base">
                Core domains focused on engineering reliability, scalable backend systems, robust test automation, and practical AI applications.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {FOCUS_AREAS.map((area, idx) => {
                const Icon = area.icon;
                return (
                  <div
                    key={idx}
                    className="p-6 rounded-2xl bg-slate-900/60 border border-slate-800 hover:border-slate-700 hover:bg-slate-900/90 transition-all group flex flex-col justify-between"
                  >
                    <div className="space-y-4">
                      <div className="w-12 h-12 rounded-xl bg-gradient-to-tr from-blue-600/20 to-indigo-600/20 border border-blue-500/30 flex items-center justify-center text-blue-400 group-hover:scale-110 transition-transform">
                        <Icon className="w-6 h-6" />
                      </div>
                      <h3 className="text-lg font-bold text-white tracking-tight">
                        {area.title}
                      </h3>
                      <p className="text-slate-400 text-xs sm:text-sm leading-relaxed">
                        {area.description}
                      </p>
                    </div>

                    <div className="pt-6 mt-4 border-t border-slate-800/60 flex flex-wrap gap-1.5">
                      {area.tags.map((tag) => (
                        <span
                          key={tag}
                          className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-800 text-slate-300 border border-slate-700/50"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* ========================================== */}
        {/* 6. EXPERIENCE SECTION                      */}
        {/* ========================================== */}
        <section id="experience" className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-12 space-y-2">
            <div className="inline-flex items-center gap-2 text-xs font-mono text-cyan-400 uppercase tracking-widest bg-cyan-500/10 px-3 py-1 rounded-full border border-cyan-500/20">
              <Briefcase className="w-3.5 h-3.5" />
              Work Timeline
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
              Professional Experience
            </h2>
            <p className="text-slate-400 text-sm sm:text-base">
              Verified industry experience in software quality engineering, automated regression testing, and CI/CD pipelines.
            </p>
          </div>

          <div className="relative pl-6 sm:pl-8 border-l-2 border-slate-800 space-y-12">
            {EXPERIENCE_DATA.map((exp, idx) => (
              <div key={idx} className="relative group">
                {/* Timeline Pin */}
                <div className="absolute -left-[31px] sm:-left-[39px] top-1.5 w-4 h-4 rounded-full bg-blue-500 border-4 border-[#090D16] group-hover:scale-125 transition-transform" />

                <div className="p-6 sm:p-8 rounded-2xl bg-slate-900/70 border border-slate-800 hover:border-slate-700 transition-all backdrop-blur-md space-y-4">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-800/80 pb-4">
                    <div>
                      <div className="flex items-center gap-3">
                        <h3 className="text-xl font-bold text-white">{exp.role}</h3>
                        <span className="text-xs font-mono px-2.5 py-0.5 rounded-full bg-blue-500/10 text-blue-400 border border-blue-500/20">
                          {exp.type}
                        </span>
                      </div>
                      <div className="text-base font-medium text-indigo-300 mt-0.5">
                        {exp.company}
                      </div>
                    </div>
                    <div className="text-xs font-mono text-slate-400 bg-slate-800/80 px-3 py-1.5 rounded-lg border border-slate-700/60 self-start sm:self-auto">
                      {exp.period}
                    </div>
                  </div>

                  <p className="text-slate-300 text-sm">
                    {exp.description}
                  </p>

                  <div className="space-y-2 pt-2">
                    <div className="text-xs font-mono uppercase text-slate-400">Responsibilities &amp; Impact</div>
                    <ul className="space-y-2.5">
                      {exp.responsibilities.map((resp, rIdx) => (
                        <li key={rIdx} className="text-sm text-slate-300 flex items-start gap-3">
                          <span className="w-1.5 h-1.5 rounded-full bg-blue-400 mt-2 shrink-0" />
                          <span className="leading-relaxed">{resp}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-4 border-t border-slate-800/80">
                    <div className="text-xs font-mono text-slate-400 mb-2">Technologies &amp; Methodologies</div>
                    <div className="flex flex-wrap gap-2">
                      {exp.skills.map((skill) => (
                        <span
                          key={skill}
                          className="text-xs font-mono px-2.5 py-1 rounded-md bg-slate-800/90 text-slate-200 border border-slate-700"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>

                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ========================================== */}
        {/* 7. TECHNICAL SKILLS                        */}
        {/* ========================================== */}
        <section id="skills" className="py-20 bg-[#080c14] border-y border-slate-800/60">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mb-12 space-y-2">
              <div className="inline-flex items-center gap-2 text-xs font-mono text-purple-400 uppercase tracking-widest bg-purple-500/10 px-3 py-1 rounded-full border border-purple-500/20">
                <Cpu className="w-3.5 h-3.5" />
                Technical Stack
              </div>
              <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
                Skills &amp; Capabilities
              </h2>
              <p className="text-slate-400 text-sm sm:text-base">
                Organized categorized overview of programming languages, test automation tools, databases, web technologies, and core computer science fundamentals.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {SKILL_CATEGORIES.map((cat, idx) => {
                const Icon = cat.icon;
                return (
                  <div
                    key={idx}
                    className="p-6 rounded-2xl bg-slate-900/60 border border-slate-800 hover:border-slate-700 transition-all backdrop-blur-sm space-y-4"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-lg bg-slate-800 flex items-center justify-center text-blue-400 border border-slate-700">
                        <Icon className="w-4 h-4" />
                      </div>
                      <h3 className="text-base font-bold text-white tracking-tight">
                        {cat.category}
                      </h3>
                    </div>

                    <div className="flex flex-wrap gap-2 pt-2">
                      {cat.skills.map((skill) => (
                        <span
                          key={skill}
                          className="px-3 py-1.5 rounded-lg text-xs font-mono bg-slate-800/70 hover:bg-slate-800 text-slate-200 border border-slate-700/60 transition-colors"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* ========================================== */}
        {/* 8. FEATURED PROJECTS                       */}
        {/* ========================================== */}
        <section id="projects" className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-6">
            <div className="max-w-2xl space-y-2">
              <div className="inline-flex items-center gap-2 text-xs font-mono text-blue-400 uppercase tracking-widest bg-blue-500/10 px-3 py-1 rounded-full border border-blue-500/20">
                <Code2 className="w-3.5 h-3.5" />
                Engineering Portfolio
              </div>
              <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
                Featured Projects
              </h2>
              <p className="text-slate-400 text-sm sm:text-base">
                Practical engineering applications spanning AI-driven healthcare assistance, OCR document validation, and real-time distributed developer tooling.
              </p>
            </div>

            {/* Category Filter Pills */}
            <div className="flex flex-wrap gap-2 bg-slate-900/80 p-1.5 rounded-xl border border-slate-800 self-start md:self-auto">
              {["All", "AI", "Backend", "Automation", "Real-Time"].map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveFilter(cat)}
                  className={`px-3.5 py-1.5 rounded-lg text-xs font-medium transition-all ${
                    activeFilter === cat
                      ? "bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-sm"
                      : "text-slate-400 hover:text-slate-200 hover:bg-slate-800/60"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {filteredProjects.map((project) => (
              <div
                key={project.id}
                className="rounded-2xl bg-slate-900/70 border border-slate-800 hover:border-slate-700 transition-all duration-300 flex flex-col justify-between overflow-hidden group hover:shadow-xl hover:shadow-indigo-500/5 backdrop-blur-md"
              >
                {/* Project Header & Badge */}
                <div className="p-6 sm:p-7 space-y-4">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-mono px-2.5 py-1 rounded-md bg-blue-500/10 text-blue-400 border border-blue-500/20 font-semibold">
                      {project.badge}
                    </span>
                    <span className="text-[11px] font-mono text-slate-400">
                      {project.period}
                    </span>
                  </div>

                  <div>
                    <h3 className="text-2xl font-bold text-white group-hover:text-blue-400 transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-xs font-mono text-indigo-300 mt-1">
                      {project.subtitle}
                    </p>
                  </div>

                  <p className="text-sm text-slate-300 leading-relaxed">
                    {project.description}
                  </p>

                  {/* Highlights Bullet List */}
                  <div className="space-y-2 pt-2 border-t border-slate-800/80">
                    <div className="text-[11px] font-mono uppercase text-slate-400 tracking-wider">Key Features</div>
                    <ul className="space-y-1.5">
                      {project.features.map((feat, fIdx) => (
                        <li key={fIdx} className="text-xs text-slate-300 flex items-start gap-2">
                          <CheckCircle2 className="w-3.5 h-3.5 text-indigo-400 mt-0.5 shrink-0" />
                          <span className="leading-snug">{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Tech Stack & Action Links */}
                <div className="p-6 sm:p-7 pt-0 space-y-4">
                  <div className="flex flex-wrap gap-1.5 pt-4 border-t border-slate-800/80">
                    {project.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="text-[11px] font-mono px-2.5 py-1 rounded bg-slate-800/90 text-slate-300 border border-slate-700/60"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Dual Action Buttons: Primary Live Demo + Code Repository */}
                  <div className="pt-2 flex items-center gap-2.5">
                    {project.liveDemoUrl && (
                      <a
                        href={project.liveDemoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 inline-flex items-center justify-center gap-2 px-3.5 py-2.5 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white text-xs font-semibold shadow-md shadow-indigo-600/20 transition-all group/btn"
                        title={`Open live demo for ${project.title}`}
                      >
                        <Globe className="w-3.5 h-3.5 text-blue-200" />
                        <span>Live Demo</span>
                        <ArrowUpRight className="w-3.5 h-3.5 text-blue-200 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform" />
                      </a>
                    )}
                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white text-xs font-mono border border-slate-700 transition-colors shrink-0"
                        title={`View repository for ${project.title}`}
                      >
                        <Github className="w-3.5 h-3.5" />
                        <span className="hidden sm:inline">Code</span>
                      </a>
                    )}
                  </div>
                </div>

              </div>
            ))}
          </div>
        </section>

        {/* ========================================== */}
        {/* 9. ACHIEVEMENTS & RECOGNITION              */}
        {/* ========================================== */}
        <section id="achievements" className="py-20 bg-[#080c14] border-y border-slate-800/60">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mb-12 space-y-2">
              <div className="inline-flex items-center gap-2 text-xs font-mono text-amber-400 uppercase tracking-widest bg-amber-500/10 px-3 py-1 rounded-full border border-amber-500/20">
                <Award className="w-3.5 h-3.5" />
                Verified Milestones
              </div>
              <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
                Honors &amp; Certifications
              </h2>
              <p className="text-slate-400 text-sm sm:text-base">
                Verified achievements in competitive programming, hackathon competitions, and technical assessments.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {ACHIEVEMENTS_DATA.map((ach, idx) => {
                const Icon = ach.icon;
                return (
                  <div
                    key={idx}
                    className={`p-6 sm:p-7 rounded-2xl bg-gradient-to-b ${ach.accent} to-slate-900/90 border ${ach.border} backdrop-blur-md flex flex-col justify-between space-y-4`}
                  >
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <div className={`w-10 h-10 rounded-xl bg-slate-900/90 border ${ach.border} flex items-center justify-center ${ach.textAccent}`}>
                          <Icon className="w-5 h-5" />
                        </div>
                        <span className="text-xs font-mono text-slate-400 uppercase">
                          {ach.issuer}
                        </span>
                      </div>

                      <div>
                        <div className={`text-2xl font-extrabold tracking-tight ${ach.textAccent}`}>
                          {ach.highlight}
                        </div>
                        <h3 className="text-lg font-bold text-white mt-0.5">
                          {ach.title}
                        </h3>
                        <div className="text-xs font-mono text-slate-300 mt-1">
                          {ach.score}
                        </div>
                      </div>

                      <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                        {ach.description}
                      </p>
                    </div>

                    <div className="pt-4 border-t border-slate-800/80 flex items-center justify-between text-xs font-mono text-slate-400">
                      <span>Verified Record</span>
                      <Check className="w-4 h-4 text-emerald-400" />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* ========================================== */}
        {/* 10. EDUCATION SECTION                      */}
        {/* ========================================== */}
        <section id="education" className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-12 space-y-2">
            <div className="inline-flex items-center gap-2 text-xs font-mono text-blue-400 uppercase tracking-widest bg-blue-500/10 px-3 py-1 rounded-full border border-blue-500/20">
              <BookOpen className="w-3.5 h-3.5" />
              Academic History
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
              Education
            </h2>
            <p className="text-slate-400 text-sm sm:text-base">
              Formal computer science foundation and rigorous coursework in systems and algorithms.
            </p>
          </div>

          <div className="p-6 sm:p-8 rounded-2xl bg-slate-900/60 border border-slate-800 hover:border-slate-700 transition-all backdrop-blur-md">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
              
              <div className="md:col-span-8 space-y-2">
                <div className="flex flex-wrap items-center gap-3">
                  <h3 className="text-xl sm:text-2xl font-bold text-white">
                    {PERSONAL_INFO.college}
                  </h3>
                  <span className="text-xs font-mono px-2.5 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                    Graduation: {PERSONAL_INFO.graduation}
                  </span>
                </div>
                
                <div className="text-base text-indigo-300 font-medium">
                  {PERSONAL_INFO.degree}
                </div>
                
                <p className="text-xs sm:text-sm text-slate-400 leading-relaxed pt-1">
                  Enrolled September 2022 &bull; Expected Completion June 2026. Comprehensive coursework in Data Structures, Algorithms, Operating Systems, Computer Networks, DBMS, Object-Oriented Software Engineering, and Web Systems.
                </p>
              </div>

              <div className="md:col-span-4 flex flex-col items-start md:items-end justify-center p-4 rounded-xl bg-slate-800/40 border border-slate-700/60 space-y-1">
                <div className="text-xs font-mono text-slate-400 uppercase">Cumulative Grade</div>
                <div className="text-3xl sm:text-4xl font-extrabold text-white font-mono text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-indigo-300">
                  {PERSONAL_INFO.gpa}
                </div>
                <div className="text-xs text-slate-400 font-mono">B.Tech Computer Science</div>
              </div>

            </div>
          </div>
        </section>

        {/* ========================================== */}
        {/* 11. CONTACT SECTION                        */}
        {/* ========================================== */}
        <section id="contact" className="py-20 bg-gradient-to-b from-[#090D16] via-[#0b101c] to-[#070a12] border-t border-slate-800">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              
              <div className="lg:col-span-6 space-y-4">
                <div className="inline-flex items-center gap-2 text-xs font-mono text-emerald-400 uppercase tracking-widest bg-emerald-500/10 px-3 py-1 rounded-full border border-emerald-500/20">
                  <Mail className="w-3.5 h-3.5" />
                  Get In Touch
                </div>
                <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
                  Let's Build Something Reliable.
                </h2>
                <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
                  Interested in software engineering, backend systems, automation, or AI-powered applications? Let's connect. I'm actively open for engineering opportunities and collaboration.
                </p>

                <div className="pt-4 flex flex-wrap items-center gap-3">
                  {/* Primary Trigger for Email Modal */}
                  <button
                    type="button"
                    onClick={handleOpenEmailAction}
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white text-sm font-semibold shadow-lg shadow-indigo-600/20 transition-all cursor-pointer group"
                  >
                    <Mail className="w-4 h-4" />
                    <span>Send Me an Email</span>
                    <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </button>

                  <a
                    href={PERSONAL_INFO.resumeDirectDownload}
                    target="_blank"
                    rel="noopener noreferrer"
                    download="Saujanya_Das_Resume.pdf"
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-slate-800/90 hover:bg-slate-700 text-slate-200 hover:text-white border border-slate-700 text-sm font-medium transition-all"
                  >
                    <Download className="w-4 h-4 text-blue-400" />
                    <span>Download Resume</span>
                  </a>
                </div>
              </div>

              {/* Direct Contact Cards */}
              <div className="lg:col-span-6 space-y-4">
                
                {/* Interactive Clickable Email Card that opens Email Modal */}
                <div
                  onClick={handleOpenEmailAction}
                  className="p-5 rounded-2xl bg-slate-900/80 hover:bg-slate-850 border border-slate-800 hover:border-blue-500/50 flex items-center justify-between gap-4 transition-all group cursor-pointer shadow-md hover:shadow-blue-500/10"
                  title="Click to choose email client (Gmail, Outlook, Mail app)"
                >
                  <div className="flex items-center gap-4 overflow-hidden">
                    <div className="w-11 h-11 rounded-xl bg-blue-500/10 border border-blue-500/20 group-hover:bg-blue-500/20 flex items-center justify-center text-blue-400 shrink-0 transition-colors">
                      <Mail className="w-5 h-5" />
                    </div>
                    <div className="overflow-hidden">
                      <div className="text-xs font-mono text-slate-400 flex items-center gap-1.5">
                        <span>Direct Email</span>
                        <span className="text-[10px] text-blue-400 font-semibold px-1.5 py-0.2 rounded bg-blue-500/10 border border-blue-500/20">
                          Click to Send
                        </span>
                      </div>
                      <span className="text-sm sm:text-base font-semibold text-white group-hover:text-blue-400 transition-colors truncate block">
                        {PERSONAL_INFO.email}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={(e) => handleCopy(PERSONAL_INFO.email, 'email', e)}
                      className="p-2.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white border border-slate-700 transition-colors cursor-pointer"
                      title="Copy Email Address to clipboard"
                      aria-label="Copy Email Address"
                    >
                      {copiedEmail ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                    </button>
                    <div className="p-2.5 rounded-lg bg-blue-600/10 text-blue-400 group-hover:bg-blue-600 group-hover:text-white transition-all hidden sm:flex">
                      <ArrowUpRight className="w-4 h-4" />
                    </div>
                  </div>
                </div>

                {/* Phone Action Card */}
                <div className="p-5 rounded-2xl bg-slate-900/80 border border-slate-800 flex items-center justify-between gap-4">
                  <div className="flex items-center gap-4 overflow-hidden">
                    <div className="w-11 h-11 rounded-xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-400 shrink-0">
                      <Phone className="w-5 h-5" />
                    </div>
                    <div className="overflow-hidden">
                      <div className="text-xs font-mono text-slate-400">Direct Phone</div>
                      <a
                        href={`tel:${PERSONAL_INFO.phone}`}
                        className="text-sm sm:text-base font-semibold text-white hover:text-cyan-400 transition-colors truncate block font-mono"
                      >
                        {PERSONAL_INFO.phone}
                      </a>
                    </div>
                  </div>

                  <button
                    onClick={(e) => handleCopy(PERSONAL_INFO.phone, 'phone', e)}
                    className="p-2.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white border border-slate-700 transition-colors shrink-0 cursor-pointer"
                    title="Copy Phone Number"
                    aria-label="Copy Phone Number"
                  >
                    {copiedPhone ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                  </button>
                </div>

                {/* External Social Links */}
                <div className="grid grid-cols-2 gap-4 pt-1">
                  <a
                    href={PERSONAL_INFO.links.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-4 rounded-xl bg-slate-900/60 border border-slate-800 hover:border-slate-700 text-slate-300 hover:text-white text-xs font-mono flex items-center justify-between transition-colors"
                  >
                    <div className="flex items-center gap-2.5">
                      <Github className="w-4 h-4" />
                      <span>GitHub</span>
                    </div>
                    <ExternalLink className="w-3.5 h-3.5 text-slate-500" />
                  </a>

                  <a
                    href={PERSONAL_INFO.links.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-4 rounded-xl bg-slate-900/60 border border-slate-800 hover:border-slate-700 text-slate-300 hover:text-white text-xs font-mono flex items-center justify-between transition-colors"
                  >
                    <div className="flex items-center gap-2.5">
                      <Linkedin className="w-4 h-4 text-blue-400" />
                      <span>LinkedIn</span>
                    </div>
                    <ExternalLink className="w-3.5 h-3.5 text-slate-500" />
                  </a>
                </div>

              </div>

            </div>
          </div>
        </section>
      </main>

      {/* ========================================== */}
      {/* 12. FOOTER                                 */}
      {/* ========================================== */}
      <footer className="bg-[#05080e] border-t border-slate-800/80 py-12 text-slate-400 text-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-blue-600 to-indigo-600 flex items-center justify-center font-mono font-bold text-white text-xs">
                SD
              </div>
              <div>
                <div className="text-white font-semibold text-sm">{PERSONAL_INFO.name}</div>
                <div className="text-[11px] font-mono text-slate-400">Software Developer &bull; QA Automation &bull; AI</div>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-6">
              {navItems.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  className="hover:text-white transition-colors"
                >
                  {item.label}
                </a>
              ))}
            </div>

            <div className="flex items-center gap-3">
              <a
                href={PERSONAL_INFO.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-lg bg-slate-900 hover:bg-slate-800 text-slate-400 hover:text-white border border-slate-800"
                aria-label="GitHub"
              >
                <Github className="w-4 h-4" />
              </a>
              <a
                href={PERSONAL_INFO.links.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-lg bg-slate-900 hover:bg-slate-800 text-slate-400 hover:text-white border border-slate-800"
                aria-label="LinkedIn"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <button
                type="button"
                onClick={handleOpenEmailAction}
                className="p-2 rounded-lg bg-slate-900 hover:bg-slate-800 text-slate-400 hover:text-white border border-slate-800 cursor-pointer"
                aria-label="Email"
                title="Send Email"
              >
                <Mail className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="pt-6 border-t border-slate-900 flex flex-col sm:flex-row items-center justify-between gap-3 text-center sm:text-left">
            <p>&copy; 2026 {PERSONAL_INFO.name}. Built with code, curiosity, and a focus on reliable software.</p>
            <p className="font-mono text-[11px] text-slate-400">
              Validated Technical Portfolio &bull; West Bengal, India
            </p>
          </div>

        </div>
      </footer>

      {/* ========================================== */}
      {/* 13. RELIABLE EMAIL LAUNCH MODAL             */}
      {/* ========================================== */}
      {emailModalOpen && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fadeIn"
          onClick={() => setEmailModalOpen(false)}
        >
          <div 
            className="bg-[#0f172a] border border-slate-700/80 rounded-2xl w-full max-w-md p-6 sm:p-7 shadow-2xl space-y-6 relative"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="flex items-center justify-between border-b border-slate-800 pb-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-400">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white">Send an Email</h3>
                  <p className="text-xs text-slate-400">Choose how you would like to compose</p>
                </div>
              </div>
              <button
                onClick={() => setEmailModalOpen(false)}
                className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
                aria-label="Close modal"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Email Address Bar with Copy */}
            <div className="p-3.5 rounded-xl bg-slate-900/90 border border-slate-800 flex items-center justify-between gap-3">
              <div className="overflow-hidden">
                <span className="text-[10px] font-mono text-slate-400 uppercase block">Recipient</span>
                <span className="text-sm font-semibold text-white truncate block">
                  {PERSONAL_INFO.email}
                </span>
              </div>
              <button
                onClick={(e) => handleCopy(PERSONAL_INFO.email, 'email', e)}
                className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-mono text-slate-200 border border-slate-700 flex items-center gap-1.5 shrink-0 transition-colors"
              >
                {copiedEmail ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copiedEmail ? "Copied" : "Copy"}</span>
              </button>
            </div>

            {/* Compose Options (Guaranteed to work across every platform) */}
            <div className="space-y-2.5">
              {/* Option 1: Gmail Web Compose (Works 100% in any browser) */}
              <a
                href={PERSONAL_INFO.gmailComposeLink}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setEmailModalOpen(false)}
                className="w-full p-3.5 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-medium text-sm shadow-md flex items-center justify-between transition-all group"
              >
                <div className="flex items-center gap-3">
                  <Globe className="w-4 h-4 text-blue-200" />
                  <span>Open in Gmail (Browser)</span>
                </div>
                <ArrowUpRight className="w-4 h-4 text-blue-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </a>

              {/* Option 2: Outlook Web Compose */}
              <a
                href={PERSONAL_INFO.outlookComposeLink}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setEmailModalOpen(false)}
                className="w-full p-3.5 rounded-xl bg-slate-800/90 hover:bg-slate-750 text-slate-200 hover:text-white font-medium text-sm border border-slate-700/80 flex items-center justify-between transition-all group"
              >
                <div className="flex items-center gap-3">
                  <Mail className="w-4 h-4 text-cyan-400" />
                  <span>Open in Outlook (Browser)</span>
                </div>
                <ArrowUpRight className="w-4 h-4 text-slate-400 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </a>

              {/* Option 3: Default Native Email App */}
              <a
                href={PERSONAL_INFO.mailToLink}
                onClick={() => setEmailModalOpen(false)}
                className="w-full p-3.5 rounded-xl bg-slate-800/50 hover:bg-slate-800 text-slate-300 hover:text-white font-medium text-sm border border-slate-800 flex items-center justify-between transition-all"
              >
                <div className="flex items-center gap-3">
                  <Send className="w-4 h-4 text-indigo-400" />
                  <span>Open Default Email App (Desktop / Phone)</span>
                </div>
                <ExternalLink className="w-3.5 h-3.5 text-slate-400" />
              </a>
            </div>

            {/* Note */}
            <p className="text-[11px] text-center text-slate-400 pt-1">
              Includes pre-filled subject line and greeting template for quick messaging.
            </p>
          </div>
        </div>
      )}

    </div>
  );
}