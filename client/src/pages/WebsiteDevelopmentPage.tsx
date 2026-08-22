import React, { useState, useEffect } from "react";
import { Link } from "wouter";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  Code2,
  Cpu,
  Globe,
  Layers,
  Layout,
  Lock,
  Menu,
  Moon,
  Plus,
  Rocket,
  ShieldCheck,
  ShoppingBag,
  Smartphone,
  Sun,
  Volume2,
  VolumeX,
  Wrench,
  X,
} from "lucide-react";
import { FlipDiskMatrix } from "../components/FlipDiskMatrix";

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
  const [activeTab, setActiveTab] = useState<"perf" | "arch" | "stack">("perf");
  const [menuOpen, setMenuOpen] = useState(false);
  const [time, setTime] = useState("");

  // Simulated live slider metric
  const [simulatedLoad, setSimulatedLoad] = useState(120);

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

  const toggleTheme = () => {
    playMechanicalSound(soundOn, 360);
    setIsLight((prev) => !prev);
  };

  const selectedService = serviceItems.find((s) => s.id === activeItem) || serviceItems[0];

  return (
    <div className={`googly-shell relative ${isLight ? "light-mode" : "dark-mode dark"}`}>
      {/* Utility Rail */}
      <div className="utility-rail">
        <span>G/003.1</span>
        <span>WEBSITE DEV &amp; MANAGEMENT</span>
        <span className="rail-status-center">LOCAL / {time || "--:--:--"}</span>
        <span className="rail-scroll-indicator">CORE CAPABILITY</span>
      </div>

      {/* Topbar Navigation */}
      <header className="topbar">
        <Link href="/" className="brand" aria-label="Googly home" onClick={() => playMechanicalSound(soundOn, 180)}>
          <img src="/googley-reticle-logo_fe8804fe.png" alt="" />
          <span>GOOGLY<sup>®</sup></span>
        </Link>

        <nav className="main-nav hide-tablet" aria-label="Primary navigation">
          <Link href="/#about" onClick={() => playMechanicalSound(soundOn, 140)}>[01. ABOUT]</Link>
          <Link href="/#work" onClick={() => playMechanicalSound(soundOn, 140)}>[02. WORK]</Link>
          <Link href="/#services" className="text-[var(--acid)]" onClick={() => playMechanicalSound(soundOn, 140)}>[03. SERVICES]</Link>
          <Link href="/#process" onClick={() => playMechanicalSound(soundOn, 140)}>[04. PROCESS]</Link>
          <Link href="/#contact" onClick={() => playMechanicalSound(soundOn, 140)}>[05. ESTIMATOR]</Link>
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
        {/* BREADCRUMB STRIP */}
        <div className="section-grid border-b border-[var(--line)] py-3">
          <div className="mono text-[10px] text-[var(--muted)] flex items-center gap-2 col-span-full">
            <Link href="/" className="hover:text-[var(--acid)] transition-colors">HOME</Link>
            <span>/</span>
            <Link href="/#services" className="hover:text-[var(--acid)] transition-colors">SERVICES</Link>
            <span>/</span>
            <span className="text-[var(--acid)] font-bold">WEBSITE DEVELOPMENT &amp; MANAGEMENT</span>
          </div>
        </div>

        {/* DYNAMIC HERO SECTION */}
        <section className="section-grid py-12 md:py-20 border-b border-[var(--line)] relative overflow-hidden">
          <div className="mono section-index">001 / SERVICE SPECIFICATION</div>
          
          <div className="col-span-1 md:col-span-2 space-y-6">
            <div className="inline-flex items-center gap-2 px-2.5 py-1 bg-[var(--surface-2)] border border-[var(--acid)]/30 rounded-xs">
              <span className="w-2 h-2 rounded-full bg-[var(--acid)] animate-pulse" />
              <span className="mono text-[10px] uppercase text-[var(--acid)] tracking-widest font-bold">
                CAPABILITY 01 // CORE ENGINEERING &amp; MANAGEMENT
              </span>
            </div>

            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-sans font-medium tracking-tight leading-[0.95] max-w-4xl">
              Engineering Resilient Websites &amp; <em>High-Velocity</em> Infrastructure.
            </h1>

            <p className="text-base md:text-lg text-[var(--muted)] max-w-2xl font-sans leading-relaxed">
              From high-converting landing pages and D2C e-commerce stores to custom Next.js web applications and ongoing SLA maintenance — we build for speed, accessibility, and measurable growth.
            </p>

            <div className="pt-4 flex flex-wrap items-center gap-4">
              <a href="/#contact" className="arrow-link" onMouseEnter={() => playMechanicalSound(soundOn, 280)}>
                Request Development Specs <ArrowUpRight size={19} />
              </a>
              <a href="#disciplines" className="mono text-xs text-[var(--muted)] hover:text-[var(--ink)] transition-colors border-b border-[var(--line)] pb-0.5">
                EXPLORE 7 SUB-DISCIPLINES ↓
              </a>
            </div>
          </div>

          {/* DYNAMIC HERO INTERACTIVE CANVAS / TELEMETRY SIMULATOR */}
          <div className="col-span-1 md:col-span-3 lg:col-span-1 mt-8 lg:mt-0 bg-[var(--surface)] border border-[var(--line)] rounded-md p-5 flex flex-col justify-between shadow-2xl relative">
            <div className="flex items-center justify-between border-b border-[var(--line)] pb-3 mb-4">
              <div className="mono text-[10px] text-[var(--muted)] flex items-center gap-2">
                <Cpu size={14} className="text-[var(--acid)]" />
                <span>DYNAMIC TELEMETRY MATRIX</span>
              </div>
              <span className="mono text-[9px] text-[var(--acid)] bg-[#111] px-2 py-0.5 border border-[var(--acid)]/30">
                LIVE / NOMINAL
              </span>
            </div>

            {/* Mode Switcher Tabs */}
            <div className="grid grid-cols-3 gap-1 mb-4">
              {[
                ["perf", "PERFORMANCE"],
                ["arch", "ARCHITECTURE"],
                ["stack", "INTEGRATION"],
              ].map(([key, label]) => (
                <button
                  key={key}
                  type="button"
                  className={`mono text-[9px] py-1.5 px-2 rounded-xs border transition-all cursor-pointer ${
                    activeTab === key
                      ? "bg-[var(--acid)] text-black border-[var(--acid)] font-bold"
                      : "bg-transparent text-[var(--muted)] border-[var(--line)] hover:text-[var(--ink)]"
                  }`}
                  onClick={() => {
                    playMechanicalSound(soundOn, 200);
                    setActiveTab(key as "perf" | "arch" | "stack");
                  }}
                >
                  {label}
                </button>
              ))}
            </div>

            {/* Dynamic Interactive Panel Content */}
            {activeTab === "perf" && (
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-3">
                  <div className="bg-[var(--surface-2)] p-3 border border-[var(--line)] rounded-xs">
                    <span className="mono text-[9px] text-[var(--muted)] block">LIGHTHOUSE SCORE</span>
                    <span className="text-2xl font-bold font-sans text-[var(--acid)]">100/100</span>
                  </div>
                  <div className="bg-[var(--surface-2)] p-3 border border-[var(--line)] rounded-xs">
                    <span className="mono text-[9px] text-[var(--muted)] block">AVG LOAD TIME</span>
                    <span className="text-2xl font-bold font-sans text-[var(--ink)]">{simulatedLoad}ms</span>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <div className="flex justify-between mono text-[10px]">
                    <span className="text-[var(--muted)]">SIMULATE LATENCY:</span>
                    <span className="text-[var(--acid)]">{simulatedLoad}ms</span>
                  </div>
                  <input
                    type="range"
                    min="80"
                    max="450"
                    value={simulatedLoad}
                    onChange={(e) => setSimulatedLoad(Number(e.target.value))}
                    className="w-full accent-[var(--acid)] cursor-pointer"
                  />
                </div>

                <div className="mono text-[9px] text-[var(--muted)] space-y-1 pt-2 border-t border-[var(--line)]">
                  <div className="flex justify-between"><span>[FCP] FIRST CONTENTFUL PAINT:</span><span className="text-[var(--ink)]">0.4s</span></div>
                  <div className="flex justify-between"><span>[LCP] LARGEST CONTENTFUL PAINT:</span><span className="text-[var(--ink)]">0.8s</span></div>
                  <div className="flex justify-between"><span>[CLS] CUMULATIVE LAYOUT SHIFT:</span><span className="text-[var(--ink)]">0.00</span></div>
                </div>
              </div>
            )}

            {activeTab === "arch" && (
              <div className="space-y-3 font-mono text-[10px]">
                <div className="p-2.5 bg-[var(--surface-2)] border border-[var(--line)] rounded-xs flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Globe size={14} className="text-[var(--acid)]" />
                    <span>EDGE CDN / GLOBAL ROUTING</span>
                  </div>
                  <span className="text-[var(--acid)]">ACTIVE</span>
                </div>
                <div className="p-2.5 bg-[var(--surface-2)] border border-[var(--line)] rounded-xs flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <ShieldCheck size={14} className="text-[var(--acid)]" />
                    <span>SSL HARDENING &amp; WAF</span>
                  </div>
                  <span className="text-[var(--acid)]">SECURED</span>
                </div>
                <div className="p-2.5 bg-[var(--surface-2)] border border-[var(--line)] rounded-xs flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Smartphone size={14} className="text-[var(--acid)]" />
                    <span>MOBILE TOUCH OPTIMIZATION</span>
                  </div>
                  <span className="text-[var(--acid)]">100% RESPONSIVE</span>
                </div>
              </div>
            )}

            {activeTab === "stack" && (
              <div className="space-y-2">
                <div className="mono text-[9px] text-[var(--muted)] mb-2">SUPPORTED PLATFORM ENGINES:</div>
                <div className="grid grid-cols-2 gap-2 font-mono text-[10px]">
                  {["Shopify Plus", "WordPress / Woo", "Webflow Studio", "Custom Next.js", "React & Node", "Python / FastAPI"].map((stack) => (
                    <div key={stack} className="p-2 bg-[var(--surface-2)] border border-[var(--line)] rounded-xs flex items-center gap-1.5">
                      <Check size={12} className="text-[var(--acid)]" />
                      <span>{stack}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div className="mt-4 pt-3 border-t border-[var(--line)] flex justify-between items-center mono text-[9px] text-[var(--muted)]">
              <span>EST. 2019 / FULL-STACK</span>
              <span className="text-[var(--acid)]">SYSTEM OK</span>
            </div>
          </div>
        </section>

        {/* HERO STAT STRIP */}
        <div className="platform-strip">
          <span>99+ LIGHTHOUSE TARGET</span>
          <span>100% RESPONSIVE CRAFT</span>
          <span>7 SUB-DISCIPLINES</span>
          <span>0 UNNECESSARY BLOAT</span>
          <span>SHOPIFY / WORDPRESS / WEBFLOW / NEXT.JS</span>
        </div>

        {/* 002 / 7 SUB-DISCIPLINES SHOWCASE */}
        <section id="disciplines" className="section-grid py-16 md:py-24 border-b border-[var(--line)]">
          <div className="mono section-index">002 / SUB-DISCIPLINES</div>
          
          <div className="col-span-full mb-8">
            <h2 className="text-3xl md:text-5xl font-sans font-medium tracking-tight">
              Website Development &amp; Management <em>Capabilities.</em>
            </h2>
            <p className="text-sm md:text-base text-[var(--muted)] max-w-2xl mt-2">
              Select any sub-discipline below to inspect specific layout architectures, common component structures, target use cases, and included feature sets.
            </p>
          </div>

          {/* Sub-discipline Interactive Selector Pills */}
          <div className="col-span-full flex flex-wrap gap-2 mb-10 border-b border-[var(--line)] pb-6">
            {serviceItems.map((item) => {
              const isActive = item.id === activeItem;
              return (
                <button
                  key={item.id}
                  type="button"
                  className={`mono text-xs py-2 px-3 rounded-xs border transition-all cursor-pointer flex items-center gap-2 ${
                    isActive
                      ? "bg-[var(--acid)] text-black border-[var(--acid)] font-bold shadow-md"
                      : "bg-transparent text-[var(--muted)] border-[var(--line)] hover:border-[var(--ink)] hover:text-[var(--ink)]"
                  }`}
                  onClick={() => {
                    playMechanicalSound(soundOn, 210);
                    setActiveItem(item.id);
                  }}
                >
                  <span className="text-[10px] opacity-70">{item.no}</span>
                  <span>{item.name.toUpperCase()}</span>
                </button>
              );
            })}
          </div>

          {/* Selected Discipline Detailed Inspector Card */}
          <div className="col-span-full bg-[var(--surface)] border border-[var(--line)] rounded-md p-6 md:p-10 shadow-2xl relative">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-[var(--line)] pb-6 mb-8">
              <div>
                <span className="mono text-xs text-[var(--acid)] font-bold tracking-widest block mb-1">
                  // DISCIPLINE {selectedService.no} OF 07 — {selectedService.tagline.toUpperCase()}
                </span>
                <h3 className="text-2xl md:text-4xl font-sans font-medium tracking-tight text-[var(--ink)]">
                  {selectedService.name}
                </h3>
              </div>

              <a
                href="/#contact"
                className="arrow-link shrink-0 self-start md:self-auto"
                onMouseEnter={() => playMechanicalSound(soundOn, 280)}
              >
                Inquire For This Build <ArrowUpRight size={17} />
              </a>
            </div>

            <p className="text-base text-[var(--muted)] max-w-3xl leading-relaxed mb-8">
              {selectedService.description}
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-4 border-t border-[var(--line)]">
              {/* Col 1: Suitable For */}
              <div className="space-y-3">
                <div className="mono text-xs text-[var(--ink)] font-bold flex items-center gap-2">
                  <Layout size={14} className="text-[var(--acid)]" />
                  <span>SUITABLE USE CASES</span>
                </div>
                <p className="text-xs text-[var(--muted)] leading-relaxed">
                  {selectedService.suitableFor}
                </p>
              </div>

              {/* Col 2: Common Pages / Components */}
              <div className="space-y-3">
                <div className="mono text-xs text-[var(--ink)] font-bold flex items-center gap-2">
                  <Layers size={14} className="text-[var(--acid)]" />
                  <span>COMMON LAYOUT &amp; PAGES</span>
                </div>
                <p className="text-xs text-[var(--muted)] leading-relaxed">
                  {selectedService.commonPages}
                </p>
              </div>

              {/* Col 3: Key Features */}
              <div className="space-y-3">
                <div className="mono text-xs text-[var(--ink)] font-bold flex items-center gap-2">
                  <Code2 size={14} className="text-[var(--acid)]" />
                  <span>KEY INTEGRATIONS &amp; FEATURES</span>
                </div>
                <ul className="space-y-1.5">
                  {selectedService.features.map((feat) => (
                    <li key={feat} className="text-xs text-[var(--muted)] flex items-start gap-2">
                      <Check size={13} className="text-[var(--acid)] shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Tech Stack Pills */}
            <div className="mt-8 pt-6 border-t border-[var(--line)] flex flex-wrap items-center gap-3">
              <span className="mono text-[10px] text-[var(--muted)] uppercase">RECOMMENDED STACK:</span>
              {selectedService.techStack.map((tech) => (
                <span
                  key={tech}
                  className="mono text-[10px] px-2.5 py-1 bg-[var(--surface-2)] border border-[var(--line)] rounded-xs text-[var(--ink)]"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* 003 / ALL 7 DISCIPLINES GRID */}
        <section className="section-grid py-16 md:py-24 border-b border-[var(--line)]">
          <div className="mono section-index">003 / FULL DISCIPLINE MATRIX</div>
          
          <div className="col-span-full mb-10">
            <h2 className="text-3xl md:text-5xl font-sans font-medium tracking-tight">
              All 7 Development &amp; Management <em>Disciplines.</em>
            </h2>
          </div>

          <div className="col-span-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {serviceItems.map((item) => (
              <div
                key={item.id}
                className="bg-[var(--surface)] border border-[var(--line)] hover:border-[var(--acid)] rounded-md p-6 transition-all group flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="mono text-xs text-[var(--acid)] font-bold">{item.no}</span>
                    <span className="mono text-[9px] text-[var(--muted)] uppercase px-2 py-0.5 bg-[var(--surface-2)] rounded-xs border border-[var(--line)]">
                      SPECIFICATION
                    </span>
                  </div>

                  <h3 className="text-xl font-sans font-medium text-[var(--ink)] group-hover:text-[var(--acid)] transition-colors mb-2">
                    {item.name}
                  </h3>

                  <p className="text-xs text-[var(--muted)] line-clamp-3 leading-relaxed mb-6">
                    {item.description}
                  </p>
                </div>

                <div>
                  <div className="pt-4 border-t border-[var(--line)] flex items-center justify-between">
                    <button
                      type="button"
                      className="mono text-[10px] text-[var(--acid)] hover:underline cursor-pointer flex items-center gap-1"
                      onClick={() => {
                        playMechanicalSound(soundOn, 200);
                        setActiveItem(item.id);
                        document.getElementById("disciplines")?.scrollIntoView({ behavior: "smooth" });
                      }}
                    >
                      <span>INSPECT DETAILS</span>
                      <Plus size={12} />
                    </button>
                    <a href="/#contact" className="mono text-[10px] text-[var(--muted)] hover:text-[var(--ink)] transition-colors">
                      BUILD THIS →
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 004 / 5-STEP STANDARD DEV PIPELINE */}
        <section className="section-grid py-16 md:py-24 border-b border-[var(--line)]">
          <div className="mono section-index">004 / OPERATING SYSTEM</div>
          
          <div className="col-span-full mb-12">
            <h2 className="text-3xl md:text-5xl font-sans font-medium tracking-tight">
              5-Step Web Engineering <em>Pipeline.</em>
            </h2>
            <p className="text-sm md:text-base text-[var(--muted)] max-w-2xl mt-2">
              Every website project follows our instrument-calibrated pipeline to safeguard load speed, SEO integrity, mobile responsiveness, and clean code delivery.
            </p>
          </div>

          <div className="col-span-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {[
              ["01", "BLUEPRINTING & SPECS", "Gathering business goals, sitemap architecture, content requirements, and platform selection."],
              ["02", "LAYOUT CALIBRATION", "Crafting responsive UI layouts, Swiss typography hierarchy, and interactive component specs."],
              ["03", "CODE ENGINEERING", "Clean frontend & backend development using modern frameworks, semantic HTML, and accessibility standards."],
              ["04", "SPEED & SEO TUNING", "Lighthouse optimization, asset compression, 301 redirects, and cross-browser testing."],
              ["05", "DEPLOYMENT & SLA", "Domain DNS mapping, SSL installation, edge caching setup, and ongoing technical maintenance."],
            ].map(([num, title, desc]) => (
              <div key={num} className="bg-[var(--surface)] border border-[var(--line)] p-5 rounded-xs flex flex-col justify-between">
                <div>
                  <span className="mono text-xs text-[var(--acid)] font-bold block mb-3">{num}</span>
                  <h4 className="font-mono text-xs font-bold text-[var(--ink)] mb-2">{title}</h4>
                  <p className="text-xs text-[var(--muted)] leading-relaxed">{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 005 / INTAKE ESTIMATOR CTA */}
        <section className="section-grid py-16 md:py-24">
          <div className="mono section-index">005 / READY TO BUILD</div>
          
          <div className="col-span-full bg-[var(--surface)] border border-[var(--line)] rounded-md p-8 md:p-14 flex flex-col md:flex-row items-center justify-between gap-8 text-center md:text-left shadow-2xl">
            <div className="space-y-3 max-w-2xl">
              <span className="mono text-xs text-[var(--acid)] font-bold tracking-widest block">
                [PROJECT INTAKE OPEN FOR Q3/Q4]
              </span>
              <h2 className="text-3xl md:text-5xl font-sans font-medium tracking-tight text-[var(--ink)]">
                Ready to Build Your <em>Website?</em>
              </h2>
              <p className="text-sm md:text-base text-[var(--muted)] leading-relaxed">
                Submit your website requirements through our step-by-step telemetry estimator. We will analyze your specifications and respond with an exact project proposal within 2 working days.
              </p>
            </div>

            <div className="shrink-0 flex flex-col items-center md:items-end gap-3">
              <a href="/#contact" className="arrow-link text-base" onMouseEnter={() => playMechanicalSound(soundOn, 280)}>
                Launch Intake Estimator <ArrowUpRight size={20} />
              </a>
              <span className="mono text-[10px] text-[var(--muted)]">RESPONSE TIME: &lt; 48 HOURS</span>
            </div>
          </div>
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
            <Link href="/#about" onClick={() => setMenuOpen(false)}>
              <span className="mono">01</span> ABOUT <ArrowUpRight size={22} />
            </Link>
            <Link href="/#work" onClick={() => setMenuOpen(false)}>
              <span className="mono">02</span> WORK <ArrowUpRight size={22} />
            </Link>
            <Link href="/#services" onClick={() => setMenuOpen(false)}>
              <span className="mono">03</span> SERVICES <ArrowUpRight size={22} />
            </Link>
            <Link href="/#contact" onClick={() => setMenuOpen(false)}>
              <span className="mono">04</span> ESTIMATOR <ArrowUpRight size={22} />
            </Link>
          </nav>
        </div>
      )}
    </div>
  );
}
