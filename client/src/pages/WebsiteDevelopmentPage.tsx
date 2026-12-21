import React, { useState, useEffect, useMemo, FormEvent } from "react";
import { Link } from "wouter";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronDown,
  Code2,
  Copy,
  Cpu,
  Globe,
  Layers,
  Layout,
  Menu,
  Minus,
  Moon,
  Plus,
  ShieldCheck,
  Smartphone,
  Sun,
  Volume2,
  VolumeX,
  X,
} from "lucide-react";
import { FlipDiskMatrix } from "../components/FlipDiskMatrix";
import { GooglyTetris } from "../components/GooglyTetris";
import { GooglyRobotCanvas } from "../components/Robot";

function playMechanicalSound(soundOn: boolean, pitch: number = 220) {
  if (!soundOn) return;
  try {
    const AudioContextConst =
      window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    const ctx = new AudioContextConst();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = "sine";
    osc.frequency.setValueAtTime(pitch, ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(pitch * 0.4, ctx.currentTime + 0.04);

    gain.gain.setValueAtTime(0.08, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.04);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start();
    osc.stop(ctx.currentTime + 0.045);
  } catch {
    // Ignore audio context errors
  }
}

type Category = "All" | "Landing Pages" | "Business Websites" | "E-Commerce" | "Portfolios" | "Custom";

type Project = {
  id: string;
  title: string;
  category: Exclude<Category, "All">;
  platform: string;
  year: string;
  summary: string;
  tags: string[];
  image: string;
  video?: string;
  url?: string;
  tone: string;
  featured?: boolean;
  status?: "Under Development";
};

const projects: Project[] = [
  {
    id: "PRJ-001",
    title: "White Story RK",
    category: "E-Commerce",
    platform: "Custom / Shopify",
    year: "2026",
    summary: "An elegant fashion & apparel storefront engineered for modern brand storytelling and seamless transactions.",
    tags: ["Shopify", "Fashion", "E-Commerce"],
    image: "/works/1.jpeg",
    url: "https://whitestoryrk.com",
    tone: "bone",
    featured: true,
  },
  {
    id: "PRJ-002",
    title: "Lamont",
    category: "Business Websites",
    platform: "Custom / React",
    year: "2026",
    summary: "A high-end corporate digital surface featuring refined layout geometry and responsive interactions.",
    tags: ["React", "Corporate", "GSAP"],
    image: "/works/2.jpeg",
    url: "https://www.lamont.co.in/",
    tone: "steel",
    featured: true,
  },
  {
    id: "PRJ-003",
    title: "Eco Carry",
    category: "Landing Pages",
    platform: "Webflow / Shopify",
    year: "2025",
    summary: "A sustainable product showcase highlighting eco-conscious materials, brand story, and direct ordering.",
    tags: ["Webflow", "Sustainable", "CRO"],
    image: "/works/3.jpeg",
    url: "https://ecocarry.co",
    tone: "lime",
    featured: false,
  },
  {
    id: "PRJ-004",
    title: "Auramed Enterprise",
    category: "Business Websites",
    platform: "WordPress / Custom",
    year: "2025",
    summary: "A healthcare enterprise portal delivering clinical clarity, service breakdowns, and trust.",
    tags: ["Healthcare", "Enterprise", "CMS"],
    image: "/works/4.jpeg",
    url: "https://www.auramedenterprise.com/",
    tone: "steel",
    featured: false,
  },
  {
    id: "PRJ-005",
    title: "My House Mart",
    category: "E-Commerce",
    platform: "Shopify / Custom",
    year: "2026",
    summary: "A high-volume home & living marketplace optimized for intuitive product discovery and fast checkout.",
    tags: ["Shopify", "Catalog", "Retail"],
    image: "/works/5.jpeg",
    url: "https://myhousemart.shop",
    tone: "bone",
    featured: false,
  },
  {
    id: "PRJ-006",
    title: "Cartonlux",
    category: "Custom",
    platform: "Next.js / API",
    year: "2026",
    summary: "A custom B2B packaging solutions platform engineered for specification quotes and global logistics.",
    tags: ["Next.js", "B2B", "Packaging"],
    image: "/works/6.jpeg",
    url: "https://www.cartonlux.com.au/",
    tone: "ink",
    featured: true,
  },
  {
    id: "PRJ-007",
    title: "The Brown",
    category: "Portfolios",
    platform: "Framer / Motion",
    year: "2026",
    summary: "A rich aesthetic digital experience for a boutique culinary & lifestyle brand, crafted with fluid motion.",
    tags: ["Framer", "Lifestyle", "Motion"],
    image: "/works/7.jpeg",
    url: "https://thebrown.co.in/",
    tone: "lime",
    featured: true,
  },
  {
    id: "PRJ-008",
    title: "Hiva Jewels",
    category: "E-Commerce",
    platform: "Shopify / Liquid",
    year: "2026",
    summary: "A luxury fine jewelry storefront featuring high-resolution craftsmanship display and bespoke buyer workflows.",
    tags: ["Shopify", "Luxury", "Jewelry"],
    image: "/works/8.jpeg",
    url: "https://hivajewels.com",
    tone: "ink",
    featured: false,
  },
  {
    id: "PRJ-009",
    title: "The Sleepstore",
    category: "E-Commerce",
    platform: "Shopify / Custom",
    year: "2026",
    summary: "A D2C sleep & ergonomic comfort storefront featuring an interactive pillow finder, guided product discovery, and fast checkout.",
    tags: ["Shopify", "Sleep & Bedding", "E-Commerce"],
    image: "/works/9.jpeg",
    url: "https://thesleepstore.in/",
    tone: "bone",
    featured: true,
  },
  {
    id: "PRJ-010",
    title: "Table Company",
    category: "E-Commerce",
    platform: "Shopify / Custom",
    year: "2026",
    summary: "A luxury tableware & gifting storefront showcasing curated dinnerware, serveware, and bespoke personalized dining collections.",
    tags: ["Shopify", "Luxury Tableware", "E-Commerce"],
    image: "/works/10.jpeg",
    url: "https://tablecompany.co/",
    tone: "ink",
    featured: true,
  },
  {
    id: "PRJ-011",
    title: "Klean Gypsy",
    category: "E-Commerce",
    platform: "Shopify / Custom",
    year: "2026",
    summary: "A playful pet care & lifestyle D2C storefront crafted for dog accessories, grooming essentials, and custom brand storytelling.",
    tags: ["Shopify", "Pet Care", "E-Commerce"],
    image: "/works/11.jpeg",
    url: "https://kleangypsy.com/",
    tone: "lime",
    featured: true,
  },
  {
    id: "PRJ-012",
    title: "Ellore",
    category: "Custom",
    platform: "In Progress",
    year: "2026",
    summary: "A custom web experience currently under active development. Preview the build walkthrough in motion.",
    tags: ["Under Development", "Custom Build", "2026"],
    image: "",
    video: "https://ik.imagekit.io/7nsyhy1fv/Screen%20Recording%202026-12-22%20004358.mp4",
    tone: "ink",
    featured: true,
    status: "Under Development",
  },
];

const filters: { label: Category; count: string }[] = [
  { label: "All", count: "12" },
  { label: "Landing Pages", count: "01" },
  { label: "Business Websites", count: "02" },
  { label: "E-Commerce", count: "06" },
  { label: "Portfolios", count: "01" },
  { label: "Custom", count: "02" },
];

function ProjectVisual({ project }: { project: Project }) {
  const [imgError, setImgError] = useState(false);

  if (project.video) {
    return (
      <video
        src={project.video}
        autoPlay
        loop
        muted
        playsInline
        preload="metadata"
        className="project-image"
      />
    );
  }

  if (!imgError && project.image) {
    return (
      <img
        src={project.image}
        alt={project.title}
        className="project-image"
        onError={() => setImgError(true)}
      />
    );
  }

  return (
    <div className="css-visual">
      {project.tone === "lime" ? (
        <div className="css-visual-type">
          <span>{project.title.slice(0, 3)}</span>
          <span>{project.title.slice(3, 6) || "SYS"}</span>
          <i />
        </div>
      ) : (
        <div className="css-visual-index">
          <div className="index-grid" />
          <div className="index-note">{project.title.toUpperCase()} // WORK SPEC</div>
          <div className="index-sun" />
        </div>
      )}
    </div>
  );
}

const ALL_REQUIRED_SERVICES = [
  "Business Website Development",
  "Landing Page Development",
  "E-Commerce Website Development",
  "Portfolio Website Development",
  "Custom Website & Web App Development",
  "Website Redesign & Modernization",
  "Website Maintenance & Support",
  "Conversion Rate Optimization (CRO)",
  "User Experience & Interface Audit",
  "Speed & Core Web Vitals Optimization",
  "A/B Testing & Funnel Tuning",
  "SEO Architecture & Technical Audit",
];

const serviceItems = [
  {
    no: "01",
    id: "business-dev",
    name: "Business Website Development",
    tagline: "Corporate & Service Brand Communication",
    description:
      "Professional websites engineered to articulate your company's value proposition, showcase core services, establish trust, and convert visitors into high-intent inbound leads.",
    suitableFor:
      "Small & medium businesses, corporate enterprises, consulting firms, professional agencies, law practices, and service providers.",
    commonPages:
      "Home, About Company, Service Matrix, Service Detail Pages, Case Studies, Leadership Team, Client Testimonials, Careers, Blog, Contact Intake.",
    features: [
      "Custom Enquiry & Lead Generation Forms",
      "CMS-Driven News & Article Publishing",
      "Interactive Media & Portfolio Showcase",
      "Geographic Location & Interactive Maps",
      "Social Ecosystem & CRM Webhook Syncing",
      "Google Analytics 4 & Tag Manager Calibration",
    ],
    techStack: ["Next.js", "WordPress", "Webflow", "React", "TailwindCSS"],
  },
  {
    no: "02",
    id: "landing-page",
    name: "Landing Page Development",
    tagline: "Conversion-Engineered Campaign Surfaces",
    description:
      "Single-purpose, hyper-focused landing pages crafted for marketing campaigns, paid ads (Google/Meta), product releases, event registrations, and offer promotions.",
    suitableFor:
      "Startups launching new products, D2C ad campaigns, B2B SaaS leads, webinars, digital downloads, and seasonal promotions.",
    commonPages:
      "Hero value prop, feature highlights, video demo embed, social proof grid, interactive calculator/quiz, FAQ accordion, sticky lead form, sticky CTA.",
    features: [
      "Frictionless Lead Capture & Form Validation",
      "Above-the-Fold Value Proposition Tuning",
      "A/B Variant Ready Component Layouts",
      "Pixel & Conversion Tracking (Meta/Google/TikTok)",
      "Instant Serverless Form Webhook Integrations",
    ],
    techStack: ["React", "Next.js", "Webflow", "Framer", "TailwindCSS"],
  },
  {
    no: "03",
    id: "ecommerce-dev",
    name: "E-Commerce Website Development",
    tagline: "High-Volume Online Storefronts & Digital Retail",
    description:
      "End-to-end e-commerce solutions for selling physical merchandise or digital products. Designed for seamless product discovery, fast search, cart stability, and high checkout conversion.",
    suitableFor:
      "D2C brands, retail store owners, fashion & apparel labels, beauty & wellness, electronics, lifestyle brands, and digital download sellers.",
    commonPages:
      "Homepage showcase, Category catalogs, Filterable Product Detail Pages (PDP), Cart drawer, Multi-currency checkout, Customer Portal, Order Tracking.",
    features: [
      "Advanced Multi-Filter & Instant Product Search",
      "Multi-Currency & Regional Payment Gateways",
      "Cart Drawer with Cross-Sell & Upsell Bumps",
      "Inventory Management & SKU Variant Syncing",
      "Shopify Liquid / WooCommerce / Custom Next.js Commerce",
    ],
    techStack: ["Shopify", "WooCommerce", "Next.js Commerce", "Stripe", "Razorpay"],
  },
  {
    no: "04",
    id: "portfolio-dev",
    name: "Portfolio Website Development",
    tagline: "Bespoke Personal & Creative Showcases",
    description:
      "Distinctive digital portfolios that present a professional's body of work, creative philosophy, key achievements, and resume with editorial elegance.",
    suitableFor:
      "Designers, developers, architects, photographers, artists, directors, executive consultants, freelancers, and creative studios.",
    commonPages:
      "Hero Introduction, Filterable Selected Works, In-Depth Case Studies, Philosophy/About, Interactive Skills & Stack, PDF Resume Download, Direct Contact.",
    features: [
      "High-Resolution Image & Video Motion Galleries",
      "Interactive Case Study Layouts with Layout Metrics",
      "Downloadable Resume & Interactive Credentials",
      "Direct Booking / Calendly & Email Channel Hooks",
    ],
    techStack: ["React", "Framer Motion", "Next.js", "Webflow", "CSS Modules"],
  },
  {
    no: "05",
    id: "custom-dev",
    name: "Custom Website & Web App Development",
    tagline: "Complex Web Applications & API Workflows",
    description:
      "Tailor-made web applications engineered when off-the-shelf website templates fail to meet complex business logic, database architectures, or proprietary user workflows.",
    suitableFor:
      "SaaS platforms, client portals, internal dashboards, custom booking engines, marketplace platforms, and data-heavy web tools.",
    commonPages:
      "User Authentication (Login/Register), Interactive Dashboard, Data Tables & Filters, Admin Controls, User Profile, Billing & Subscriptions.",
    features: [
      "Secure User Authentication & RBAC Permissions",
      "REST & GraphQL API Engineering",
      "Real-Time Database Operations & State Management",
      "Scalable Serverless Infrastructure & CDN Caching",
    ],
    techStack: ["Next.js", "React", "Node.js", "Python", "FastAPI", "PostgreSQL"],
  },
  {
    no: "06",
    id: "website-redesign",
    name: "Website Redesign & Modernization",
    tagline: "Legacy Architecture & UX Overhaul",
    description:
      "Rebuilding outdated, slow, or unresponsive websites to modern web standards — upgrading performance, visual identity, mobile usability, and search engine authority.",
    suitableFor:
      "Companies with outdated desktop-only sites, slow load times, high bounce rates, poor mobile rendering, or rebranded corporate identity.",
    commonPages:
      "Complete site structural audit, SEO 301 redirect mapping plan, component design system migration, modern responsive rebuilding.",
    features: [
      "Zero-Downtime Migration & Content Extraction",
      "301 SEO Link Preservation & Redirect Mapping",
      "Core Web Vitals Speed & Mobile Responsiveness Boost",
      "Modern UI/UX Visual Identity Upgrade",
    ],
    techStack: ["Vite", "Next.js", "WordPress", "Webflow", "TailwindCSS"],
  },
  {
    no: "07",
    id: "maintenance-support",
    name: "Website Maintenance & Ongoing Support",
    tagline: "SLA Infrastructure Health & Content Tuning",
    description:
      "Continuous technical maintenance, security monitoring, server health checks, plugin updates, and feature enhancements to keep your web assets running nominally.",
    suitableFor:
      "Active businesses that need dedicated web engineering support, regular content updates, security hardening, and performance monitoring.",
    commonPages:
      "Monthly health reports, vulnerability patches, speed audits, minor component additions, backup management.",
    features: [
      "Daily Automated Backups & Disaster Recovery",
      "Security Hardening & Malware Vulnerability Scanning",
      "Platform & Core Plugin/Dependency Updates",
      "Priority SLA Ticket & Emergency Bug Fixes",
    ],
    techStack: ["All Platforms", "AWS CloudWatch", "Git", "Lighthouse", "Uptime Kuma"],
  },
];

export default function WebsiteDevelopmentPage() {
  const [isLight, setIsLight] = useState(false);
  const [soundOn, setSoundOn] = useState(true);
  const [activeItem, setActiveItem] = useState<string>("business-dev");
  const [activeFilter, setActiveFilter] = useState<Category>("All");
  const [expandedItems, setExpandedItems] = useState<Record<string, boolean>>({ "business-dev": true });
  const [menuOpen, setMenuOpen] = useState(false);
  const [time, setTime] = useState("");
  const [simulatedLoad, setSimulatedLoad] = useState(120);

  // Estimator Form state
  const [formStep, setFormStep] = useState(1);
  const [formData, setFormData] = useState({
    name: "",
    businessName: "",
    email: "",
    phone: "",
    requiredServices: ["Business Website Development"],
    projectType: "Business Website",
    budget: "$2,500 - $5,000",
    timeline: "2-4 Weeks",
    details: "",
  });
  const [servicesDropdownOpen, setServicesDropdownOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  const [activeSection, setActiveSection] = useState("hero");

  useEffect(() => {
    const hash = window.location.hash.replace("#", "");
    if (hash) {
      window.requestAnimationFrame(() => {
        const target = document.getElementById(hash);
        if (target) {
          target.scrollIntoView({ behavior: "smooth" });
        }
      });
    } else {
      window.scrollTo(0, 0);
    }
  }, []);

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setTime(
        now.toLocaleTimeString("en-US", {
          hour12: false,
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
        })
      );
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const sections = document.querySelectorAll("section[id]");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { threshold: 0.25 }
    );

    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  const toggleTheme = () => {
    playMechanicalSound(soundOn, 360);
    setIsLight((prev) => !prev);
  };

  const toggleExpand = (id: string) => {
    playMechanicalSound(soundOn, 200);
    setExpandedItems((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const chooseFilter = (label: Category) => {
    playMechanicalSound(soundOn, 260);
    setActiveFilter(label);
  };

  const filteredProjects = useMemo(() => {
    if (activeFilter === "All") return projects;
    return projects.filter((project) => project.category === activeFilter);
  }, [activeFilter]);

  const selectedService = serviceItems.find((s) => s.id === activeItem) || serviceItems[0];

  const handleFormChange = (field: string, value: any) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const toggleServiceItem = (serviceName: string) => {
    playMechanicalSound(soundOn, 240);
    setFormData((prev) => {
      const exists = prev.requiredServices.includes(serviceName);
      if (exists) {
        return { ...prev, requiredServices: prev.requiredServices.filter((s) => s !== serviceName) };
      } else {
        return { ...prev, requiredServices: [...prev.requiredServices, serviceName] };
      }
    });
  };

  const copyEmail = () => {
    playMechanicalSound(soundOn, 300);
    navigator.clipboard.writeText("hello@googly.dev");
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const submitInquiry = (e: FormEvent) => {
    e.preventDefault();
    playMechanicalSound(soundOn, 440);
    if (formStep < 3) {
      setFormStep((prev) => prev + 1);
    } else {
      setFormStep(4);
    }
  };

  return (
    <div 
      className={`googly-shell relative ${isLight ? "light-mode" : "dark-mode dark"}`}
      style={{ "--acid": isLight ? "#2563eb" : "#3b82f6" } as React.CSSProperties}
    >
      {/* Utility Rail */}
      <div className="utility-rail">
        <span>G/{activeSection.toUpperCase()}</span>
        <span>WEBSITE DEV &amp; MANAGEMENT</span>
        <span className="rail-status-center">LOCAL / {time || "--:--:--"}</span>
        <span className="rail-scroll-indicator">SCROLL TO CALIBRATE</span>
      </div>

      {/* Topbar Navigation */}
      <header className="topbar">
        <Link href="/" className="brand" aria-label="Googly home" onClick={() => playMechanicalSound(soundOn, 180)}>
          <img src="/googley-reticle-logo_fe8804fe.png" alt="" />
          <span>GOOGLY<sup>®</sup></span>
        </Link>

        <nav className="main-nav hide-tablet" aria-label="Primary navigation">
          <Link href="/" onClick={() => playMechanicalSound(soundOn, 140)}>[00. HOME]</Link>
          <a href="/#about" onClick={() => playMechanicalSound(soundOn, 140)}>[01. ABOUT]</a>
          <a href="#work" onClick={() => playMechanicalSound(soundOn, 140)}>[02. WORK]</a>
          <a href="#disciplines" className="text-[var(--acid)] font-bold" onClick={() => playMechanicalSound(soundOn, 140)}>[03. DISCIPLINES]</a>
          <a href="#pipeline" onClick={() => playMechanicalSound(soundOn, 140)}>[04. PIPELINE]</a>
          <a href="#estimator" onClick={() => playMechanicalSound(soundOn, 140)}>[05. ESTIMATOR]</a>
          <Link href="/about" className="text-[var(--acid)] font-bold" onClick={() => playMechanicalSound(soundOn, 140)}>[ABOUT ME]</Link>
          <Link href="/website-development-management" className="text-[var(--acid)] font-bold" onClick={() => playMechanicalSound(soundOn, 140)}>[WEBSITE DEV]</Link>
        </nav>

        <div className="utility-controls">
          <Link href="/" className="utility-button hide-mobile" onClick={() => playMechanicalSound(soundOn, 150)}>
            <ArrowLeft size={13} /> <span>HOME</span>
          </Link>
          <button className="utility-button hide-mobile" onClick={toggleTheme} aria-label="Toggle color theme">
            {isLight ? <Moon size={13} /> : <Sun size={13} />} <span>THEME</span>
          </button>
          <button className="utility-button hide-mobile" onClick={() => setSoundOn((prev) => !prev)} aria-label="Toggle interface sound">
            {soundOn ? <Volume2 size={13} /> : <VolumeX size={13} />} <span>SOUND</span>
          </button>
          <button className="menu-button show-tablet" onClick={() => setMenuOpen(true)} aria-label="Open navigation">
            <Menu size={18} />
          </button>
        </div>
      </header>

      <main id="top" className="relative z-10">
        {/* HERO SECTION */}
        <section id="hero" className="hero section-grid">
          <div className="hero-index mono">001 / SERVICE SPECIFICATION</div>
          <div className="hero-main">
            <div className="available mono"><i /> CAPABILITY 01 <span>[WEBSITE DEV &amp; MANAGEMENT]</span></div>
            <h1>Engineering Resilient<br /><em>Websites</em> &amp; Digital<br />Infrastructure.</h1>
            <div className="hero-bottom">
              <p>From high-converting landing pages and D2C e-commerce storefronts to custom Next.js web applications and ongoing SLA maintenance — we build for speed, accessibility, and scale.</p>
              <div className="flex flex-wrap items-center gap-4">
                <a className="arrow-link" href="#estimator" onMouseEnter={() => playMechanicalSound(soundOn, 280)}>
                  Estimate Website Specs <ArrowUpRight size={19} />
                </a>
                <a href="#work" className="mono text-xs text-[var(--muted)] hover:text-[var(--ink)] transition-colors border-b border-[var(--line)] pb-0.5">
                  VIEW ALL CLIENT WORKS ↓
                </a>
              </div>
            </div>
          </div>

          {/* SIDEBAR GOOGLY TETRIS GAME */}
          <aside className="hero-side relative overflow-hidden flex flex-col justify-between py-2">
            <div className="hero-signal">
              <span className="hero-signal-dot" />
              <span className="mono">GOOGLY.STUDIO<br />TETRIS ENGINE</span>
            </div>

            <div className="my-auto py-1 z-10 relative">
              <GooglyTetris soundEnabled={soundOn} />
            </div>

            <div className="hero-counter mono">
              <span>001 — 008</span>
              <span>GAME / nominal</span>
            </div>
          </aside>

          <div className="platform-strip">
            <span>99+ LIGHTHOUSE TARGET</span>
            <span>100% RESPONSIVE CRAFT</span>
            <span>7 SUB-DISCIPLINES</span>
            <span>0 UNNECESSARY BLOAT</span>
            <span>SHOPIFY / WORDPRESS / WEBFLOW / NEXT.JS</span>
          </div>
        </section>

        {/* TELEMETRY MATRIX CANVAS */}
        <section id="telemetry" className="telemetry-section section-grid">
          <div className="mono section-index">001.5 / CALIBRATION SCREEN</div>
          <div className="telemetry-content relative py-10 md:py-14 flex flex-col items-center justify-center overflow-hidden border-b border-[var(--line)]">
            <div className="absolute inset-0 pointer-events-none flex justify-center items-center overflow-hidden select-none">
              <span className="text-[14vw] font-black tracking-tighter text-neutral-200/5 dark:text-white/5 uppercase font-sans">
                CALIBRATE
              </span>
            </div>
            <div className="w-full h-[250px] md:h-[350px] relative pointer-events-auto cursor-pointer">
              <GooglyRobotCanvas />
            </div>
          </div>
        </section>

        {/* 002 / SELECTED WORK & PROJECT PORTFOLIO SHOWCASE */}
        <section id="work" className="work-section">
          <div className="section-heading section-grid">
            <div className="mono section-index">002 / CLIENT WORKS</div>
            <div><h2>Engineered Web<br />&amp; E-Commerce <em>Builds.</em></h2></div>
            <p>Explore our recent website development projects, custom web platforms, e-commerce storefronts, and conversion-focused digital surfaces.</p>
          </div>
          <div className="filter-row" role="tablist" aria-label="Filter projects">
            {filters.map((filter) => (
              <button type="button" key={filter.label} className={activeFilter === filter.label ? "active" : ""} onClick={() => chooseFilter(filter.label)} role="tab" aria-selected={activeFilter === filter.label}>
                <span>{filter.label === "All" ? "ALL WORKS" : filter.label.toUpperCase()}</span><b>{filter.count}</b>
              </button>
            ))}
          </div>
          <div className="project-grid">
            {filteredProjects.map((project, index) => {
              const visualContent = (
                <div className={`project-visual tone-${project.tone}`}>
                  {project.status && (
                    <span className="mono absolute top-3 left-3 z-10 inline-flex items-center gap-1.5 bg-black/80 text-[var(--acid)] border border-[var(--acid)]/50 px-2.5 py-1 text-[10px] uppercase tracking-[0.12em] backdrop-blur-sm">
                      <span className="w-1.5 h-1.5 rounded-full bg-[var(--acid)] animate-pulse" />
                      {project.status}
                    </span>
                  )}
                  <ProjectVisual project={project} />
                  <div className="scan-lines" />
                </div>
              );

              return (
                <article className={`project-card project-card-${index % 4}`} key={project.id} onMouseEnter={() => playMechanicalSound(soundOn, 130)}>
                  <div className="project-meta mono"><span>ID: {project.id}</span><span>PLATFORM: {project.platform}</span><span>YEAR: {project.year}</span></div>
                  {project.url ? (
                    <a href={project.url} target="_blank" rel="noopener noreferrer" className="block relative group">
                      {visualContent}
                    </a>
                  ) : (
                    <div className="block relative group">{visualContent}</div>
                  )}
                  <div className="project-copy">
                    <div>
                      <span className="mono project-category">{project.category}</span>
                      <h3>
                        {project.url ? (
                          <a href={project.url} target="_blank" rel="noopener noreferrer" className="hover:text-[var(--acid)] transition-colors">
                            {project.title}
                          </a>
                        ) : (
                          <span>{project.title}</span>
                        )}
                      </h3>
                    </div>
                    <p>{project.summary}</p>
                  </div>
                  <div className="project-footer">
                    <span className="mono">{project.tags.join(" / ")}</span>
                    {project.url ? (
                      <a
                        href={project.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Visit ${project.title}`}
                        className="project-link-btn"
                        onClick={() => playMechanicalSound(soundOn, 350)}
                      >
                        <ArrowUpRight size={17} />
                      </a>
                    ) : (
                      <span className="mono text-[10px] uppercase tracking-wider px-2 py-1 border border-[var(--acid)]/40 text-[var(--acid)] bg-[var(--acid)]/10 whitespace-nowrap">
                        {project.status || "IN PROGRESS"}
                      </span>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        {/* 003 / 7 SUB-DISCIPLINES SHOWCASE */}
        <section id="disciplines" className="about-section section-grid">
          <div className="mono section-index">003 / SUB-DISCIPLINES</div>
          <div className="spec-content space-y-6 min-w-0">
            <div>
              <h2>7 Website Development<br />&amp; Management <em>Disciplines.</em></h2>
              <p className="text-sm text-[var(--muted)] max-w-3xl mt-2">
                Select any discipline below to view target use cases, common layouts, key integrations, and recommended technology stacks.
              </p>
            </div>

            {/* Sub-discipline Pill Selector - Full Width */}
            <div className="flex flex-nowrap sm:flex-wrap gap-2 py-3 border-b border-[var(--line)] border-t overflow-x-auto scrollbar-none">
              {serviceItems.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  className={`mono text-xs py-2 px-3 rounded-xs border transition-all cursor-pointer flex items-center gap-2 whitespace-nowrap ${
                    item.id === activeItem
                      ? "bg-[var(--acid)] text-black border-[var(--acid)] font-bold shadow-md"
                      : "bg-transparent text-[var(--muted)] border-[var(--line)] hover:text-[var(--ink)]"
                  }`}
                  onClick={() => {
                    playMechanicalSound(soundOn, 210);
                    setActiveItem(item.id);
                  }}
                >
                  <span className="text-[10px] opacity-70">{item.no}</span>
                  <span>{item.name.toUpperCase()}</span>
                </button>
              ))}
            </div>

            {/* Selected Discipline Inspector Card - Full Width */}
            <div className="bg-[var(--surface-2)] border border-[var(--line)] rounded-md p-6 md:p-8 space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[var(--line)] pb-4">
                <div>
                  <span className="mono text-[10px] text-[var(--acid)] font-bold block mb-1">
                    // DISCIPLINE {selectedService.no} OF 07 — {selectedService.tagline.toUpperCase()}
                  </span>
                  <h3 className="text-2xl md:text-3xl font-sans font-medium text-[var(--ink)]">
                    {selectedService.name}
                  </h3>
                </div>
                <a href="#estimator" className="arrow-link text-xs shrink-0 self-start sm:self-auto" onMouseEnter={() => playMechanicalSound(soundOn, 280)}>
                  Inquire For This Build <ArrowUpRight size={15} />
                </a>
              </div>

              <p className="text-sm md:text-base text-[var(--muted)] leading-relaxed max-w-4xl">
                {selectedService.description}
              </p>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-4 border-t border-[var(--line)]">
                <div>
                  <h4 className="mono text-xs text-[var(--ink)] font-bold mb-2">// SUITABLE USE CASES</h4>
                  <p className="text-xs text-[var(--muted)] leading-relaxed">{selectedService.suitableFor}</p>
                </div>
                <div>
                  <h4 className="mono text-xs text-[var(--ink)] font-bold mb-2">// COMMON LAYOUT &amp; PAGES</h4>
                  <p className="text-xs text-[var(--muted)] leading-relaxed">{selectedService.commonPages}</p>
                </div>
                <div>
                  <h4 className="mono text-xs text-[var(--ink)] font-bold mb-2">// KEY FEATURES</h4>
                  <ul className="space-y-1.5">
                    {selectedService.features.map((feat) => (
                      <li key={feat} className="text-xs text-[var(--muted)] flex items-start gap-1.5">
                        <Check size={12} className="text-[var(--acid)] shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="pt-4 border-t border-[var(--line)] flex flex-wrap items-center gap-2">
                <span className="mono text-[10px] text-[var(--muted)] uppercase">RECOMMENDED STACK:</span>
                {selectedService.techStack.map((tech) => (
                  <span key={tech} className="mono text-[10px] px-2.5 py-1 bg-[var(--surface)] border border-[var(--line)] rounded-xs text-[var(--ink)] font-medium">
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 004 / ALL 7 DISCIPLINES EXPANDABLE MATRIX */}
        <section id="matrix" className="about-section section-grid">
          <div className="mono section-index">004 / MATRIX</div>
          <div className="spec-content space-y-4 min-w-0">
            <h2>All 7 Development<br />&amp; Management <em>Disciplines.</em></h2>
            <div className="space-y-3 mt-6">
              {serviceItems.map((item) => {
                const isExpanded = !!expandedItems[item.id];
                return (
                  <div key={item.id} className="bg-[var(--surface)] border border-[var(--line)] rounded-md overflow-hidden transition-all">
                    <button
                      type="button"
                      className="w-full p-5 text-left flex items-center justify-between cursor-pointer hover:bg-[var(--surface-2)] transition-colors"
                      onClick={() => toggleExpand(item.id)}
                    >
                      <div className="flex items-center gap-3">
                        <span className="mono text-xs text-[var(--acid)] font-bold">{item.no}</span>
                        <h3 className="text-lg font-sans font-medium text-[var(--ink)]">{item.name}</h3>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="mono text-[9px] text-[var(--muted)] uppercase px-2 py-0.5 bg-[var(--surface-2)] border border-[var(--line)] hidden sm:inline">
                          {item.tagline}
                        </span>
                        {isExpanded ? <Minus size={16} className="text-[var(--acid)]" /> : <Plus size={16} className="text-[var(--muted)]" />}
                      </div>
                    </button>

                    {isExpanded && (
                      <div className="p-5 pt-0 border-t border-[var(--line)] space-y-4 bg-[var(--surface-2)]/50">
                        <p className="text-xs text-[var(--muted)] leading-relaxed pt-3">{item.description}</p>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                          <div>
                            <span className="mono text-[10px] text-[var(--acid)] font-bold block mb-1">SUITABLE USE CASES:</span>
                            <span className="text-[var(--muted)]">{item.suitableFor}</span>
                          </div>
                          <div>
                            <span className="mono text-[10px] text-[var(--acid)] font-bold block mb-1">RECOMMENDED STACK:</span>
                            <div className="flex flex-wrap gap-1.5 pt-0.5">
                              {item.techStack.map((t) => (
                                <span key={t} className="mono text-[9px] px-2 py-0.5 bg-[var(--surface)] border border-[var(--line)] rounded-xs">
                                  {t}
                                </span>
                              ))}
                            </div>
                          </div>
                        </div>
                        <div className="pt-2 flex justify-between items-center">
                          <a href="#estimator" className="mono text-[10px] text-[var(--acid)] hover:underline inline-flex items-center gap-1 font-bold">
                            <span>INQUIRE FOR THIS BUILD →</span>
                          </a>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* 005 / 5-STEP STANDARD DEV PIPELINE */}
        <section id="pipeline" className="about-section section-grid">
          <div className="mono section-index">005 / PIPELINE</div>
          <div className="spec-content">
            <h2>5-Step Web Engineering<br /><em>Pipeline.</em></h2>
          </div>
          <div className="spec-pipeline-grid">
            {[
              ["01", "BLUEPRINTING", "Business goals, sitemap architecture, content requirements, and platform selection."],
              ["02", "CALIBRATION", "Responsive UI layouts, Swiss typography hierarchy, and component specs."],
              ["03", "ENGINEERING", "Clean frontend & backend development using modern frameworks and standards."],
              ["04", "SPEED & SEO", "Lighthouse optimization, asset compression, 301 redirects, and testing."],
              ["05", "DEPLOYMENT", "Domain DNS mapping, SSL installation, edge caching setup, and maintenance."],
            ].map(([num, title, desc]) => (
              <div key={num} className="bg-[var(--surface)] border border-[var(--line)] p-5 rounded-xs flex flex-col justify-between hover:border-[var(--acid)] transition-all">
                <div>
                  <span className="mono text-xs text-[var(--acid)] font-bold block mb-2">{num}</span>
                  <h4 className="font-mono text-xs font-bold text-[var(--ink)] mb-1">{title}</h4>
                  <p className="text-xs text-[var(--muted)] leading-relaxed">{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 006 / INTAKE ESTIMATOR SECTION */}
        <section id="estimator" className="contact-section section-grid">
          <div className="mono section-index">006 / PROJECT ESTIMATOR</div>
          <div className="contact-copy">
            <h2>Estimate Your<br />Website <em>Specs.</em></h2>
            <p>Fill out our secure, step-by-step telemetry estimator for Website Development &amp; Management. We will analyze your specifications and respond within 2 working days.</p>
            <div className="contact-direct">
              <a href="mailto:hello@googly.dev">hello@googly.dev <ArrowUpRight size={16} /></a>
              <button onClick={copyEmail}>{copied ? <Check size={15} /> : <Copy size={15} />} {copied ? "COPIED" : "COPY ADDRESS"}</button>
            </div>
          </div>

          <form className="inquiry-form" onSubmit={submitInquiry}>
            <div className="estimator-progress">
              <span>ESTIMATOR STEP {formStep} OF 3</span>
              <div className="estimator-progress-bar">
                <div 
                  className="estimator-progress-fill" 
                  style={{ width: `${formStep === 4 ? 100 : (formStep - 1) * 50}%` }} 
                />
              </div>
              <span>{formStep === 4 ? "COMPLETE" : `${Math.round((formStep - 1) * 50)}%`}</span>
            </div>

            {formStep === 1 && (
              <div className="estimator-step">
                <fieldset>
                  <legend>01 / CORE INTAKE DETAILS</legend>
                  <div className="field-grid">
                    <label>FULL NAME *
                      <input 
                        required 
                        type="text" 
                        value={formData.name} 
                        onChange={(e) => handleFormChange("name", e.target.value)}
                        placeholder="Your name" 
                      />
                    </label>
                    <label>BUSINESS / BRAND NAME *
                      <input 
                        required 
                        type="text" 
                        value={formData.businessName} 
                        onChange={(e) => handleFormChange("businessName", e.target.value)}
                        placeholder="e.g. Acme Corp" 
                      />
                    </label>
                  </div>
                  <div className="field-grid" style={{ paddingTop: "12px" }}>
                    <label>EMAIL ADDRESS *
                      <input 
                        required 
                        type="email" 
                        value={formData.email} 
                        onChange={(e) => handleFormChange("email", e.target.value)}
                        placeholder="you@domain.com" 
                      />
                    </label>
                    <label>PHONE NUMBER *
                      <input 
                        required 
                        type="tel" 
                        value={formData.phone} 
                        onChange={(e) => handleFormChange("phone", e.target.value)}
                        placeholder="Contact number" 
                      />
                    </label>
                  </div>
                  
                  {/* Required Services Dropdown (Form-Native Style) */}
                  <div className="wide-field relative" style={{ paddingTop: "14px" }}>
                    <label style={{ display: "block", marginBottom: "4px", color: "var(--muted)", fontSize: "10px", font: "10px 'DM Mono', monospace" }}>
                      REQUIRED SERVICES * (SELECT ALL THAT APPLY)
                    </label>

                    <button
                      type="button"
                      style={{
                        width: "100%",
                        textAlign: "left",
                        background: "transparent",
                        border: "0",
                        borderBottom: `1px solid ${servicesDropdownOpen ? "var(--acid)" : "var(--line)"}`,
                        borderRadius: "0",
                        padding: "8px 0",
                        color: formData.requiredServices.length > 0 ? "var(--ink)" : "var(--muted)",
                        fontSize: "13px",
                        fontFamily: "'DM Mono', monospace",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        cursor: "pointer",
                        transition: "border-color .18s var(--ease-out)"
                      }}
                      onClick={() => setServicesDropdownOpen(!servicesDropdownOpen)}
                    >
                      <span>
                        {formData.requiredServices.length === 0
                          ? "SELECT REQUIRED SERVICES..."
                          : `${formData.requiredServices.length} SERVICE${formData.requiredServices.length > 1 ? "S" : ""} SELECTED`}
                      </span>
                      <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                        {formData.requiredServices.length > 0 && (
                          <span className="mono" style={{ fontSize: "9px", color: "var(--acid)", background: "var(--surface-2)", padding: "2px 6px" }}>
                            {formData.requiredServices.length}
                          </span>
                        )}
                        <ChevronDown size={14} style={{ color: servicesDropdownOpen ? "var(--acid)" : "var(--muted)", transform: servicesDropdownOpen ? "rotate(180deg)" : "rotate(0deg)", transition: "transform 0.2s, color 0.2s" }} />
                      </div>
                    </button>

                    {servicesDropdownOpen && (
                      <div
                        style={{
                          position: "absolute",
                          left: 0,
                          right: 0,
                          top: "100%",
                          marginTop: "4px",
                          background: "var(--surface)",
                          border: "1px solid var(--line)",
                          boxShadow: "0 12px 30px rgba(0,0,0,0.6)",
                          padding: "12px",
                          zIndex: 50,
                        }}
                      >
                        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(180px, 1fr))", gap: "8px" }}>
                          {ALL_REQUIRED_SERVICES.map((serviceName) => {
                            const isSelected = formData.requiredServices.includes(serviceName);
                            return (
                              <button
                                key={serviceName}
                                type="button"
                                className={`choice-grid ${isSelected ? "selected" : ""}`}
                                style={{
                                  padding: "8px 10px",
                                  fontSize: "10px",
                                  fontFamily: "'DM Mono', monospace",
                                  display: "flex",
                                  alignItems: "center",
                                  justifyContent: "space-between",
                                  textAlign: "left",
                                  cursor: "pointer",
                                  border: `1px solid ${isSelected ? "var(--acid)" : "var(--line)"}`,
                                  background: isSelected ? "var(--acid)" : "var(--surface-2)",
                                  color: isSelected ? "#111" : "var(--ink)",
                                  fontWeight: isSelected ? "bold" : "normal",
                                }}
                                onClick={() => toggleServiceItem(serviceName)}
                              >
                                <span>{serviceName}</span>
                                {isSelected && <Check size={12} style={{ color: "#111" }} />}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    )}
                  </div>
                </fieldset>
                <div className="form-actions">
                  <button type="submit" className="form-button" onMouseEnter={() => playMechanicalSound(soundOn, 240)}>
                    Proceed to Scope Spec →
                  </button>
                </div>
              </div>
            )}

            {formStep === 2 && (
              <div className="estimator-step">
                <fieldset>
                  <legend>02 / SCOPE &amp; TIMELINE</legend>
                  <div className="wide-field">
                    <label>EXPECTED BUDGET RANGE
                      <div className="choice-row">
                        {["< $2,500", "$2,500 - $5,000", "$5,000 - $10,000", "$10,000+"].map((b) => (
                          <button
                            key={b}
                            type="button"
                            className={`choice-grid ${formData.budget === b ? "selected" : ""}`}
                            onClick={() => { playMechanicalSound(soundOn, 220); handleFormChange("budget", b); }}
                          >
                            {b}
                          </button>
                        ))}
                      </div>
                    </label>
                  </div>
                  <div className="wide-field" style={{ paddingTop: "14px" }}>
                    <label>TARGET LAUNCH TIMELINE
                      <div className="choice-row">
                        {["Urgent (< 2 Wks)", "2-4 Weeks", "1-2 Months", "Flexible"].map((t) => (
                          <button
                            key={t}
                            type="button"
                            className={`choice-grid ${formData.timeline === t ? "selected" : ""}`}
                            onClick={() => { playMechanicalSound(soundOn, 220); handleFormChange("timeline", t); }}
                          >
                            {t}
                          </button>
                        ))}
                      </div>
                    </label>
                  </div>
                </fieldset>
                <div className="form-actions flex justify-between">
                  <button type="button" className="utility-button" onClick={() => setFormStep(1)}>
                    ← Back
                  </button>
                  <button type="submit" className="form-button" onMouseEnter={() => playMechanicalSound(soundOn, 260)}>
                    Proceed to Requirements →
                  </button>
                </div>
              </div>
            )}

            {formStep === 3 && (
              <div className="estimator-step">
                <fieldset>
                  <legend>03 / PROJECT DETAILS &amp; GOALS</legend>
                  <div className="wide-field">
                    <label>PROJECT SPECIFICATIONS &amp; GOALS
                      <textarea
                        rows={4}
                        value={formData.details}
                        onChange={(e) => handleFormChange("details", e.target.value)}
                        placeholder="Tell us about your brand goals, target features, current website URL (if any), or design references..."
                      />
                    </label>
                  </div>
                </fieldset>
                <div className="form-actions flex justify-between">
                  <button type="button" className="utility-button" onClick={() => setFormStep(2)}>
                    ← Back
                  </button>
                  <button type="submit" className="form-button highlight" onMouseEnter={() => playMechanicalSound(soundOn, 360)}>
                    Submit Project Proposal Specs →
                  </button>
                </div>
              </div>
            )}

            {formStep === 4 && (
              <div className="estimator-complete text-center py-8 space-y-4">
                <div className="inline-flex p-3 bg-[var(--acid)] text-black rounded-full mb-2">
                  <Check size={28} />
                </div>
                <h3 className="text-2xl font-sans font-medium text-[var(--ink)]">
                  Estimator Specifications Received.
                </h3>
                <p className="text-xs text-[var(--muted)] max-w-md mx-auto leading-relaxed">
                  Thank you, <b>{formData.name}</b>. Our team will review your specifications for <b>{formData.businessName}</b> and send a detailed project scope estimate to <b>{formData.email}</b> within 2 working days.
                </p>
                <div className="pt-4">
                  <button type="button" className="utility-button" onClick={() => { setFormStep(1); setFormData({ ...formData, details: "" }); }}>
                    Submit Another Estimate
                  </button>
                </div>
              </div>
            )}
          </form>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="footer section-grid border-t border-[var(--line)] py-10">
        <div className="footer-brand"><img src="/googley-reticle-logo_fe8804fe.png" alt="" /><span>GOOGLY<sup>®</sup></span></div>
        <div className="footer-legal mono">GOOGLY WEBSITE DEVELOPMENT &amp; CRO TEAM © 2026.<br />ALL SYSTEMS DESIGNED WITH INTENT.</div>
        <div className="footer-health mono"><span>PAGE LOAD: 142MS</span><span>SYS HEALTH: 100%</span></div>
        <div className="footer-links"><a href="#top">BACK TO TOP <ArrowUpRight size={14} /></a><Link href="/">HOME</Link><a href="https://github.com/" target="_blank" rel="noreferrer">GITHUB</a></div>
      </footer>

      {/* MOBILE NAV OVERLAY */}
      {menuOpen && (
        <div className="mobile-menu">
          <div className="mobile-menu-top">
            <span className="brand-word">GOOGLY<sup>®</sup></span>
            <button onClick={() => setMenuOpen(false)} aria-label="Close navigation"><X size={21} /></button>
          </div>
          <nav>
            <Link href="/" onClick={() => setMenuOpen(false)}>
              <span className="mono">00</span> HOME <ArrowUpRight size={22} />
            </Link>
            <a href="/#about" onClick={() => setMenuOpen(false)}>
              <span className="mono">01</span> ABOUT <ArrowUpRight size={22} />
            </a>
            <a href="#work" onClick={() => setMenuOpen(false)}>
              <span className="mono">02</span> CLIENT WORKS <ArrowUpRight size={22} />
            </a>
            <a href="#disciplines" onClick={() => setMenuOpen(false)}>
              <span className="mono">03</span> DISCIPLINES <ArrowUpRight size={22} />
            </a>
            <a href="#pipeline" onClick={() => setMenuOpen(false)}>
              <span className="mono">04</span> PIPELINE <ArrowUpRight size={22} />
            </a>
            <a href="#estimator" onClick={() => setMenuOpen(false)}>
              <span className="mono">05</span> ESTIMATOR <ArrowUpRight size={22} />
            </a>
            <Link href="/about" onClick={() => setMenuOpen(false)}>
              <span className="mono">06</span> ABOUT ME <ArrowUpRight size={22} />
            </Link>
            <Link href="/website-development-management" onClick={() => setMenuOpen(false)}>
              <span className="mono">07</span> WEBSITE DEV <ArrowUpRight size={22} />
            </Link>
          </nav>
        </div>
      )}
    </div>
  );
}
