import React, { useState, useEffect, useRef } from 'react';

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
  
  // Direct Webmail Compose URLs for zero-friction messaging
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
  { label: "B.Tech GPA", value: "8.5", sub: "/ 10 CGPA", tag: "Academics" },
  { label: "LeetCode Global", value: "Top 9.4%", sub: "Competitive rank", tag: "DSA & Problem Solving" },
  { label: "Contest Rating", value: "1767", sub: "LeetCode peak", tag: "Algorithms" },
  { label: "SparkHack JUEE", value: "1st Run.", sub: "ElderEase build", tag: "Hackathon" },
  { label: "Internship", value: "2026", sub: "Cognizant QA Automation", tag: "Industry" },
];

const FOCUS_AREAS = [
  {
    title: "Automation Engineering",
    description: "Automated testing, regression suites, Selenium WebDriver, TestNG, CI/CD pipeline integration, and reliable validation.",
    tags: ["Selenium", "TestNG", "STLC", "CI/CD", "Regression"]
  },
  {
    title: "Backend Development",
    description: "Robust REST APIs, secure token auth, database schema design, and high-performance server architectures.",
    tags: ["Java", "Spring Core", "Node.js", "MySQL", "WebSockets"]
  },
  {
    title: "AI-Powered Applications",
    description: "LLM APIs, prompt-driven engineering workflows, OCR document parsing, and fraud detection pipelines.",
    tags: ["OpenAI API", "OCR", "Context Workflows", "Structured JSON"]
  },
  {
    title: "Software Engineering",
    description: "Solid grounding in Data Structures & Algorithms, OOP principles, systematic debugging, and SDLC lifecycles.",
    tags: ["Java", "DSA", "OOP", "Debugging", "SDLC"]
  }
];

const SKILL_CATEGORIES = [
  {
    category: "Programming Languages",
    skills: ["Java (Primary)", "Python", "JavaScript", "C", "C++"]
  },
  {
    category: "Automation & Testing",
    skills: ["Selenium WebDriver", "TestNG", "Cucumber", "Regression Testing", "STLC", "Debugging"]
  },
  {
    category: "Backend & Web",
    skills: ["Node.js", "Express.js", "REST APIs", "JWT Auth", "Tailwind CSS", "React.js"]
  },
  {
    category: "Databases & Tools",
    skills: ["MySQL", "MongoDB", "SQL (Certified)", "Git", "GitHub", "Postman"]
  },
  {
    category: "Core Foundations",
    skills: ["Data Structures & Algorithms", "OOP", "Operating Systems", "DBMS", "Computer Networks"]
  }
];

const PROJECTS_DATA = [
  {
    id: "elderease",
    title: "ElderEase",
    subtitle: "AI-Powered Healthcare Assistant",
    period: "Jan 2025 – Mar 2025",
    badge: "SPARKHACK JUEE — 1st Runner-Up",
    categories: ["AI", "Backend"],
    description: "Intelligent healthcare assistant built to support elderly care through context-aware dialogue, personalized health queries, automated medication reminders, and emergency dispatch alerts.",
    features: [
      "LLM conversational engine for natural medical inquiries",
      "Personalized medication timetable tracking & reminders",
      "Emergency contact alert trigger integrated with Twilio",
      "Secure backend with JWT token generation and encrypted records"
    ],
    techStack: ["Java", "Node.js", "OpenAI API", "Twilio", "MongoDB", "JWT Auth"],
    githubUrl: "https://github.com/Mayukh0108/ElderEase",
    liveDemoUrl: "https://poetic-salmiakki-6e36ca.netlify.app/"
  },
  {
    id: "authentech",
    title: "AuthenTech",
    subtitle: "AI & OCR Document Verification System",
    period: "September 2025",
    badge: "Built in 48-Hour Hackathon",
    categories: ["AI", "Backend", "Automation"],
    description: "Automated document validation platform integrating Optical Character Recognition (OCR) and LLM-driven anomaly detection to instantly extract structured identity data and spot forged documentation.",
    features: [
      "High accuracy OCR extraction layer separating text & vectors",
      "LLM anomaly checking comparing field formats with official standards",
      "Fraud alerts for mismatched typography, altered dates, or duplicates",
      "Scalable REST endpoints built for sub-second enterprise verification"
    ],
    techStack: ["Python", "OCR Engine", "OpenAI API", "Express.js", "MySQL", "Postman"],
    githubUrl: "https://github.com/Mayukh0108/HackOdhisha-TeamFB",
    liveDemoUrl: "https://hack-odhisha-team-fb.vercel.app/"
  },
  {
    id: "devsync",
    title: "DevSync",
    subtitle: "Real-Time Collaborative Code Editor & Compiler",
    period: "Sep 2024 – Oct 2024",
    badge: "Real-Time Distributed System",
    categories: ["Backend", "Real-Time"],
    description: "Collaborative coding workspace with multi-user presence synchronization, operational transformation concepts, and instantaneous code execution via a containerized backend execution engine.",
    features: [
      "WebSocket channels with low-latency operational synchronization",
      "Real-time multi-cursor visualization showing peer keystrokes",
      "Sandboxed code execution engine supporting multiple languages",
      "Scalable backend architecture with room state preservation"
    ],
    techStack: ["WebSockets", "Node.js", "React.js", "Docker API", "Express.js", "REST APIs"],
    githubUrl: "https://github.com/Saujanya77/DevSync",
    liveDemoUrl: "https://devsync-frontend-peh8.onrender.com/"
  }
];

const GithubIcon = ({ className = "w-4 h-4" }) => (
  <svg viewBox="0 0 24 24" width="24" height="24" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

const LinkedinIcon = ({ className = "w-4 h-4" }) => (
  <svg viewBox="0 0 24 24" width="24" height="24" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect width="4" height="12" x="2" y="9" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

export default function App() {
  const [isDark, setIsDark] = useState(false);
  const [activeSection, setActiveSection] = useState("hero");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [emailModalOpen, setEmailModalOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState(null);
  const [projectFilter, setProjectFilter] = useState("All");
  const [copiedKey, setCopiedKey] = useState(null);
  
  // Continuous SVG path interactive coordinates
  const [scrollProgress, setScrollProgress] = useState(0);
  const [travelerPos, setTravelerPos] = useState({ x: 680, y: 240 });
  const journeyPathRef = useRef(null);
  const pathTotalLengthRef = useRef(0);

  // Cognizant TestNG interactive runner states
  const [testLogs, setTestLogs] = useState([
    { type: 'info', text: '[INFO] Scanning for TestNG suites in com.cognizant.qa...' },
    { type: 'test', text: '[TEST] Suite: EnterpriseRegressionSuite.xml' },
    { type: 'log', text: '> Initializing ChromeDriver (headless=true)... [SUCCESS]' },
    { type: 'log', text: '> Executing test_userAuthenticationWorkflow()... [PASSED in 340ms]' },
    { type: 'log', text: '> Executing test_apiDataConsistencyCheck()... [PASSED in 210ms]' },
    { type: 'log', text: '> Executing test_enterpriseRegressionValidation()... [PASSED in 490ms]' }
  ]);
  const [isTesting, setIsTesting] = useState(false);

  useEffect(() => {
    const savedTheme = localStorage.getItem('portfolio_theme');
    const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
    const shouldBeDark = savedTheme ? savedTheme === 'dark' : prefersDark;
    
    setIsDark(shouldBeDark);
    if (shouldBeDark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, []);

  const toggleTheme = () => {
    setIsDark(prev => {
      const next = !prev;
      if (next) {
        document.documentElement.classList.add('dark');
        localStorage.setItem('portfolio_theme', 'dark');
      } else {
        document.documentElement.classList.remove('dark');
        localStorage.setItem('portfolio_theme', 'light');
      }
      return next;
    });
  };

  useEffect(() => {
    if (journeyPathRef.current) {
      try {
        const length = journeyPathRef.current.getTotalLength();
        pathTotalLengthRef.current = length;
      } catch (err) {
        console.warn('SVG path calculation:', err);
      }
    }

    const handleScroll = () => {
      const totalScroll = document.documentElement.scrollHeight - window.innerHeight;
      const currentScroll = window.scrollY;
      const progress = totalScroll > 0 ? Math.min(Math.max(currentScroll / totalScroll, 0), 1) : 0;
      setScrollProgress(progress);

      // Interpolate traveler coordinates along SVG path
      if (journeyPathRef.current && pathTotalLengthRef.current > 0) {
        try {
          const pt = journeyPathRef.current.getPointAtLength(progress * pathTotalLengthRef.current);
          if (pt) {
            setTravelerPos({ x: pt.x, y: pt.y });
          }
        } catch (e) {
          // ignore layout transition errors
        }
      }

      // Update active nav section based on scroll offset
      const sections = ["hero", "about", "experience", "skills", "projects", "achievements", "education", "contact"];
      const scrollPos = currentScroll + 240;
      for (const id of sections) {
        const el = document.getElementById(id);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPos >= top && scrollPos < top + height) {
            setActiveSection(id);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleCopy = (text, key) => {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text);
    } else {
      const ta = document.createElement('textarea');
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
    }
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 2000);
  };

  const handleRerunTests = () => {
    if (isTesting) return;
    setIsTesting(true);
    setTestLogs([{ type: 'info', text: '[EXEC] Initializing re-run of Selenium TestNG Suite...' }]);

    setTimeout(() => {
      setTestLogs(prev => [...prev, { type: 'log', text: '> Spawning Chrome headless instances...' }]);
    }, 350);

    setTimeout(() => {
      setTestLogs(prev => [...prev, { type: 'log', text: '> Running auth & STLC test validations... [PASSED in 280ms]' }]);
    }, 750);

    setTimeout(() => {
      setTestLogs(prev => [
        ...prev,
        { type: 'log', text: '> Verifying enterprise regression consistency... [PASSED in 310ms]' },
        { type: 'success', text: '> 18/18 Tests Passed in 690ms. Zero regression faults detected.' }
      ]);
      setIsTesting(false);
    }, 1200);
  };

  const filteredProjects = projectFilter === "All"
    ? PROJECTS_DATA
    : PROJECTS_DATA.filter(p => p.categories.includes(projectFilter));

  const navItems = [
    { label: "Home", href: "#hero" },
    { label: "About", href: "#about" },
    { label: "Experience", href: "#experience" },
    { label: "Toolbox", href: "#skills" },
    { label: "Projects", href: "#projects" },
    { label: "Wins", href: "#achievements" },
    { label: "Contact", href: "#contact" }
  ];

  return (
    <div className={`min-h-screen font-sans antialiased relative transition-colors duration-300 ${
      isDark ? 'bg-[#0A0D14] text-slate-100 selection:bg-pink-500 selection:text-white' : 'bg-[#FAF8F5] text-[#18181B] selection:bg-pink-200 selection:text-pink-900'
    }`}>

      {/* Subtle Dot Grid Paper Texture */}
      <div 
        className="fixed inset-0 pointer-events-none z-0 opacity-40 dark:opacity-20"
        style={{
          backgroundImage: `radial-gradient(${isDark ? '#475569' : '#CBD5E1'} 1px, transparent 1px)`,
          backgroundSize: '24px 24px'
        }}
      />

      {/* ========================================== */}
      {/* CONTINUOUS SVG SCROLL PATH & TRAVELER ORB  */}
      {/* ========================================== */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none z-10 overflow-hidden">
        <svg
          className="w-full h-full overflow-visible"
          preserveAspectRatio="none"
          viewBox="0 0 1000 6800"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <linearGradient id="journeyGlowGradient" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#EC4899" />
              <stop offset="25%" stopColor="#A855F7" />
              <stop offset="50%" stopColor="#6366F1" />
              <stop offset="75%" stopColor="#EC4899" />
              <stop offset="100%" stopColor="#8B5CF6" />
            </linearGradient>

            <filter id="orbShadow" x="-30%" y="-30%" width="160%" height="160%">
              <feDropShadow dx="0" dy="4" stdDeviation="6" floodColor="#EC4899" floodOpacity="0.35"/>
            </filter>
          </defs>

          {/* Background Guide Line */}
          <path
            d="M 680,240 C 850,380 920,620 780,820 C 640,1020 220,1080 180,1350 C 140,1620 520,1720 720,1920 C 920,2120 850,2450 620,2650 C 390,2850 180,2950 250,3280 C 320,3610 820,3700 800,4050 C 780,4400 240,4550 250,4900 C 260,5250 820,5350 780,5700 C 740,6050 480,6200 500,6600"
            stroke={isDark ? "#1E1B4B" : "#FCE7F3"}
            strokeWidth="10"
            strokeLinecap="round"
            fill="none"
            opacity={isDark ? 0.35 : 0.6}
          />

          {/* Animated Dashed Shadow Trail */}
          <path
            d="M 680,240 C 850,380 920,620 780,820 C 640,1020 220,1080 180,1350 C 140,1620 520,1720 720,1920 C 920,2120 850,2450 620,2650 C 390,2850 180,2950 250,3280 C 320,3610 820,3700 800,4050 C 780,4400 240,4550 250,4900 C 260,5250 820,5350 780,5700 C 740,6050 480,6200 500,6600"
            stroke="#94A3B8"
            strokeWidth="2"
            strokeDasharray="8 8"
            fill="none"
            opacity="0.3"
          />

          {/* Active Drawing Path */}
          <path
            ref={journeyPathRef}
            d="M 680,240 C 850,380 920,620 780,820 C 640,1020 220,1080 180,1350 C 140,1620 520,1720 720,1920 C 920,2120 850,2450 620,2650 C 390,2850 180,2950 250,3280 C 320,3610 820,3700 800,4050 C 780,4400 240,4550 250,4900 C 260,5250 820,5350 780,5700 C 740,6050 480,6200 500,6600"
            stroke="url(#journeyGlowGradient)"
            strokeWidth="5"
            strokeLinecap="round"
            fill="none"
            style={{
              strokeDasharray: pathTotalLengthRef.current || 7000,
              strokeDashoffset: (pathTotalLengthRef.current || 7000) * (1 - scrollProgress),
              transition: 'stroke-dashoffset 80ms linear'
            }}
          />

          {/* Traveling Avatar / Character Marker */}
          <g
            filter="url(#orbShadow)"
            transform={`translate(${travelerPos.x}, ${travelerPos.y})`}
            style={{ transition: 'transform 80ms ease-out' }}
          >
            <circle cx="0" cy="0" r="16" fill={isDark ? "#0F172A" : "#FFFFFF"} stroke="#EC4899" strokeWidth="3.5" />
            <circle cx="0" cy="0" r="7" fill="#8B5CF6" />
            <circle cx="2" cy="-2" r="2.5" fill="#FFFFFF" opacity="0.85" />
          </g>
        </svg>
      </div>

      {}
      <header className="fixed top-0 left-0 right-0 z-50 px-4 sm:px-8 py-3.5 transition-all duration-300">
        <div className={`max-w-6xl mx-auto flex items-center justify-between backdrop-blur-md rounded-full px-5 py-2.5 border shadow-sm transition-colors ${
          isDark 
            ? 'bg-slate-900/85 border-slate-800 shadow-black/40' 
            : 'bg-white/85 border-pink-100/90 shadow-slate-200/50'
        }`}>
          {/* Logo Branding */}
          <a href="#hero" className="flex items-center gap-2.5 group">
            <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-pink-500 to-purple-600 flex items-center justify-center text-white font-mono font-bold text-sm shadow-sm group-hover:scale-105 transition-transform">
              SD
            </div>
            <div className="flex flex-col">
              <span className="font-bold tracking-tight text-sm leading-tight">Saujanya Das</span>
              <span className="text-[10px] font-mono text-pink-600 dark:text-pink-400 font-semibold">Engineer • QA • AI</span>
            </div>
          </a>

          {/* Desktop Nav Links */}
          <nav className="hidden md:flex items-center gap-1 text-xs font-semibold tracking-wide">
            {navItems.map((item) => {
              const isActive = activeSection === item.href.replace('#', '');
              return (
                <a
                  key={item.label}
                  href={item.href}
                  className={`px-3 py-1.5 rounded-full transition-all ${
                    isActive
                      ? 'bg-pink-600 text-white shadow-sm'
                      : isDark
                        ? 'text-slate-400 hover:text-white hover:bg-slate-800'
                        : 'text-slate-600 hover:text-slate-900 hover:bg-pink-50'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          {/* Actions & Theme Switcher */}
          <div className="flex items-center gap-2">
            <button
              onClick={toggleTheme}
              aria-label="Toggle theme mode"
              className={`w-8 h-8 rounded-full flex items-center justify-center border transition-all hover:scale-105 active:scale-95 ${
                isDark 
                  ? 'border-slate-700 bg-slate-800 text-amber-300' 
                  : 'border-pink-200 bg-pink-50 text-purple-600'
              }`}
            >
              {isDark ? '☀️' : '🌙'}
            </button>

            <a
              href={PERSONAL_INFO.resumeDirectDownload}
              target="_blank"
              rel="noopener noreferrer"
              download="Saujanya_Das_Resume.pdf"
              className="hidden lg:inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 border border-slate-200 dark:border-slate-700 transition-all"
            >
              <span>📄 Resume</span>
            </a>

            <button
              onClick={() => setEmailModalOpen(true)}
              className="hidden sm:inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-slate-900 dark:bg-pink-600 hover:bg-pink-600 dark:hover:bg-pink-500 text-white text-xs font-medium transition-all shadow-sm hover:scale-105"
            >
              <span>Let's Talk</span>
              <span>→</span>
            </button>

            <button
              onClick={() => setMobileMenuOpen(prev => !prev)}
              aria-label="Toggle navigation"
              className="md:hidden p-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-xs"
            >
              {mobileMenuOpen ? '✕' : '☰'}
            </button>
          </div>
        </div>

        {/* Scroll Progress Bar */}
        <div className="max-w-6xl mx-auto px-6 mt-1.5">
          <div className="w-full h-1 bg-pink-100/40 dark:bg-slate-800 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500 transition-all duration-75"
              style={{ width: `${scrollProgress * 100}%` }}
            />
          </div>
        </div>

        {/* Mobile Dropdown Drawer */}
        {mobileMenuOpen && (
          <div className="md:hidden max-w-sm mx-auto mt-2 bg-white/95 dark:bg-slate-900/95 backdrop-blur-xl border border-pink-100 dark:border-slate-800 rounded-2xl p-4 shadow-xl flex flex-col gap-2 text-sm font-semibold">
            {navItems.map(item => (
              <a
                key={item.label}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="p-2 rounded-lg hover:bg-pink-50 dark:hover:bg-slate-800 transition-colors"
              >
                {item.label}
              </a>
            ))}
            <div className="pt-2 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
              <a
                href={PERSONAL_INFO.resumeDirectDownload}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs font-mono text-pink-600 font-bold"
              >
                Download Resume PDF
              </a>
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  setEmailModalOpen(true);
                }}
                className="text-xs px-3 py-1 rounded-full bg-pink-600 text-white"
              >
                Direct Connect
              </button>
            </div>
          </div>
        )}
      </header>

      {}
      <main className="relative z-20">
        <section id="hero" className="min-h-screen pt-28 pb-16 flex items-center px-4 sm:px-8 max-w-6xl mx-auto relative overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center w-full">
            
            {/* Left Column: Bio & Value Proposition */}
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-pink-100/80 dark:bg-pink-950/60 border border-pink-200 dark:border-pink-900/80 text-pink-700 dark:text-pink-300 text-xs font-mono font-medium">
                <span className="w-2 h-2 rounded-full bg-pink-500 animate-ping"></span>
                <span>OPEN TO BACKEND &amp; QA AUTOMATION ROLES</span>
              </div>

              <div className="space-y-2">
                <p className="font-mono text-sm tracking-widest text-pink-600 dark:text-pink-400 font-semibold uppercase">Hello World,</p>
                <h1 className="text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-tight leading-[1.08]">
                  HEY, I’M <br/>
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-500 via-purple-600 to-indigo-600">
                    SAUJANYA.
                  </span>
                </h1>
                <h2 className="text-xl sm:text-2xl font-serif italic text-slate-600 dark:text-slate-300 mt-2">
                  I build things that work behind the scenes.
                </h2>
              </div>

              <p className="text-slate-600 dark:text-slate-300 text-base sm:text-lg leading-relaxed max-w-xl font-normal">
                Software engineer passionate about robust backend architectures, distributed REST APIs, automated testing frameworks, and building practical AI-powered digital products.
              </p>

              {/* Badges */}
              <div className="flex flex-wrap gap-2 pt-1 font-mono text-xs">
                <span className="px-2.5 py-1 rounded-md bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-sm flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-emerald-500"></span> West Bengal, India
                </span>
                <span className="px-2.5 py-1 rounded-md bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-sm">☕ Java</span>
                <span className="px-2.5 py-1 rounded-md bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-sm">⚡ QA Automation</span>
                <span className="px-2.5 py-1 rounded-md bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-sm">🤖 AI &amp; LLMs</span>
              </div>

              {/* CTAs */}
              <div className="flex flex-wrap items-center gap-4 pt-3">
                <a
                  href="#projects"
                  className="px-6 py-3 rounded-full bg-slate-900 dark:bg-pink-600 text-white font-semibold text-sm hover:bg-pink-600 dark:hover:bg-pink-500 transition-all shadow-md hover:-translate-y-0.5 flex items-center gap-2"
                >
                  <span>EXPLORE MY WORK</span>
                  <span>↓</span>
                </a>
                <a
                  href={PERSONAL_INFO.resumeDirectDownload}
                  target="_blank"
                  rel="noopener noreferrer"
                  download="Saujanya_Das_Resume.pdf"
                  className="px-6 py-3 rounded-full bg-white dark:bg-slate-800 border border-pink-200 dark:border-slate-700 text-slate-800 dark:text-slate-100 font-semibold text-sm hover:border-pink-400 transition-all shadow-sm hover:-translate-y-0.5 flex items-center gap-2"
                >
                  <span>Download Resume</span>
                  <span>↗</span>
                </a>
              </div>

              {/* Micro Highlight */}
              <div className="pt-2 flex items-center gap-4 text-xs text-slate-500 dark:text-slate-400">
                <div className="flex items-center gap-1 text-amber-600 dark:text-amber-400 font-medium">
                  <span>★</span>
                  <span>1st Runner-Up @ SPARKHACK JUEE</span>
                </div>
                <span className="w-1 h-1 rounded-full bg-slate-300 dark:bg-slate-600"></span>
                <span className="font-mono">Top 9.4% LeetCode</span>
              </div>
            </div>

            {/* Right Column: Code Terminal Scene */}
            <div className="lg:col-span-5 relative flex justify-center items-center">
              <div className="w-full max-w-md bg-gradient-to-b from-white/90 to-pink-50/50 dark:from-slate-900/90 dark:to-slate-800/80 backdrop-blur-sm border border-pink-100 dark:border-slate-700 rounded-3xl p-6 shadow-xl relative">
                
                {/* Floating terminal badges */}
                <div className="absolute -top-3 -left-3 bg-slate-900 text-white font-mono text-[11px] px-3 py-1.5 rounded-lg shadow-lg flex items-center gap-2 border border-slate-700">
                  <span className="w-2 h-2 rounded-full bg-rose-500"></span>
                  <span className="text-pink-300">API</span> <span className="text-emerald-400">200 OK</span>
                </div>

                <div className="absolute -bottom-3 -right-3 bg-white dark:bg-slate-800 font-mono text-[11px] px-3 py-1.5 rounded-lg shadow-md border border-purple-100 dark:border-purple-900 text-purple-700 dark:text-purple-300 flex items-center gap-1.5">
                  <span className="font-bold">&lt;/&gt;</span>
                  <span>Java 21 • Selenium • Spring</span>
                </div>

                {/* Vector Scene Illustration */}
                <div className="w-full flex justify-center py-4">
                  <svg className="w-64 h-64 sm:w-72 sm:h-72 select-none" viewBox="0 0 320 320" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <rect x="40" y="240" width="240" height="12" rx="6" fill="#CBD5E1"/>
                    <rect x="60" y="252" width="10" height="40" rx="3" fill="#94A3B8"/>
                    <rect x="250" y="252" width="10" height="40" rx="3" fill="#94A3B8"/>
                    <rect x="225" y="215" width="22" height="25" rx="4" fill="#F43F5E"/>
                    <path d="M247 222 C253 222 254 233 247 235" stroke="#F43F5E" strokeWidth="2.5" strokeLinecap="round"/>
                    
                    <rect x="90" y="160" width="140" height="80" rx="6" fill="#1E293B"/>
                    <rect x="98" y="168" width="124" height="64" rx="3" fill="#0F172A"/>
                    <text x="105" y="184" fill="#38BDF8" fontSize="7" fontFamily="monospace">public class Engineer &#123;</text>
                    <text x="112" y="196" fill="#A78BFA" fontSize="7" fontFamily="monospace">@Autowired Service;</text>
                    <text x="112" y="208" fill="#34D399" fontSize="7" fontFamily="monospace">void shipCode() &#123; ... &#125;</text>
                    <text x="105" y="220" fill="#38BDF8" fontSize="7" fontFamily="monospace">&#125;</text>
                    
                    <circle cx="160" cy="115" r="32" fill="#FFE4D6"/>
                    <path d="M130 112 C130 85 190 85 190 112 C184 100 170 95 160 96 C150 96 136 102 130 112 Z" fill="#1E293B"/>
                    <rect x="142" y="112" width="14" height="11" rx="3" stroke="#0F172A" strokeWidth="2" fill="none"/>
                    <rect x="164" y="112" width="14" height="11" rx="3" stroke="#0F172A" strokeWidth="2" fill="none"/>
                    <line x1="156" y1="117" x2="164" y2="117" stroke="#0F172A" strokeWidth="2"/>
                    <path d="M130 147 C140 143 180 143 190 147 L206 200 L114 200 Z" fill="#EC4899"/>
                  </svg>
                </div>

                {/* Micro Terminal Output */}
                <div className="bg-slate-950 rounded-xl p-3 text-slate-300 font-mono text-xs shadow-inner">
                  <div className="flex items-center gap-1.5 pb-2 border-b border-slate-800">
                    <span className="w-2 h-2 rounded-full bg-rose-500"></span>
                    <span className="w-2 h-2 rounded-full bg-amber-500"></span>
                    <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
                    <span className="text-[10px] text-slate-500 pl-2">saujanya@dev: ~/portfolio</span>
                  </div>
                  <p className="pt-2 text-pink-400 font-semibold">$ ./launch_portfolio.sh</p>
                  <p className="text-emerald-400 text-[11px]">&gt; Continuous scroll path ready. [100% OK]</p>
                  <p className="text-slate-400 text-[11px]">&gt; Cognizant QA suites compiled.</p>
                </div>

              </div>
            </div>

          </div>
        </section>

        {}
        <section className="py-6 px-4 sm:px-8 max-w-6xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-5 gap-3 sm:gap-4">
            {STATS_DATA.map((item, idx) => (
              <div
                key={idx}
                className="p-4 rounded-2xl bg-white/90 dark:bg-slate-900/80 border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col justify-between"
              >
                <div className="text-[10px] font-mono uppercase tracking-wider text-slate-400 mb-1">
                  {item.tag}
                </div>
                <div>
                  <div className="text-2xl sm:text-3xl font-extrabold font-mono text-pink-600 dark:text-pink-400">
                    {item.value}
                  </div>
                  <div className="text-xs font-semibold mt-0.5">{item.label}</div>
                  <div className="text-[11px] text-slate-500 dark:text-slate-400">{item.sub}</div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {}
        <section id="about" className="py-24 px-4 sm:px-8 max-w-6xl mx-auto relative">
          <div className="mb-12">
            <div className="inline-flex items-center gap-2 font-mono text-xs text-pink-600 dark:text-pink-400 font-semibold uppercase tracking-wider mb-2">
              <span>01 // THE ARCHITECTURE OF A BUILDER</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight">
              MORE THAN JUST CODE.
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6 space-y-6">
              <div className="bg-white/90 dark:bg-slate-900/80 backdrop-blur-sm border border-pink-100 dark:border-slate-800 rounded-3xl p-6 sm:p-8 shadow-sm">
                <div className="w-10 h-10 rounded-2xl bg-pink-100 dark:bg-pink-950/60 text-pink-600 dark:text-pink-400 flex items-center justify-center font-mono font-bold text-sm mb-3">
                  01
                </div>
                <h3 className="text-xl font-bold mb-2">Understanding Beneath The Surface</h3>
                <p className="text-slate-600 dark:text-slate-300 text-sm sm:text-base leading-relaxed">
                  I'm Saujanya, a software engineer who enjoys understanding how things work beneath the surface. From designing backend systems and APIs to automating application testing and experimenting with AI-powered solutions, I enjoy turning complex problems into practical applications.
                </p>
              </div>

              <div className="bg-white/90 dark:bg-slate-900/80 backdrop-blur-sm border border-purple-100 dark:border-slate-800 rounded-3xl p-6 sm:p-8 shadow-sm">
                <div className="w-10 h-10 rounded-2xl bg-purple-100 dark:bg-purple-950/60 text-purple-600 dark:text-purple-400 flex items-center justify-center font-mono font-bold text-sm mb-3">
                  02
                </div>
                <h3 className="text-xl font-bold mb-2">Thoughtful Engineering &amp; Quality</h3>
                <p className="text-slate-600 dark:text-slate-300 text-sm sm:text-base leading-relaxed">
                  My interests span backend engineering, software quality, distributed communication, problem-solving, and emerging AI technologies. I believe great software is built through thoughtful architecture, continuous learning, and attention to detail.
                </p>
              </div>
            </div>

            {/* Backend Circuit Flow */}
            <div className="lg:col-span-6 bg-gradient-to-br from-white via-pink-50/30 to-purple-50/40 dark:from-slate-900 dark:via-slate-900/90 dark:to-slate-800/80 border border-pink-100 dark:border-slate-800 rounded-3xl p-6 sm:p-8 shadow-sm">
              <div className="flex items-center justify-between pb-3 border-b border-pink-100 dark:border-slate-800 mb-4">
                <span className="text-xs font-mono font-semibold uppercase tracking-wider text-slate-500">
                  Backend Systems Flow
                </span>
                <span className="text-xs font-mono text-purple-600 dark:text-purple-400 bg-purple-50 dark:bg-purple-950/50 px-2 py-0.5 rounded-full border border-purple-200 dark:border-purple-800">
                  Live Pipeline
                </span>
              </div>

              <div className="space-y-3 font-mono text-xs">
                <div className="p-3 bg-white dark:bg-slate-800/90 rounded-xl border border-slate-200 dark:border-slate-700 flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <span className="w-7 h-7 rounded bg-pink-100 dark:bg-pink-950/60 text-pink-600 flex items-center justify-center font-bold">HTTP</span>
                    <div>
                      <div className="font-bold text-slate-800 dark:text-slate-200">REST API Request &amp; JWT Auth</div>
                      <div className="text-[10px] text-slate-400">POST /api/v1/auth/verify</div>
                    </div>
                  </div>
                  <span className="text-pink-500 font-bold">200 OK</span>
                </div>

                <div className="p-3 bg-white dark:bg-slate-800/90 rounded-xl border border-slate-200 dark:border-slate-700 flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <span className="w-7 h-7 rounded bg-purple-100 dark:bg-purple-950/60 text-purple-600 flex items-center justify-center font-bold">JAVA</span>
                    <div>
                      <div className="font-bold text-slate-800 dark:text-slate-200">Java / Node Engine</div>
                      <div className="text-[10px] text-slate-400">Business logic validation</div>
                    </div>
                  </div>
                  <span className="text-purple-500 font-bold">Processing</span>
                </div>

                <div className="p-3 bg-white dark:bg-slate-800/90 rounded-xl border border-slate-200 dark:border-slate-700 flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <span className="w-7 h-7 rounded bg-indigo-100 dark:bg-indigo-950/60 text-indigo-600 flex items-center justify-center font-bold">SQL</span>
                    <div>
                      <div className="font-bold text-slate-800 dark:text-slate-200">Persistence (MySQL &amp; Mongo)</div>
                      <div className="text-[10px] text-slate-400">ACID compliance &amp; indexing</div>
                    </div>
                  </div>
                  <span className="text-indigo-500 font-bold">Indexed</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {}
        <section id="experience" className="py-24 px-4 sm:px-8 max-w-6xl mx-auto relative">
          <div className="mb-12">
            <div className="inline-flex items-center gap-2 font-mono text-xs text-pink-600 dark:text-pink-400 font-semibold uppercase tracking-wider mb-2">
              <span>02 // PROFESSIONAL INDUSTRY IMPACT</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight">
              COGNIZANT EXPERIENCE.
            </h2>
          </div>

          <div className="bg-white/95 dark:bg-slate-900/90 backdrop-blur-md border border-pink-100 dark:border-slate-800 rounded-3xl p-6 sm:p-10 shadow-sm">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              
              {/* Role Overview */}
              <div className="lg:col-span-5 space-y-4">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-blue-600 to-indigo-600 text-white flex items-center justify-center font-bold text-xl shadow-md">
                    C
                  </div>
                  <div>
                    <h3 className="text-2xl font-extrabold">Cognizant</h3>
                    <p className="text-sm font-semibold text-pink-600 dark:text-pink-400">QA Automation Intern</p>
                  </div>
                </div>

                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-mono text-xs">
                  <span>📅 February 2026 – June 2026</span>
                </div>

                <p className="text-slate-600 dark:text-slate-300 text-sm sm:text-base leading-relaxed">
                  Worked on enterprise-scale web applications to ensure exceptional software reliability, performance, and validation through cutting-edge test automation architectures.
                </p>

                <ul className="space-y-2.5 pt-1 text-sm text-slate-600 dark:text-slate-300">
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-pink-500 mt-2 shrink-0"></span>
                    <span>Developed automated testing solutions using <strong>Java</strong> and <strong>Selenium WebDriver</strong>.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-purple-500 mt-2 shrink-0"></span>
                    <span>Built reusable test frameworks with <strong>TestNG</strong> for regression testing efficiency.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-indigo-500 mt-2 shrink-0"></span>
                    <span>Applied <strong>STLC</strong>, CI/CD execution pipelines, and enterprise validation standards.</span>
                  </li>
                </ul>
              </div>

              {/* Interactive TestNG Simulator */}
              <div className="lg:col-span-7 bg-slate-950 rounded-2xl p-5 sm:p-6 text-slate-200 font-mono shadow-xl border border-slate-800">
                <div className="flex items-center justify-between pb-3 border-b border-slate-800 text-xs">
                  <div className="flex items-center gap-2">
                    <span className="w-3 h-3 rounded-full bg-rose-500"></span>
                    <span className="w-3 h-3 rounded-full bg-amber-500"></span>
                    <span className="w-3 h-3 rounded-full bg-emerald-500"></span>
                    <span className="text-slate-400 font-semibold pl-2">TestNG Runner — Selenium Suite</span>
                  </div>
                  <button
                    onClick={handleRerunTests}
                    disabled={isTesting}
                    className="px-2.5 py-1 rounded bg-pink-600 hover:bg-pink-500 disabled:opacity-50 text-white font-mono text-[11px] transition-colors"
                  >
                    {isTesting ? '▶ Running Suite...' : '▶ Re-run Suite'}
                  </button>
                </div>

                <div className="grid grid-cols-4 gap-2 my-4 text-center text-[10px] sm:text-[11px]">
                  <div className="p-2 rounded bg-slate-900 border border-slate-800">
                    <div className="text-slate-400">Stage 01</div>
                    <div className="font-bold text-sky-400">Java Code</div>
                  </div>
                  <div className="p-2 rounded bg-slate-900 border border-slate-800">
                    <div className="text-slate-400">Stage 02</div>
                    <div className="font-bold text-amber-400">Selenium</div>
                  </div>
                  <div className="p-2 rounded bg-slate-900 border border-slate-800">
                    <div className="text-slate-400">Stage 03</div>
                    <div className="font-bold text-purple-400">TestNG</div>
                  </div>
                  <div className="p-2 rounded bg-slate-900 border border-slate-800">
                    <div className="text-slate-400">Stage 04</div>
                    <div className="font-bold text-emerald-400">Pass: 100%</div>
                  </div>
                </div>

                <div className="space-y-1.5 text-xs text-slate-300 bg-slate-900/90 p-3.5 rounded-lg border border-slate-800 max-h-48 overflow-y-auto">
                  {testLogs.map((log, lIdx) => (
                    <p
                      key={lIdx}
                      className={
                        log.type === 'info'
                          ? 'text-slate-400'
                          : log.type === 'test'
                            ? 'text-pink-400 font-semibold'
                            : log.type === 'success'
                              ? 'text-emerald-400 font-bold pt-1'
                              : 'text-slate-300'
                      }
                    >
                      {log.text}
                    </p>
                  ))}
                </div>

                <div className="flex flex-wrap gap-2 mt-4 pt-3 border-t border-slate-800 text-[11px]">
                  <span className="px-2 py-0.5 rounded bg-slate-900 text-pink-300 border border-slate-800">Java</span>
                  <span className="px-2 py-0.5 rounded bg-slate-900 text-purple-300 border border-slate-800">Selenium WebDriver</span>
                  <span className="px-2 py-0.5 rounded bg-slate-900 text-sky-300 border border-slate-800">TestNG</span>
                  <span className="px-2 py-0.5 rounded bg-slate-900 text-emerald-300 border border-slate-800">CI/CD &amp; STLC</span>
                </div>
              </div>

            </div>
          </div>
        </section>

        {}
        <section id="skills" className="py-24 px-4 sm:px-8 max-w-6xl mx-auto relative">
          <div className="mb-12">
            <div className="inline-flex items-center gap-2 font-mono text-xs text-pink-600 dark:text-pink-400 font-semibold uppercase tracking-wider mb-2">
              <span>03 // ARSENAL &amp; PROFICIENCIES</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight">
              ENGINEERING TOOLBOX.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {SKILL_CATEGORIES.map((cat, idx) => (
              <div
                key={idx}
                className="bg-white/95 dark:bg-slate-900/90 backdrop-blur-sm border border-slate-200 dark:border-slate-800 rounded-3xl p-6 shadow-sm hover:shadow-md transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-xs font-mono font-bold text-pink-600 dark:text-pink-400 uppercase tracking-wider">
                      {cat.category}
                    </span>
                    <span className="text-xs font-mono text-slate-400">0{idx + 1}</span>
                  </div>
                  <h3 className="text-lg font-bold mb-3">{cat.category}</h3>
                  <div className="flex flex-wrap gap-2">
                    {cat.skills.map((skill) => (
                      <span
                        key={skill}
                        className="px-2.5 py-1 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 font-mono text-xs font-medium"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {}
        <section id="projects" className="py-24 px-4 sm:px-8 max-w-6xl mx-auto relative">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
            <div>
              <div className="inline-flex items-center gap-2 font-mono text-xs text-pink-600 dark:text-pink-400 font-semibold uppercase tracking-wider mb-2">
                <span>04 // FEATURED WORKS</span>
              </div>
              <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight">
                LESS TALK. MORE BUILDING.
              </h2>
            </div>

            {/* Category Filter Pills */}
            <div className="flex flex-wrap gap-1.5 p-1 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
              {["All", "AI", "Backend", "Automation", "Real-Time"].map(cat => (
                <button
                  key={cat}
                  onClick={() => setProjectFilter(cat)}
                  className={`px-3 py-1 rounded-xl text-xs font-mono transition-all ${
                    projectFilter === cat
                      ? 'bg-pink-600 text-white font-bold shadow-sm'
                      : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-12">
            {filteredProjects.map((project) => (
              <div
                key={project.id}
                className="bg-white/95 dark:bg-slate-900/90 backdrop-blur-sm border border-pink-100 dark:border-slate-800 rounded-3xl p-6 sm:p-10 shadow-sm hover:shadow-md transition-all"
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                  
                  <div className="lg:col-span-7 space-y-4">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="px-3 py-1 rounded-full bg-pink-100 dark:bg-pink-950/60 text-pink-700 dark:text-pink-300 font-mono text-xs font-semibold">
                        {project.subtitle}
                      </span>
                      <span className="text-xs font-mono text-slate-400">{project.period}</span>
                    </div>

                    <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
                      {project.title}
                    </h3>

                    <p className="text-slate-600 dark:text-slate-300 text-sm sm:text-base leading-relaxed">
                      {project.description}
                    </p>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs font-mono text-slate-600 dark:text-slate-300">
                      {project.features.map((feat, fIdx) => (
                        <div key={fIdx} className="flex items-center gap-2">
                          <span className="w-1.5 h-1.5 rounded-full bg-pink-500 shrink-0"></span>
                          <span>{feat}</span>
                        </div>
                      ))}
                    </div>

                    <div className="flex flex-wrap items-center gap-3 pt-4">
                      {project.liveDemoUrl && (
                        <a
                          href={project.liveDemoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="px-4 py-2 rounded-xl bg-pink-600 hover:bg-pink-500 text-white font-semibold text-xs transition-all shadow-sm flex items-center gap-1.5"
                        >
                          <span>Live Demo</span>
                          <span>↗</span>
                        </a>
                      )}

                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="px-4 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200 font-mono text-xs hover:bg-slate-200 dark:hover:bg-slate-700 transition-all flex items-center gap-1.5"
                        >
                          <GithubIcon className="w-3.5 h-3.5" />
                          <span>View Code</span>
                        </a>
                      )}

                      <button
                        onClick={() => setSelectedProject(project)}
                        className="px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-700 font-mono text-xs hover:bg-pink-50 dark:hover:bg-slate-800 transition-all"
                      >
                        Technical Spec
                      </button>
                    </div>
                  </div>

                  {/* Tech Stack Pills in Card */}
                  <div className="lg:col-span-5 bg-gradient-to-br from-pink-50 to-purple-50 dark:from-slate-800 dark:to-slate-800/60 rounded-2xl p-5 border border-pink-100 dark:border-slate-700 space-y-3">
                    <span className="text-xs font-mono font-bold uppercase text-slate-400">Frameworks &amp; Stack</span>
                    <div className="flex flex-wrap gap-2">
                      {project.techStack.map(t => (
                        <span key={t} className="px-2.5 py-1 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-xs font-mono">
                          {t}
                        </span>
                      ))}
                    </div>
                    <div className="p-3 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-mono">
                      <div className="text-emerald-500 font-bold">✓ {project.badge}</div>
                      <div className="text-[11px] text-slate-400 mt-1">Verified production deployment &amp; architecture</div>
                    </div>
                  </div>

                </div>
              </div>
            ))}
          </div>
        </section>

        {}
        <section id="achievements" className="py-24 px-4 sm:px-8 max-w-6xl mx-auto relative">
          <div className="mb-12">
            <div className="inline-flex items-center gap-2 font-mono text-xs text-pink-600 dark:text-pink-400 font-semibold uppercase tracking-wider mb-2">
              <span>05 // RECOGNITIONS &amp; FOUNDATIONS</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight">
              SMALL WINS. BIG MOTIVATION.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
            <div className="bg-white/95 dark:bg-slate-900/90 border border-amber-200 dark:border-amber-900/50 rounded-3xl p-6 sm:p-8 shadow-sm">
              <div className="text-3xl mb-3">🏆</div>
              <span className="text-xs font-mono font-bold text-amber-600 uppercase">SPARKHACK JUEE</span>
              <h3 className="text-xl font-bold mt-1 mb-2">1st Runner-Up</h3>
              <p className="text-slate-600 dark:text-slate-300 text-sm">
                Awarded for conceptualizing and developing <em>Elder Ease</em>, an AI-powered healthcare assistant with emergency alerting.
              </p>
            </div>

            <div className="bg-white/95 dark:bg-slate-900/90 border border-purple-200 dark:border-purple-900/50 rounded-3xl p-6 sm:p-8 shadow-sm">
              <div className="text-3xl mb-3">⚡</div>
              <span className="text-xs font-mono font-bold text-purple-600 uppercase">Competitive DSA</span>
              <h3 className="text-xl font-bold mt-1 mb-2">LeetCode Top 9.4%</h3>
              <p className="text-slate-600 dark:text-slate-300 text-sm">
                Global contest rating of <strong>1767</strong>. Proven dedication to algorithmic optimization, dynamic programming, and graphs.
              </p>
            </div>

            <div className="bg-white/95 dark:bg-slate-900/90 border border-emerald-200 dark:border-emerald-900/50 rounded-3xl p-6 sm:p-8 shadow-sm">
              <div className="text-3xl mb-3">📜</div>
              <span className="text-xs font-mono font-bold text-emerald-600 uppercase">HackerRank Certified</span>
              <h3 className="text-xl font-bold mt-1 mb-2">SQL Certification</h3>
              <p className="text-slate-600 dark:text-slate-300 text-sm">
                Completed in <strong>September 2024</strong>. Verified competency in complex joins, subqueries, grouping, and aggregations.
              </p>
            </div>
          </div>

          {/* Academic Block */}
          <div id="education" className="bg-gradient-to-r from-pink-50/70 via-white to-purple-50/70 dark:from-slate-900 dark:via-slate-900/95 dark:to-slate-800/80 border border-pink-200/80 dark:border-slate-800 rounded-3xl p-6 sm:p-10 shadow-sm">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-8 space-y-3">
                <div className="inline-flex items-center gap-2 font-mono text-xs text-pink-600 dark:text-pink-400 font-semibold uppercase tracking-wider">
                  <span>ACADEMIC ROOTS</span>
                </div>
                <h3 className="text-2xl sm:text-3xl font-extrabold">{PERSONAL_INFO.college}</h3>
                <p className="text-base sm:text-lg font-medium text-purple-700 dark:text-purple-400">
                  {PERSONAL_INFO.degree}
                </p>
                <p className="text-slate-600 dark:text-slate-300 text-sm leading-relaxed max-w-2xl">
                  Comprehensive coursework in operating systems, algorithms, distributed computing, database management, and computer networks.
                </p>
                <div className="flex flex-wrap items-center gap-4 pt-2 font-mono text-xs">
                  <span className="px-3 py-1.5 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-sm font-semibold">
                    📅 Sep 2022 – Jun 2026
                  </span>
                  <span className="px-3 py-1.5 rounded-xl bg-emerald-100 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800 text-emerald-800 dark:text-emerald-300 font-bold">
                    ⭐ CGPA: {PERSONAL_INFO.gpa}
                  </span>
                </div>
              </div>

              <div className="lg:col-span-4 flex justify-center">
                <div className="w-40 h-40 rounded-3xl bg-white dark:bg-slate-800 border border-pink-200 dark:border-slate-700 flex flex-col items-center justify-center p-4 text-center shadow-sm">
                  <div className="text-4xl mb-1">🎓</div>
                  <span className="font-bold text-sm">B.Tech CSE</span>
                  <span className="text-xs font-mono text-pink-600 dark:text-pink-400 font-semibold">Class of 2026</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {}
        <section id="contact" className="py-24 px-4 sm:px-8 max-w-6xl mx-auto relative">
          <div className="mb-12">
            <div className="inline-flex items-center gap-2 font-mono text-xs text-pink-600 dark:text-pink-400 font-semibold uppercase tracking-wider mb-2">
              <span>06 // DIRECT CONNECT</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight">
              LET'S START A CONVERSATION.
            </h2>
            <p className="text-slate-600 dark:text-slate-300 text-base max-w-2xl mt-3">
              I'm actively looking for backend engineering and QA automation roles. Reach out directly through any of the channels below — fast, direct, and zero friction.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            
            {/* Primary Direct Email Launcher */}
            <div className="bg-white/95 dark:bg-slate-900/90 backdrop-blur-sm border-2 border-pink-200 dark:border-pink-900/50 rounded-3xl p-6 sm:p-8 shadow-sm flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="w-12 h-12 rounded-2xl bg-pink-100 dark:bg-pink-950/60 text-pink-600 dark:text-pink-400 flex items-center justify-center text-2xl">
                    ✉
                  </div>
                  <span className="text-[11px] font-mono text-pink-600 dark:text-pink-400 bg-pink-50 dark:bg-pink-950/50 px-2.5 py-1 rounded-full border border-pink-200 dark:border-pink-800 font-semibold">
                    1-Click Compose
                  </span>
                </div>
                
                <div>
                  <h3 className="text-xl font-bold">Email Inbox</h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">Direct inquiries &amp; opportunities</p>
                </div>

                <div className="p-3 bg-slate-50 dark:bg-slate-800/60 rounded-xl border border-slate-200 dark:border-slate-700 flex items-center justify-between gap-2">
                  <span className="text-xs font-mono font-medium truncate text-slate-700 dark:text-slate-300">
                    {PERSONAL_INFO.email}
                  </span>
                  <button
                    onClick={() => handleCopy(PERSONAL_INFO.email, 'contactEmail')}
                    className="px-2.5 py-1 rounded bg-white dark:bg-slate-700 border border-slate-200 dark:border-slate-600 text-xs font-mono hover:text-pink-600 transition-colors shrink-0"
                  >
                    {copiedKey === 'contactEmail' ? 'Copied!' : 'Copy'}
                  </button>
                </div>
              </div>

              <div className="space-y-2 pt-2 border-t border-slate-100 dark:border-slate-800">
                <a
                  href={PERSONAL_INFO.gmailComposeLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-2.5 px-3.5 rounded-xl bg-pink-600 hover:bg-pink-500 text-white font-semibold text-xs transition-all shadow-sm flex items-center justify-between group"
                >
                  <span className="flex items-center gap-2">
                    <span>🌐</span>
                    <span>Compose in Gmail</span>
                  </span>
                  <span>→</span>
                </a>
                
                <a
                  href={PERSONAL_INFO.outlookComposeLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-2.5 px-3.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 font-semibold text-xs border border-slate-200 dark:border-slate-700 transition-all flex items-center justify-between"
                >
                  <span className="flex items-center gap-2">
                    <span>📧</span>
                    <span>Compose in Outlook</span>
                  </span>
                  <span>↗</span>
                </a>

                <a
                  href={PERSONAL_INFO.mailToLink}
                  className="w-full py-2 px-3 rounded-lg text-slate-500 dark:text-slate-400 hover:text-pink-600 text-center font-mono text-[11px] block transition-colors"
                >
                  Open in Default Mail App
                </a>
              </div>
            </div>

            {/* Direct Phone & Coordinates */}
            <div className="bg-white/95 dark:bg-slate-900/90 backdrop-blur-sm border-2 border-purple-200 dark:border-purple-900/50 rounded-3xl p-6 sm:p-8 shadow-sm flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="w-12 h-12 rounded-2xl bg-purple-100 dark:bg-purple-950/60 text-purple-600 dark:text-purple-400 flex items-center justify-center text-2xl">
                    📞
                  </div>
                  <span className="text-[11px] font-mono text-purple-600 dark:text-purple-400 bg-purple-50 dark:bg-purple-950/50 px-2.5 py-1 rounded-full border border-purple-200 dark:border-purple-800 font-semibold">
                    Instant Call
                  </span>
                </div>

                <div>
                  <h3 className="text-xl font-bold">Phone &amp; Location</h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">Direct line &amp; home base</p>
                </div>

                <div className="space-y-2.5">
                  <div className="p-3 bg-slate-50 dark:bg-slate-800/60 rounded-xl border border-slate-200 dark:border-slate-700 flex items-center justify-between gap-2">
                    <div>
                      <div className="text-[10px] font-mono text-slate-400 uppercase">Mobile</div>
                      <a href={`tel:${PERSONAL_INFO.phone}`} className="text-xs font-mono font-bold hover:text-purple-600 transition-colors">
                        {PERSONAL_INFO.phone}
                      </a>
                    </div>
                    <button
                      onClick={() => handleCopy(PERSONAL_INFO.phone, 'contactPhone')}
                      className="px-2.5 py-1 rounded bg-white dark:bg-slate-700 border border-slate-200 dark:border-slate-600 text-xs font-mono hover:text-purple-600 transition-colors shrink-0"
                    >
                      {copiedKey === 'contactPhone' ? 'Copied!' : 'Copy'}
                    </button>
                  </div>

                  <div className="p-3 bg-slate-50 dark:bg-slate-800/60 rounded-xl border border-slate-200 dark:border-slate-700 flex items-center gap-3">
                    <span className="text-xl">📍</span>
                    <div>
                      <div className="text-[10px] font-mono text-slate-400 uppercase">Based in</div>
                      <div className="text-xs font-semibold">{PERSONAL_INFO.location}</div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="pt-2 border-t border-slate-100 dark:border-slate-800">
                <a
                  href={`tel:${PERSONAL_INFO.phone}`}
                  className="w-full py-2.5 px-3.5 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-semibold text-xs transition-all shadow-sm flex items-center justify-center gap-2"
                >
                  <span>Dial {PERSONAL_INFO.phone}</span>
                </a>
              </div>
            </div>

            {/* Professional Networks & Resume Download */}
            <div className="bg-white/95 dark:bg-slate-900/90 backdrop-blur-sm border-2 border-emerald-200 dark:border-emerald-900/50 rounded-3xl p-6 sm:p-8 shadow-sm flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="w-12 h-12 rounded-2xl bg-emerald-100 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400 flex items-center justify-center text-2xl">
                    ⚡
                  </div>
                  <span className="text-[11px] font-mono text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/50 px-2.5 py-1 rounded-full border border-emerald-200 dark:border-emerald-800 font-semibold">
                    Verified Profiles
                  </span>
                </div>

                <div>
                  <h3 className="text-xl font-bold">Networks &amp; Resume</h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">Code repositories &amp; career summary</p>
                </div>

                <div className="space-y-2">
                  <a
                    href={PERSONAL_INFO.links.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3 bg-slate-50 dark:bg-slate-800/60 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 flex items-center justify-between transition-colors group"
                  >
                    <div className="flex items-center gap-2.5">
                      <LinkedinIcon className="w-4 h-4 text-blue-500" />
                      <span className="text-xs font-semibold">LinkedIn Profile</span>
                    </div>
                    <span className="text-xs text-slate-400 group-hover:text-pink-600 transition-colors">↗</span>
                  </a>

                  <a
                    href={PERSONAL_INFO.links.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3 bg-slate-50 dark:bg-slate-800/60 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 flex items-center justify-between transition-colors group"
                  >
                    <div className="flex items-center gap-2.5">
                      <GithubIcon className="w-4 h-4 text-slate-700 dark:text-slate-300" />
                      <span className="text-xs font-semibold">GitHub / Saujanya77</span>
                    </div>
                    <span className="text-xs text-slate-400 group-hover:text-pink-600 transition-colors">↗</span>
                  </a>
                </div>
              </div>

              <div className="pt-2 border-t border-slate-100 dark:border-slate-800">
                <a
                  href={PERSONAL_INFO.resumeDirectDownload}
                  target="_blank"
                  rel="noopener noreferrer"
                  download="Saujanya_Das_Resume.pdf"
                  className="w-full py-2.5 px-3.5 rounded-xl bg-slate-900 dark:bg-white text-white dark:text-slate-900 hover:bg-pink-600 dark:hover:bg-pink-400 hover:text-white font-semibold text-xs transition-all shadow-sm flex items-center justify-center gap-2"
                >
                  <span>Download Resume PDF</span>
                </a>
              </div>
            </div>

          </div>

          {/* Journey Completion Banner */}
          <div className="mt-8 bg-gradient-to-r from-pink-100 to-purple-100 dark:from-pink-950/40 dark:to-purple-950/40 border border-pink-200 dark:border-pink-900/50 rounded-3xl p-6 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-4 text-center sm:text-left">
              <div className="w-14 h-14 rounded-2xl bg-white dark:bg-slate-800 flex items-center justify-center text-3xl shadow-sm shrink-0">
                👋
              </div>
              <div>
                <p className="font-mono text-xs font-bold text-pink-700 dark:text-pink-300">DESTINATION REACHED</p>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300">Thanks for traveling along the continuous journey! Let's build something dependable together.</p>
              </div>
            </div>

            <button
              onClick={() => setEmailModalOpen(true)}
              className="px-5 py-2.5 rounded-full bg-pink-600 hover:bg-pink-500 text-white font-semibold text-xs transition-all shadow-md shrink-0"
            >
              Send Direct Message
            </button>
          </div>
        </section>
      </main>

      {}
      {selectedProject && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-sm"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="bg-white dark:bg-slate-900 border border-pink-200 dark:border-slate-800 rounded-3xl max-w-2xl w-full p-6 sm:p-8 shadow-2xl relative max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setSelectedProject(null)}
              className="absolute top-5 right-5 w-8 h-8 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-slate-500 hover:text-pink-600 transition-colors"
            >
              ✕
            </button>

            <div className="space-y-4 pt-2">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-pink-100 dark:bg-pink-950/60 text-pink-700 dark:text-pink-300 font-mono text-xs font-bold">
                {selectedProject.badge}
              </div>
              <h3 className="text-2xl font-extrabold">{selectedProject.title}</h3>
              <p className="text-slate-600 dark:text-slate-300 text-sm leading-relaxed">{selectedProject.description}</p>

              <div>
                <h4 className="text-xs font-mono font-bold text-slate-400 uppercase tracking-wider mb-2">Technical Implementation</h4>
                <ul className="space-y-1.5 text-xs text-slate-600 dark:text-slate-300">
                  {selectedProject.features.map((f, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="text-pink-500 font-bold">•</span>
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="text-xs font-mono font-bold text-slate-400 uppercase tracking-wider mb-2">Tech Stack</h4>
                <div className="flex flex-wrap gap-2">
                  {selectedProject.techStack.map(t => (
                    <span key={t} className="px-2.5 py-1 rounded-lg bg-pink-50 dark:bg-slate-800 text-pink-700 dark:text-pink-300 border border-pink-200 dark:border-slate-700 font-mono text-xs">
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
                <span className="text-xs font-mono text-slate-400">Source:</span>
                <div className="flex items-center gap-2">
                  {selectedProject.liveDemoUrl && (
                    <a
                      href={selectedProject.liveDemoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-4 py-2 rounded-xl bg-pink-600 text-white font-mono text-xs hover:bg-pink-500 transition-colors"
                    >
                      Live Demo ↗
                    </a>
                  )}
                  {selectedProject.githubUrl && (
                    <a
                      href={selectedProject.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-4 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 font-mono text-xs hover:text-pink-600 transition-colors"
                    >
                      Inspect Code ↗
                    </a>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {}
      {emailModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/75 backdrop-blur-md"
          onClick={() => setEmailModalOpen(false)}
        >
          <div
            className="bg-white dark:bg-slate-900 border border-pink-200 dark:border-slate-700 rounded-3xl max-w-md w-full p-6 sm:p-7 shadow-2xl space-y-6 relative"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-pink-100 dark:bg-pink-950/60 text-pink-600 flex items-center justify-center text-lg">
                  ✉
                </div>
                <div>
                  <h3 className="text-lg font-bold">Send Direct Email</h3>
                  <p className="text-xs text-slate-500">Pick your preferred client</p>
                </div>
              </div>
              <button
                onClick={() => setEmailModalOpen(false)}
                className="w-8 h-8 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-slate-500 hover:text-pink-600 transition-colors"
              >
                ✕
              </button>
            </div>

            <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 flex items-center justify-between gap-2">
              <div className="overflow-hidden">
                <span className="text-[10px] font-mono text-slate-400 uppercase block">Recipient</span>
                <span className="text-xs font-mono font-bold truncate block">{PERSONAL_INFO.email}</span>
              </div>
              <button
                onClick={() => handleCopy(PERSONAL_INFO.email, 'modalEmail')}
                className="px-2.5 py-1 rounded bg-white dark:bg-slate-700 border border-slate-200 dark:border-slate-600 text-xs font-mono hover:text-pink-600 transition-colors shrink-0"
              >
                {copiedKey === 'modalEmail' ? 'Copied!' : 'Copy'}
              </button>
            </div>

            <div className="space-y-2.5">
              <a
                href={PERSONAL_INFO.gmailComposeLink}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setEmailModalOpen(false)}
                className="w-full p-3 rounded-xl bg-pink-600 hover:bg-pink-500 text-white font-semibold text-xs flex items-center justify-between transition-all"
              >
                <span>🌐 Open in Gmail (Browser)</span>
                <span>→</span>
              </a>

              <a
                href={PERSONAL_INFO.outlookComposeLink}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setEmailModalOpen(false)}
                className="w-full p-3 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 font-semibold text-xs border border-slate-200 dark:border-slate-700 flex items-center justify-between transition-all"
              >
                <span>📧 Open in Outlook (Browser)</span>
                <span>↗</span>
              </a>

              <a
                href={PERSONAL_INFO.mailToLink}
                onClick={() => setEmailModalOpen(false)}
                className="w-full p-3 rounded-xl bg-slate-50 dark:bg-slate-800/50 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300 font-semibold text-xs border border-slate-200 dark:border-slate-700 flex items-center justify-between transition-all"
              >
                <span>📱 Open in Default Mail App</span>
                <span>↗</span>
              </a>
            </div>
          </div>
        </div>
      )}

      {}
      <footer className="py-12 px-4 sm:px-8 border-t border-slate-200 dark:border-slate-800 text-center font-mono text-xs text-slate-500 space-y-3 relative z-20">
        <p className="font-bold text-slate-700 dark:text-slate-300">THANKS FOR SCROLLING. SEE YOU AROUND!</p>
        <p>© 2026 {PERSONAL_INFO.name}. Designed with interactive continuous vector storytelling.</p>
        <div>
          <a
            href="#hero"
            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:border-pink-300 text-pink-600 shadow-sm transition-all"
          >
            <span>↑ Back to top</span>
          </a>
        </div>
      </footer>

    </div>
  );
}