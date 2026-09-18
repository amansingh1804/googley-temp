import React, { useState, useEffect, useRef } from "react";
import { Link } from "wouter";
import FlowArt, { FlowSection } from "../components/FlowArt";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
gsap.registerPlugin(ScrollTrigger);

import {
  ArrowLeft,
  ArrowUpRight,
  Briefcase,
  Check,
  Code2,
  Copy,
  Database,
  ExternalLink,
  GraduationCap,
  Layers,
  Layout,
  Mail,
  MapPin,
  Menu,
  Moon,
  Phone,
  Server,
  Smartphone,
  Sun,
  Trophy,
  Volume2,
  VolumeX,
  X,
} from "lucide-react";

/* ── Sound ── */
function playSound(on: boolean, pitch = 220) {
  if (!on) return;
  try {
    const AC = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    const ctx = new AC();
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(pitch, ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(pitch * 0.4, ctx.currentTime + 0.04);
    g.gain.setValueAtTime(0.08, ctx.currentTime);
    g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.04);
    osc.connect(g);
    g.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 0.045);
  } catch { /* ignore */ }
}

/* ── Animated counter hook ── */
function useCountUp(target: number, duration = 1800) {
  const [val, setVal] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      obs.disconnect();
      const start = performance.now();
      const tick = (now: number) => {
        const p = Math.min((now - start) / duration, 1);
        setVal(Math.round(p * target));
        if (p < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    }, { threshold: 0.3 });
    obs.observe(el);
    return () => obs.disconnect();
  }, [target, duration]);
  return { val, ref };
}

/* ── Scroll-reveal hook ── */
function useReveal() {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setVisible(true); obs.disconnect(); }
    }, { threshold: 0.12 });
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return { ref, visible };
}

/* ── Data ── */
const skills = {
  "Programming Languages": ["Java", "Python", "JavaScript", "TypeScript", "Kotlin"],
  "Backend Technologies": ["Spring Boot", "FastAPI", "Node.js", "REST APIs", "Microservices"],
  "Frontend Technologies": ["React.js", "Next.js", "Jetpack Compose", "Tailwind CSS", "HTML/CSS"],
  "Databases": ["MySQL", "PostgreSQL", "MongoDB", "Supabase", "NoSQL"],
  "Cloud & Platforms": ["AWS (EC2, S3, RDS)", "Firebase", "Google Cloud", "Docker"],
  "E-Commerce & CMS": ["WordPress", "Shopify", "WooCommerce", "Wix"],
  "API & Security": ["OAuth", "JWT", "RBAC", "Swagger/OpenAPI"],
  "Tools": ["Git", "Postman", "Android Studio", "Docker"],
};

const experience = [
  {
    id: "EXP-001",
    role: "Full Stack Web Developer (Full-Time)",
    company: "The Click Oven",
    period: "May 2026 — Present",
    location: "Bengaluru, Karnataka (On-site)",
    highlights: [
      "Build and scale full-stack e-commerce web applications using React, JavaScript, and Bootstrap, delivering responsive interfaces for 6+ client storefronts.",
      "Customize themes and integrate plugins across 4 e-commerce platforms (WordPress, Shopify, WooCommerce, and Wix).",
      "Design and implement RESTful services in Node.js and FastAPI, including secure OAuth-based authentication flows, powering 15+ production API endpoints.",
      "Manage PostgreSQL and NoSQL databases, reducing average data-retrieval time by ~30%.",
      "Perform SEO optimization using AI-assisted development workflows, increasing organic store traffic by ~20%.",
    ],
    stack: ["React", "Node.js", "FastAPI", "PostgreSQL", "Shopify"],
  },
  {
    id: "EXP-002",
    role: "Android App Development using Generative AI Intern",
    company: "MindMatrixEd",
    period: "Feb 2026 — May 2026",
    location: "VTU Internship — Bengaluru (Remote)",
    highlights: [
      "Created native Android applications using Kotlin and Jetpack Compose, shortening feature development time by ~25% with generative AI tools.",
      "Used Android Studio, Google AI Studio, and Google Cloud Labs to integrate AI-assisted features into 3+ mobile applications.",
      "Integrated Firebase for backend services, authentication, and live data synchronization supporting 1,000+ active users.",
      "Led UI/UX improvements and performance optimization efforts, reducing reported UI bugs by ~35%.",
    ],
    stack: ["Kotlin", "Jetpack Compose", "Firebase", "Google AI Studio"],
  },
  {
    id: "EXP-003",
    role: "Full Stack Developer Intern",
    company: "VortexSoft Innovation",
    period: "May 2025 — Jan 2026",
    location: "Bengaluru, Karnataka",
    highlights: [
      "Developed backend services for GIZMO HRMS platform, including instant messaging, GPS-based time tracking, screen recording, and recruitment workflows supporting 500+ employee records.",
      "Designed an applicant-tracking dashboard with drag-and-drop candidate pipeline management, shrinking recruiter screening time by ~20%.",
      "Shipped FastAPI microservices exposing REST APIs for Word, PDF, and LaTeX document processing, handling 200+ documents daily.",
      "Engineered a Word-to-XML conversion pipeline, achieving 70% structured data extraction accuracy.",
      "Partnered with engineers to resolve production issues, trimming average bug-resolution time by ~15%.",
    ],
    stack: ["FastAPI", "React", "PostgreSQL", "Python", "Docker"],
  },
];

const projects = [
  {
    id: "PRJ-001",
    title: "TrackMate",
    tagline: "Real-Time College Bus Tracking & Notification Platform",
    year: "2026",
    description: "Cross-platform mobile and web app using React Native (Expo), tracking 10+ bus routes in real time with Firebase Authentication and route-delay alerts delivered in under 2 seconds.",
    stack: ["React Native", "Expo", "Firebase", "AsyncStorage"],
    github: "https://github.com/",
  },
  {
    id: "PRJ-002",
    title: "Word To XML App",
    tagline: "Automated Document Processing Pipeline",
    year: "2025",
    description: "FastAPI microservice with a 5-stage NLP pipeline (tokenization, entity recognition, schema mapping, XML generation), achieving 70% structured extraction accuracy with React Native cross-platform app.",
    stack: ["FastAPI", "React Native", "PostgreSQL", "Firebase"],
    github: "https://github.com/",
    live: "#",
  },
  {
    id: "PRJ-003",
    title: "ETRM Trade App",
    tagline: "Trading & Risk Dashboard",
    year: "2025",
    description: "Services for trade ingestion, portfolio management, and live mark-to-market P&L computation, supporting portfolios of 50+ trades with low-latency analytics pipelines.",
    stack: ["Deno", "Hono", "Supabase KV", "TypeScript"],
    github: "https://github.com/",
    live: "#",
  },
  {
    id: "PRJ-004",
    title: "DoKtr G",
    tagline: "Health Record Management System",
    year: "2024",
    description: "Centralized health record system integrating patient data across multiple healthcare providers with RBAC-secured ID-based record retrieval and appointment scheduling.",
    stack: ["React", "Node.js", "PostgreSQL", "JWT"],
    github: "https://github.com/",
    live: "#",
  },
  {
    id: "PRJ-005",
    title: "Vital Track",
    tagline: "Remote Patient Monitoring System",
    year: "2024",
    description: "Scalable REST APIs ingesting live IoT vitals data (ECG, temperature, motion) handling 1,000+ data points per minute with anomaly-detection workflows for automated alerts.",
    stack: ["Node.js", "REST API", "IoT", "WebSocket"],
    github: "https://github.com/",
    live: "#",
  },
];

const stats = [
  { label: "YEARS EXPERIENCE", value: 2, suffix: "+" },
  { label: "PRODUCTION APIS", value: 15, suffix: "+" },
  { label: "PROJECTS SHIPPED", value: 8, suffix: "" },
  { label: "DOMAINS COVERED", value: 4, suffix: "" },
];

/* ══════════════════════════ COMPONENT ══════════════════════════ */
export default function AboutMePage() {
  const [isLight, setIsLight] = useState(false);
  const [soundOn, setSoundOn] = useState(true);
  const [menuOpen, setMenuOpen] = useState(false);
  const [time, setTime] = useState("");
  const [activeSection, setActiveSection] = useState("hero");
  const [copied, setCopied] = useState(false);
  const [activeSkillCat, setActiveSkillCat] = useState<string>("Programming Languages");

  useEffect(() => {
    const update = () => setTime(new Date().toLocaleTimeString("en-US", { hour12: false, hour: "2-digit", minute: "2-digit", second: "2-digit" }));
    update();
    const i = setInterval(update, 1000);
    return () => clearInterval(i);
  }, []);

  useEffect(() => {
    const sections = document.querySelectorAll("section[id]");
    const obs = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) setActiveSection(e.target.id); });
    }, { threshold: 0.25 });
    sections.forEach((s) => obs.observe(s));
    return () => obs.disconnect();
  }, []);

  const toggleTheme = () => { playSound(soundOn, 360); setIsLight((p) => !p); };
  const copyEmail = () => { playSound(soundOn, 300); navigator.clipboard.writeText("asingh432086@gmail.com"); setCopied(true); setTimeout(() => setCopied(false), 2000); };

  /* scroll-reveal refs */
  const heroReveal = useReveal();
  const expReveal = useReveal();
  const skillsReveal = useReveal();
  const projReveal = useReveal();
  const eduReveal = useReveal();

  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const hero = document.getElementById("hero");
      if (!hero) return;

      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      // Disable aggressive parallax on phone view as it breaks the stacked layout
      if (window.matchMedia("(max-width: 768px)").matches) return;

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: hero,
          start: "top top",
          end: `+=${window.innerHeight}`,
          scrub: true,
        },
      });

      // Layer 0: Background video parallax (moves slowly)
      tl.to(".hero-bg-video", { y: -100, ease: "none" }, 0);

      // Layered parallax speeds for hero elements
      tl.to(".hero-main", { y: -200, ease: "none" }, 0);
      tl.to(".hero-stat-row", { y: -100, ease: "none" }, 0);
      tl.to(".platform-strip", { y: -60, ease: "none" }, 0);
      tl.to(".hero-index", { y: -40, opacity: 0, ease: "none" }, 0);
    },
    { scope: containerRef }
  );

  return (
    <div 
      ref={containerRef} 
      className={`googly-shell relative ${isLight ? "light-mode" : "dark-mode dark"}`}
      style={{ "--acid": isLight ? "#dc2626" : "#ff3333" } as React.CSSProperties}
    >
      {/* ── UTILITY RAIL ── */}
      <div className="utility-rail">
        <span>G/{activeSection.toUpperCase()}</span>
        <span>ABOUT — AMAN SINGH</span>
        <span className="rail-status-center">LOCAL / {time || "--:--:--"}</span>
        <span className="rail-scroll-indicator">SCROLL TO CALIBRATE</span>
      </div>

      {/* ── TOPBAR ── */}
      <header className="topbar">
        <Link href="/" className="brand" aria-label="Googly home" onClick={() => playSound(soundOn, 180)}>
          <img src="/googley-reticle-logo_fe8804fe.png" alt="" />
          <span>GOOGLY<sup>®</sup></span>
        </Link>
        <nav className="main-nav hide-tablet" aria-label="Primary navigation">
          <Link href="/" onClick={() => playSound(soundOn, 140)}>[00. HOME]</Link>
          <a href="#hero" onClick={() => playSound(soundOn, 140)}>[01. HERO]</a>
          <a href="#experience" onClick={() => playSound(soundOn, 140)}>[02. EXPERIENCE]</a>
          <a href="#skills" onClick={() => playSound(soundOn, 140)}>[03. SKILLS]</a>
          <a href="#projects" onClick={() => playSound(soundOn, 140)}>[04. PROJECTS]</a>
          <a href="#contact" onClick={() => playSound(soundOn, 140)}>[05. CONTACT]</a>
          <Link href="/about" className="text-[var(--acid)] font-bold" onClick={() => playSound(soundOn, 140)}>[ABOUT ME]</Link>
          <Link href="/website-development-management" className="text-[var(--acid)] font-bold" onClick={() => playSound(soundOn, 140)}>[WEBSITE DEV]</Link>
        </nav>
        <div className="utility-controls">
          <Link href="/" className="utility-button hide-mobile" onClick={() => playSound(soundOn, 150)}>
            <ArrowLeft size={13} /> <span>HOME</span>
          </Link>
          <button className="utility-button hide-mobile" onClick={toggleTheme} aria-label="Toggle color theme">
            {isLight ? <Moon size={13} /> : <Sun size={13} />} <span>THEME</span>
          </button>
          <button className="utility-button hide-mobile" onClick={() => setSoundOn((p) => !p)} aria-label="Toggle interface sound">
            {soundOn ? <Volume2 size={13} /> : <VolumeX size={13} />} <span>SOUND</span>
          </button>
          <button className="menu-button show-tablet" onClick={() => setMenuOpen(true)} aria-label="Open navigation">
            <Menu size={18} />
          </button>
        </div>
      </header>

      {/* ════════════════════ MAIN ════════════════════ */}
      <FlowArt className="relative z-10">

        {/* ── 001 / HERO ── */}
        <FlowSection id="hero" innerClassName="hero section-grid about-hero relative">
          <video 
            className="hero-bg-video absolute left-0 top-0 w-full h-[120%] object-cover -z-10 opacity-30 mix-blend-screen pointer-events-none"
            autoPlay 
            loop 
            muted 
            playsInline
            src="/vecteezy_futuristic-hyperspace-speed-tunnel-light-trail-streaks_8041367.mp4"
          />
          <div className="hero-index mono">001 / PROFILE SPECIFICATION</div>
          <div
            ref={heroReveal.ref}
            className="hero-main"
            style={{ opacity: heroReveal.visible ? 1 : 0, transform: heroReveal.visible ? "none" : "translateY(30px)", transition: "opacity .8s cubic-bezier(.23,1,.32,1), transform .8s cubic-bezier(.23,1,.32,1)" }}
          >
            <div className="available mono"><i /> AVAILABLE FOR HIRE <span>[FULL STACK DEVELOPER]</span></div>
            <h1>Aman Singh.<br /><em>Full Stack</em><br />Developer.</h1>
            <div className="hero-bottom">
              <p>Full Stack Developer with 2+ years building backend systems, RESTful APIs, and frontend applications across HRTech, FinTech, Healthcare, and E-commerce domains.</p>
              <div className="flex flex-wrap items-center gap-4">
                <a className="arrow-link" href="#contact" onMouseEnter={() => playSound(soundOn, 280)}>
                  Get In Touch <ArrowUpRight size={19} />
                </a>
                <a href="#experience" className="mono text-xs text-[var(--muted)] hover:text-[var(--ink)] transition-colors border-b border-[var(--line)] pb-0.5">
                  VIEW EXPERIENCE ↓
                </a>
              </div>
            </div>
          </div>

          {/* Stats Strip */}
          <div className="hero-stat-row">
            {stats.map((s, i) => {
              const c = useCountUp(s.value);
              return (
                <div key={i} ref={c.ref}>
                  <b>{c.val}{s.suffix}</b>
                  <span>{s.label}</span>
                </div>
              );
            })}
          </div>

          <div className="platform-strip">
            <span>HRTECH</span>
            <span>FINTECH</span>
            <span>HEALTHCARE</span>
            <span>E-COMMERCE</span>
            <span>NODE.JS / FASTAPI / REACT / SPRING BOOT</span>
          </div>
        </FlowSection>

        {/* ── 002 / EXPERIENCE ── */}
        <FlowSection id="experience" innerClassName="about-section section-grid">
          <div className="mono section-index">002 / EXPERIENCE</div>
          <div
            ref={expReveal.ref}
            className="spec-content space-y-6 min-w-0"
            style={{ opacity: expReveal.visible ? 1 : 0, transform: expReveal.visible ? "none" : "translateY(30px)", transition: "opacity .7s cubic-bezier(.23,1,.32,1) .1s, transform .7s cubic-bezier(.23,1,.32,1) .1s" }}
          >
            <div>
              <h2>Professional<br /><em>Experience.</em></h2>
              <p className="text-sm text-[var(--muted)] max-w-3xl mt-2">
                2+ years of hands-on experience building production-grade backend systems, RESTful APIs, and frontend applications.
              </p>
            </div>

            <div className="space-y-4">
              {experience.map((exp, idx) => (
                <div key={exp.id} className="exp-card bg-[var(--surface)] border border-[var(--line)] rounded-md overflow-hidden" style={{ animationDelay: `${idx * 100}ms` }}>
                  <div className="p-5 md:p-6">
                    <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 mb-3">
                      <div>
                        <span className="mono text-[10px] text-[var(--acid)] font-bold block mb-1">{exp.id} // {exp.period.toUpperCase()}</span>
                        <h3 className="text-xl md:text-2xl font-sans font-medium text-[var(--ink)] leading-tight">{exp.role}</h3>
                        <span className="mono text-xs text-[var(--muted)] mt-1 block">{exp.company} — {exp.location}</span>
                      </div>
                      <div className="flex items-center gap-1.5 shrink-0 self-start">
                        <Briefcase size={14} className="text-[var(--acid)]" />
                        <span className="mono text-[9px] text-[var(--muted)]">{exp.period.includes("Present") ? "ACTIVE" : "COMPLETED"}</span>
                      </div>
                    </div>

                    <ul className="space-y-2 mt-4">
                      {exp.highlights.map((h, i) => (
                        <li key={i} className="text-xs text-[var(--muted)] flex items-start gap-2 leading-relaxed">
                          <Check size={12} className="text-[var(--acid)] shrink-0 mt-0.5" />
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="pt-4 mt-4 border-t border-[var(--line)] flex flex-wrap gap-1.5">
                      <span className="mono text-[9px] text-[var(--muted)] uppercase mr-1.5">STACK:</span>
                      {exp.stack.map((t) => (
                        <span key={t} className="mono text-[9px] px-2 py-0.5 bg-[var(--surface-2)] border border-[var(--line)] rounded-xs text-[var(--ink)]">{t}</span>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </FlowSection>

        {/* ── 003 / TECHNICAL SKILLS ── */}
        <FlowSection id="skills" innerClassName="about-section section-grid">
          <div className="mono section-index">003 / TECHNICAL ARSENAL</div>
          <div
            ref={skillsReveal.ref}
            className="spec-content space-y-6 min-w-0"
            style={{ opacity: skillsReveal.visible ? 1 : 0, transform: skillsReveal.visible ? "none" : "translateY(30px)", transition: "opacity .7s cubic-bezier(.23,1,.32,1) .1s, transform .7s cubic-bezier(.23,1,.32,1) .1s" }}
          >
            <div>
              <h2>Technical<br /><em>Arsenal.</em></h2>
              <p className="text-sm text-[var(--muted)] max-w-3xl mt-2">
                Proficient across the full stack — from compiled languages and backend frameworks to modern frontend ecosystems and cloud infrastructure.
              </p>
            </div>

            {/* Skill category selector */}
            <div className="flex flex-nowrap sm:flex-wrap gap-2 py-3 border-b border-[var(--line)] border-t overflow-x-auto scrollbar-none">
              {Object.keys(skills).map((cat) => (
                <button
                  key={cat}
                  type="button"
                  className={`mono text-[10px] py-2 px-3 rounded-xs border transition-all cursor-pointer whitespace-nowrap flex items-center gap-2 ${
                    cat === activeSkillCat
                      ? "bg-[var(--acid)] text-black border-[var(--acid)] font-bold shadow-md"
                      : "bg-transparent text-[var(--muted)] border-[var(--line)] hover:text-[var(--ink)]"
                  }`}
                  onClick={() => { playSound(soundOn, 210); setActiveSkillCat(cat); }}
                >
                  {cat === "Programming Languages" && <Code2 size={11} />}
                  {cat === "Backend Technologies" && <Server size={11} />}
                  {cat === "Frontend Technologies" && <Layout size={11} />}
                  {cat === "Databases" && <Database size={11} />}
                  {cat === "Cloud & Platforms" && <Layers size={11} />}
                  {cat === "E-Commerce & CMS" && <Smartphone size={11} />}
                  <span>{cat.toUpperCase()}</span>
                </button>
              ))}
            </div>

            {/* Active skills display */}
            <div className="bg-[var(--surface-2)] border border-[var(--line)] rounded-md p-6 md:p-8">
              <span className="mono text-[10px] text-[var(--acid)] font-bold block mb-4">
                // {activeSkillCat.toUpperCase()} — {(skills as Record<string, string[]>)[activeSkillCat]?.length ?? 0} TECHNOLOGIES
              </span>
              <div className="flex flex-wrap gap-2.5">
                {((skills as Record<string, string[]>)[activeSkillCat] || []).map((skill, i) => (
                  <div
                    key={skill}
                    className="skill-tag bg-[var(--surface)] border border-[var(--line)] rounded-xs px-4 py-2.5 mono text-xs text-[var(--ink)] font-medium hover:border-[var(--acid)] hover:text-[var(--acid)] transition-all cursor-default"
                    style={{ animationDelay: `${i * 60}ms` }}
                  >
                    {skill}
                  </div>
                ))}
              </div>
            </div>

            {/* Full skill grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3 pt-4">
              {Object.entries(skills).map(([cat, items]) => (
                <div key={cat} className="bg-[var(--surface)] border border-[var(--line)] rounded-xs p-4 hover:border-[var(--acid)] transition-colors">
                  <h4 className="mono text-[9px] text-[var(--acid)] font-bold mb-2.5 uppercase">{cat}</h4>
                  <div className="space-y-1">
                    {items.map((s) => (
                      <div key={s} className="text-[11px] text-[var(--muted)] flex items-center gap-1.5">
                        <span className="w-1 h-1 bg-[var(--acid)] rounded-full shrink-0" />
                        {s}
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </FlowSection>

        {/* ── 004 / PROJECTS ── */}
        <FlowSection id="projects" innerClassName="about-section section-grid">
          <div className="mono section-index">004 / PROJECTS</div>
          <div
            ref={projReveal.ref}
            className="spec-content min-w-0"
            style={{ opacity: projReveal.visible ? 1 : 0, transform: projReveal.visible ? "none" : "translateY(30px)", transition: "opacity .7s cubic-bezier(.23,1,.32,1) .1s, transform .7s cubic-bezier(.23,1,.32,1) .1s" }}
          >
            <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-2">
              <div>
                <h2>Engineered<br />&amp; Shipped <em>Projects.</em></h2>
                <p className="text-sm text-[var(--muted)] max-w-md mt-4 leading-relaxed">Production-grade systems built across Healthcare, FinTech, Document Processing, and IoT domains.</p>
              </div>
              <span className="mono text-[9px] text-[var(--muted)] shrink-0">{projects.length} ENTRIES / FILTERED: ALL</span>
            </div>

            {/* Column Headers */}
            <div className="prj-list-head">
              <span>ID</span>
              <span>PROJECT</span>
              <span>DOMAIN</span>
              <span>YEAR</span>
              <span>LINKS</span>
            </div>

            {/* Project Rows */}
            <div className="prj-list">
              {projects.map((p, i) => (
                <article
                  key={p.id}
                  className="prj-row"
                  onMouseEnter={() => playSound(soundOn, 130 + i * 20)}
                  style={{ animationDelay: `${i * 0.07}s` }}
                >
                  {/* Top row: structured columns */}
                  <div className="prj-row-top">
                    <span className="mono text-[10px] text-[var(--acid)]">{p.id}</span>
                    <h3>{p.title}</h3>
                    <span className="mono text-[10px] text-[var(--muted)] hidden md:block">{p.tagline}</span>
                    <span className="mono text-[10px] text-[var(--muted)]">{p.year}</span>
                    <div className="flex gap-1.5">
                      {p.github && (
                        <a href={p.github} target="_blank" rel="noopener noreferrer" aria-label={`GitHub — ${p.title}`} className="prj-link-btn" onClick={() => playSound(soundOn, 350)}>
                          <Code2 size={13} />
                        </a>
                      )}
                      {p.live && (
                        <a href={p.live} target="_blank" rel="noopener noreferrer" aria-label={`Live demo — ${p.title}`} className="prj-link-btn" onClick={() => playSound(soundOn, 350)}>
                          <ArrowUpRight size={13} />
                        </a>
                      )}
                    </div>
                  </div>

                  {/* Bottom row: description + stack */}
                  <div className="prj-row-bottom">
                    <p>{p.description}</p>
                    <div className="prj-stack">
                      {p.stack.map((t) => (
                        <span key={t} className="prj-stack-tag">{t}</span>
                      ))}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </FlowSection>

        {/* ── 005 / EDUCATION & LEADERSHIP ── */}
        <FlowSection id="education" innerClassName="about-section section-grid">
          <div className="mono section-index">005 / EDUCATION & LEADERSHIP</div>
          <div
            ref={eduReveal.ref}
            className="spec-content space-y-6 min-w-0"
            style={{ opacity: eduReveal.visible ? 1 : 0, transform: eduReveal.visible ? "none" : "translateY(30px)", transition: "opacity .7s cubic-bezier(.23,1,.32,1) .1s, transform .7s cubic-bezier(.23,1,.32,1) .1s" }}
          >
            <h2>Education &amp;<br /><em>Leadership.</em></h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Education */}
              <div className="bg-[var(--surface)] border border-[var(--line)] rounded-md p-5 md:p-6 space-y-4 hover:border-[var(--acid)] transition-colors">
                <div className="flex items-center gap-2.5">
                  <div className="w-10 h-10 bg-[var(--acid)] rounded-md flex items-center justify-center">
                    <GraduationCap size={20} className="text-black" />
                  </div>
                  <div>
                    <h3 className="text-lg font-sans font-medium text-[var(--ink)] leading-tight">Bachelor of Engineering</h3>
                    <span className="mono text-[10px] text-[var(--muted)]">DATA SCIENCE</span>
                  </div>
                </div>
                <div className="space-y-1.5">
                  <div className="flex items-center gap-2 text-xs text-[var(--muted)]">
                    <MapPin size={12} className="text-[var(--acid)]" /> AMC Engineering College, Bengaluru
                  </div>
                  <div className="mono text-[10px] text-[var(--muted)]">AUG 2022 — JUL 2026</div>
                </div>
              </div>

              {/* Leadership */}
              <div className="bg-[var(--surface)] border border-[var(--line)] rounded-md p-5 md:p-6 space-y-4 hover:border-[var(--acid)] transition-colors">
                <div className="flex items-center gap-2.5">
                  <div className="w-10 h-10 bg-[var(--acid)] rounded-md flex items-center justify-center">
                    <Trophy size={20} className="text-black" />
                  </div>
                  <div>
                    <h3 className="text-lg font-sans font-medium text-[var(--ink)] leading-tight">Math Club Lead</h3>
                    <span className="mono text-[10px] text-[var(--muted)]">AMC ENGINEERING COLLEGE • 2022 — 2026</span>
                  </div>
                </div>
                <ul className="space-y-2">
                  <li className="text-xs text-[var(--muted)] flex items-start gap-2 leading-relaxed">
                    <Check size={12} className="text-[var(--acid)] shrink-0 mt-0.5" />
                    Led a cross-functional team of 15+ members organizing technical initiatives, ensuring stakeholder alignment and timely execution.
                  </li>
                  <li className="text-xs text-[var(--muted)] flex items-start gap-2 leading-relaxed">
                    <Check size={12} className="text-[var(--acid)] shrink-0 mt-0.5" />
                    Analyzed participation data to design targeted programs, increasing event attendance by ~25%.
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </FlowSection>

        {/* ── 006 / CONTACT ── */}
        <FlowSection id="contact" innerClassName="about-section section-grid">
          <div className="mono section-index">006 / CONTACT</div>
          <div className="spec-content space-y-6 min-w-0">
            <h2>Get In<br /><em>Touch.</em></h2>
            <p className="text-sm text-[var(--muted)] max-w-xl leading-relaxed">
              Interested in working together or have a project in mind? Reach out — I'm always open to new opportunities and collaborations.
            </p>
            <div className="flex flex-wrap gap-3">
              <a href="mailto:asingh432086@gmail.com" className="arrow-link" onMouseEnter={() => playSound(soundOn, 280)}>
                asingh432086@gmail.com <ArrowUpRight size={16} />
              </a>
              <button onClick={copyEmail} className="mono text-[10px] px-3 py-1.5 border border-[var(--line)] bg-transparent text-[var(--muted)] hover:text-[var(--ink)] hover:border-[var(--ink)] transition-all cursor-pointer flex items-center gap-1.5">
                {copied ? <Check size={12} /> : <Copy size={12} />} {copied ? "COPIED" : "COPY EMAIL"}
              </button>
            </div>
            <div className="flex flex-wrap gap-3 pt-4 border-t border-[var(--line)]">
              <a href="tel:+917480876921" className="mono text-xs text-[var(--muted)] hover:text-[var(--acid)] transition-colors flex items-center gap-1.5">
                <Phone size={12} /> +91 7480876921
              </a>
              <a href="https://www.linkedin.com/" target="_blank" rel="noreferrer" className="mono text-xs text-[var(--muted)] hover:text-[var(--acid)] transition-colors flex items-center gap-1.5">
                <ExternalLink size={12} /> LINKEDIN
              </a>
              <a href="https://github.com/" target="_blank" rel="noreferrer" className="mono text-xs text-[var(--muted)] hover:text-[var(--acid)] transition-colors flex items-center gap-1.5">
                <ExternalLink size={12} /> GITHUB
              </a>
            </div>
          </div>
        </FlowSection>
      </FlowArt>

      {/* ── FOOTER ── */}
      <footer className="footer section-grid border-t border-[var(--line)] py-10">
        <div className="footer-brand"><img src="/googley-reticle-logo_fe8804fe.png" alt="" /><span>GOOGLY<sup>®</sup></span></div>
        <div className="footer-legal mono">AMAN SINGH — FULL STACK DEVELOPER © 2026.<br />ALL SYSTEMS DESIGNED WITH INTENT.</div>
        <div className="footer-health mono"><span>PAGE LOAD: 142MS</span><span>SYS HEALTH: 100%</span></div>
        <div className="footer-links"><a href="#top">BACK TO TOP <ArrowUpRight size={14} /></a><Link href="/">HOME</Link><a href="https://github.com/" target="_blank" rel="noreferrer">GITHUB</a></div>
      </footer>

      {/* ── MOBILE NAV ── */}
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
            <a href="#hero" onClick={() => setMenuOpen(false)}>
              <span className="mono">01</span> HERO <ArrowUpRight size={22} />
            </a>
            <a href="#experience" onClick={() => setMenuOpen(false)}>
              <span className="mono">02</span> EXPERIENCE <ArrowUpRight size={22} />
            </a>
            <a href="#skills" onClick={() => setMenuOpen(false)}>
              <span className="mono">03</span> SKILLS <ArrowUpRight size={22} />
            </a>
            <a href="#projects" onClick={() => setMenuOpen(false)}>
              <span className="mono">04</span> PROJECTS <ArrowUpRight size={22} />
            </a>
            <a href="#contact" onClick={() => setMenuOpen(false)}>
              <span className="mono">05</span> CONTACT <ArrowUpRight size={22} />
            </a>
            <Link href="/about" onClick={() => setMenuOpen(false)}>
              <span className="mono">06</span> ABOUT ME <ArrowUpRight size={22} />
            </Link>
            <Link href="/website-development-management" onClick={() => setMenuOpen(false)}>
              <span className="mono">07</span> WEBSITE DEV <ArrowUpRight size={22} />
            </Link>
          </nav>
          <div className="mobile-menu-actions">
            <button onClick={toggleTheme}>{isLight ? <Moon size={13} /> : <Sun size={13} />} THEME</button>
            <button onClick={() => setSoundOn((p) => !p)}>{soundOn ? <Volume2 size={13} /> : <VolumeX size={13} />} SOUND</button>
          </div>
        </div>
      )}
    </div>
  );
}
