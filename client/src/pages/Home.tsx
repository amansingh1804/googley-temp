/**
 * Googly page style contract: Instrument-Panel Editorialism.
 * Carbon/bone surfaces, Swiss grotesk headings, monospace telemetry, and calibration-lime signals.
 */
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronDown,
  Copy,
  Disc3,
  Menu,
  Minus,
  Plus,
  Sun,
  Moon,
  Volume2,
  VolumeX,
  X,
} from "lucide-react";
import { FormEvent, useEffect, useMemo, useState } from "react";
import { Link } from "wouter";
import { FlipDiskMatrix } from "../components/FlipDiskMatrix";
import { CarouselStacked } from "../components/CarouselStacked";
import { StudioJukebox } from "../components/StudioJukebox";
import { Turntable } from "../components/Turntable";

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
    featured: false,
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
    featured: true,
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
    featured: true,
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
    featured: false,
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
    featured: false,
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
    featured: false,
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
  { label: "All", count: "06" },
  { label: "Landing Pages", count: "01" },
  { label: "Business Websites", count: "02" },
  { label: "E-Commerce", count: "06" },
  { label: "Portfolios", count: "01" },
  { label: "Custom", count: "02" },
];

type ServiceItem = {
  no: string;
  name: string;
  description: string;
  suitableFor: string;
  commonPages: string;
  features: string[];
};

type ServiceCategory = {
  id: string;
  title: string;
  description: string;
  items: ServiceItem[];
};

const allServiceOptions = [
  {
    group: "Website Development & Management",
    items: [
      "Business Website Development",
      "Landing Page Development",
      "E-commerce Website Development",
      "Portfolio Website Development",
      "Custom Website Development",
      "Website Redesign & Modernization",
      "Website Maintenance & Support"
    ]
  },
  {
    group: "CRO (Conversion Rate Optimization)",
    items: [
      "Conversion Funnel & UX Audits",
      "A/B & Multivariate Testing",
      "Checkout & Cart Flow Engineering",
      "Lead Capture & CTA Placement Tuning",
      "Mobile & Speed Conversion Calibration"
    ]
  }
];

const serviceCategories: ServiceCategory[] = [
  {
    id: "dev-mgmt",
    title: "Website Development & Management",
    description: "End-to-end web engineering, storefront creation, custom web applications, and ongoing platform maintenance.",
    items: [
      {
        no: "01",
        name: "Business Website Development",
        description: "Professional websites designed to communicate your business, explain your services and provide customers with a clear way to connect with you.",
        suitableFor: "Small businesses, service businesses, local businesses, startups, professional companies and corporate businesses.",
        commonPages: "Home, About, Services, Service Details, Team, Projects, Testimonials, FAQ, Contact, Blog.",
        features: ["Contact & Enquiry Forms", "CMS-driven Blog Section", "Galleries & Media Showcase", "Interactive Maps", "Social Platform Linking", "Analytics & Tracking Tools"]
      },
      {
        no: "02",
        name: "Landing Page Development",
        description: "Focused landing pages created for a specific business objective such as lead generation, product launches, campaigns, events or service promotion.",
        suitableFor: "Startups, campaigns, product launches, services, events, personal brands and promotional offers.",
        commonPages: "Headline, value proposition, benefits, features, social proof, testimonials, FAQs, lead form and call to action.",
        features: ["Lead capture & form validation", "Conversion-oriented layout", "Analytics & event tracking", "Third-party automation integration"]
      },
      {
        no: "03",
        name: "E-commerce Website Development",
        description: "Complete online stores for businesses that want to sell products or digital goods online.",
        suitableFor: "D2C brands, retail businesses, fashion, beauty, food, lifestyle, accessories and digital products.",
        commonPages: "Product catalog, product pages, categories, search, filters, shopping cart, checkout, customer accounts.",
        features: ["Product catalog & advanced filters", "Secure checkout & payment integration", "Order management & discounts", "Inventory management", "Platform preference: Shopify or WooCommerce"]
      },
      {
        no: "04",
        name: "Portfolio Website Development",
        description: "Personal websites that present a person's work, experience, skills, projects and professional information.",
        suitableFor: "Developers, designers, photographers, artists, consultants, coaches, creators, freelancers, students and professionals.",
        commonPages: "Home, About, Skills, Experience, Projects, Case Studies, Resume, Testimonials and Contact.",
        features: ["Project galleries & interactive case studies", "Resume & PDF downloads", "Skill charts & timelines", "Direct contact channels"]
      },
      {
        no: "05",
        name: "Custom Website Development",
        description: "Custom websites and web experiences built when a project requires functionality beyond standard website solutions.",
        suitableFor: "SaaS products, web applications, dashboards, custom workflows, API-driven websites and businesses with unique requirements.",
        commonPages: "Dynamic Dashboards, login panels, data visualization, settings, and business process forms.",
        features: ["Secure user authentication & accounts", "Interactive dashboards & APIs", "Database operations", "Technologies: React, Next.js, Node.js, Express, Python, FastAPI, REST APIs, databases"]
      },
      {
        no: "06",
        name: "Website Redesign & Modernization",
        description: "Rebuild or improve an existing website to make it more current, responsive, usable and aligned with the current business requirements.",
        suitableFor: "Outdated websites, slow page speeds, poor mobile rendering, confusing navigations, and weak content layout.",
        commonPages: "Complete restructure, SEO redirect mapping, new style guide integration.",
        features: ["CMS migration & restructure", "Mobile responsiveness improvement", "Performance & speed tuning", "SEO preservation & redirection setup"]
      },
      {
        no: "07",
        name: "Website Maintenance & Support",
        description: "Ongoing website updates and technical support for keeping a website functional and current.",
        suitableFor: "Active businesses requiring updates, security patching, backups, and minor layout modifications.",
        commonPages: "Status dashboards, maintenance briefs, ticketing forms.",
        features: ["Content & copy updates", "Bug fixing & security patches", "Core updates (plugins/platforms)", "Performance improvements & audits"]
      }
    ]
  },
  {
    id: "cro",
    title: "CRO (Conversion Rate Optimization)",
    description: "Data-driven conversion engineering, user journey diagnostics, checkout optimization, and performance tuning to maximize ROI.",
    items: [
      {
        no: "01",
        name: "Conversion Funnel & UX Audits",
        description: "In-depth analysis of site traffic, drop-off points, heatmaps, and user friction barriers to unlock revenue potential.",
        suitableFor: "E-commerce stores, SaaS products, lead generation pages, and high-traffic business sites.",
        commonPages: "Funnel drop-off reports, heatmap recordings, UX friction audit, call-to-action visibility maps.",
        features: ["User behavior tracking & session recording", "Funnel drop-off diagnosis", "Heuristic UX evaluation", "Revenue leak detection"]
      },
      {
        no: "02",
        name: "A/B & Multivariate Testing",
        description: "Data-backed testing of headlines, layouts, offers, and CTAs to scientifically increase conversion rates.",
        suitableFor: "Active marketing campaigns, paid ad landing pages, product launch surfaces, and subscription services.",
        commonPages: "Split hero layouts, headline variants, sticky CTAs, social proof placement tests.",
        features: ["Statistical significance tracking", "Split-URL & element testing", "Dynamic content personalization", "Audience segment targeting"]
      },
      {
        no: "03",
        name: "Checkout & Cart Flow Engineering",
        description: "Streamlining shopping cart steps, guest checkout friction, express payments, and strategic upsells.",
        suitableFor: "Shopify stores, WooCommerce platforms, D2C brands, and digital marketplaces.",
        commonPages: "One-page checkout, progress bar indicators, trust badges, post-purchase upsell modals.",
        features: ["Cart abandonment reduction", "Express payment integrations (Apple Pay, GPay)", "Trust badge & guarantee placement", "Order bump & upsell triggers"]
      },
      {
        no: "04",
        name: "Lead Capture & CTA Placement Tuning",
        description: "Strategic optimization of lead forms, opt-in triggers, value propositions, and interactive lead magnets.",
        suitableFor: "Service businesses, B2B lead generation campaigns, consulting firms, and newsletter signups.",
        commonPages: "Multi-step lead forms, exit-intent modals, value proposition blocks, social proof banners.",
        features: ["Multi-step form friction reduction", "Exit-intent lead capture triggers", "Social proof & review integration", "Micro-copy optimization"]
      },
      {
        no: "05",
        name: "Mobile & Speed Conversion Calibration",
        description: "Core Web Vitals acceleration, instant mobile touch responsiveness, and mobile-first navigation tuning.",
        suitableFor: "Mobile-heavy traffic sites, local business listings, and fast-moving retail brands.",
        commonPages: "Mobile sticky bottom CTA, tap-friendly navigation, instant asset loader.",
        features: ["Core Web Vitals acceleration", "Mobile touch-target widening", "Instant page load caching", "Network payload & asset reduction"]
      }
    ]
  }
];

const platformsData = [
  {
    name: "WordPress",
    desc: "Suitable for business websites, service websites, blogs, content-heavy websites and CMS requirements.",
    workbench: "GUTENBERG / WP"
  },
  {
    name: "Shopify",
    desc: "Suitable for e-commerce stores, D2C brands and product businesses.",
    workbench: "LIQUID / REACT"
  },
  {
    name: "Wix / Wix Studio",
    desc: "Suitable for business websites, service websites, portfolio websites and projects requiring a managed website platform.",
    workbench: "Velo / CMS"
  },
  {
    name: "Webflow",
    desc: "Suitable for marketing websites, creative websites, startup websites and projects requiring controlled visual content management.",
    workbench: "GSAP / CMS"
  },
  {
    name: "Custom Development",
    desc: "Suitable for custom functionality, web applications, SaaS, API integrations, databases and complex workflows.",
    workbench: "NEXT.JS / API"
  }
];

const processSteps = [
  ["01", "Discovery", "Understand the business, audience, website requirements and project goals."],
  ["02", "Planning", "Define the website structure, pages, functionality, technology and project scope."],
  ["03", "Development", "Build the website according to the agreed requirements."],
  ["04", "Testing & Review", "Check functionality, responsiveness, forms, navigation and key user journeys."],
  ["05", "Launch", "Deploy the completed website and provide the required handover or support."]
];

const faqs = [
  {
    q: "What type of websites do you build?",
    a: "We build business websites, landing pages, e-commerce stores, portfolio websites, corporate websites, startup websites and custom web experiences."
  },
  {
    q: "Can you build an e-commerce website?",
    a: "Yes. We can build complete e-commerce websites with product catalogs, carts, checkout, payments, order management and other required functionality."
  },
  {
    q: "Do you work with existing websites?",
    a: "Yes. We can redesign, rebuild, improve or extend existing websites."
  },
  {
    q: "Can you build a custom website?",
    a: "Yes. Custom development is available when a project requires functionality beyond standard website solutions."
  },
  {
    q: "Which platform should I choose?",
    a: "You do not need to decide beforehand. We can recommend a suitable platform or technology based on the project requirements."
  },
  {
    q: "Do you build responsive websites?",
    a: "Yes. Websites are developed to work across desktop, tablet and mobile devices."
  },
  {
    q: "Can you integrate third-party tools?",
    a: "Yes. Depending on the project, we can integrate payment systems, APIs, analytics, CRM systems, forms, maps and other third-party services."
  },
  {
    q: "Do you provide maintenance?",
    a: "Yes. Ongoing maintenance, updates, improvements and technical support can be provided."
  },
  {
    q: "How long does a website take?",
    a: "The timeline depends on the website type, number of pages, functionality, content availability and revision requirements."
  },
  {
    q: "Can you redesign my existing website?",
    a: "Yes. We can evaluate an existing website and rebuild or redesign it according to current requirements."
  },
  {
    q: "Can you build from a Figma design?",
    a: "Yes. Approved designs can be converted into responsive, functional websites."
  }
];

function playMechanicalSound(enabled: boolean, frequency = 160) {
  if (!enabled || typeof window === "undefined") return;
  const AudioContextConstructor = window.AudioContext || (window as typeof window & { webkitAudioContext?: typeof window.AudioContext }).webkitAudioContext;
  if (!AudioContextConstructor) return;
  try {
    const audio = new AudioContextConstructor();
    const oscillator = audio.createOscillator();
    const gain = audio.createGain();
    oscillator.type = "square";
    oscillator.frequency.setValueAtTime(frequency, audio.currentTime);
    gain.gain.setValueAtTime(0.025, audio.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, audio.currentTime + 0.05);
    oscillator.connect(gain);
    gain.connect(audio.destination);
    oscillator.start();
    oscillator.stop(audio.currentTime + 0.05);
  } catch {
    // Sound is an enhancement only; controls remain fully usable without it.
  }
}

function ProjectVisual({ project }: { project: Project }) {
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
  if (project.image) {
    return <img src={project.image} alt={project.title} className="project-image" />;
  }
  return null;
}

export default function Home() {
  const [activeFilter, setActiveFilter] = useState<Category>("All");
  const [isLight, setIsLight] = useState(false);
  const [soundOn, setSoundOn] = useState(true);
  const [menuOpen, setMenuOpen] = useState(false);
  const [time, setTime] = useState("");
  const [activeSection, setActiveSection] = useState("001");
  const [copied, setCopied] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [entered, setEntered] = useState(false);
  const [entryDismissed, setEntryDismissed] = useState(false);

  // Expanded multi-step form state
  const [formStep, setFormStep] = useState(1);
  const [servicesDropdownOpen, setServicesDropdownOpen] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    businessName: "",
    email: "",
    phone: "",
    requiredServices: [] as string[],
    websiteUrl: "",
    websiteRequirement: "New Website",
    numPages: "1-5",
    ecommerceReq: "No",
    requiredFeatures: "",
    platformPreference: "Shopify",
    contentAvailability: "Ready",
    designAvailability: "Ready",
    requiredIntegrations: "",
    expectedTimeline: "ASAP",
    budgetRange: "Under ₹25,000",
    additionalRequirements: ""
  });

  const toggleServiceSelection = (serviceName: string) => {
    setFormData((prev) => {
      const exists = prev.requiredServices.includes(serviceName);
      const updated = exists
        ? prev.requiredServices.filter((s) => s !== serviceName)
        : [...prev.requiredServices, serviceName];
      return { ...prev, requiredServices: updated };
    });
  };

  // Services category & accordion tracking
  const [activeServiceCategory, setActiveServiceCategory] = useState<string>("dev-mgmt");
  const [activeService, setActiveService] = useState<string | null>(null);

  // FAQ accordion state
  const [activeFaq, setActiveFaq] = useState<number | null>(null);

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setTime(new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: false, timeZoneName: "short" }).format(now));
    };
    updateTime();
    const timer = window.setInterval(updateTime, 1000);
    return () => {
      window.clearInterval(timer);
    };
  }, []);

  useEffect(() => {
    const sections = [
      { id: "hero", num: "001" },
      { id: "about", num: "002" },
      { id: "work", num: "003" },
      { id: "services", num: "004" },
      { id: "process", num: "005" },
      { id: "faq", num: "006" },
      { id: "contact", num: "007" },
    ];

    const observerOptions = {
      root: null,
      rootMargin: "-45% 0px -45% 0px",
      threshold: 0,
    };

    const observerCallback = (entries: IntersectionObserverEntry[]) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const match = sections.find((s) => s.id === entry.target.id);
          if (match) {
            setActiveSection(match.num);
          }
        }
      });
    };

    const observer = new IntersectionObserver(observerCallback, observerOptions);

    sections.forEach((s) => {
      const el = document.getElementById(s.id);
      if (el) observer.observe(el);
    });

    return () => {
      observer.disconnect();
    };
  }, []);

  const filteredProjects = useMemo(
    () => (activeFilter === "All" ? projects.filter((p) => p.featured) : projects.filter((project) => project.category === activeFilter)),
    [activeFilter],
  );

  const chooseFilter = (filter: Category) => {
    playMechanicalSound(soundOn, 190);
    setActiveFilter(filter);
  };

  const toggleTheme = () => {
    playMechanicalSound(soundOn, 260);
    setIsLight((value) => !value);
  };

  useEffect(() => {
    if (entered) {
      document.body.style.overflow = "";
      return;
    }
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, [entered]);

  const enterStudio = (withSound: boolean) => {
    if (entered) return;
    if (withSound) {
      setSoundOn(true);
      playMechanicalSound(true, 340);
      window.dispatchEvent(new CustomEvent("googly:enter-studio"));
    } else {
      setSoundOn(false);
    }
    setEntered(true);
    window.setTimeout(() => setEntryDismissed(true), 450);
  };

  const copyEmail = async () => {
    playMechanicalSound(soundOn, 320);
    try {
      await navigator.clipboard.writeText("hello@googly.dev");
    } catch {
      // Handled visually as fallback
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1600);
  };

  const handleFormChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const nextStep = () => {
    playMechanicalSound(soundOn, 220);
    setFormStep((prev) => prev + 1);
  };

  const prevStep = () => {
    playMechanicalSound(soundOn, 180);
    setFormStep((prev) => prev - 1);
  };

  const submitInquiry = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    playMechanicalSound(soundOn, 420);
    setSubmitted(true);
    setFormStep(4); // success step
  };

  const resetForm = () => {
    playMechanicalSound(soundOn, 150);
    setSubmitted(false);
    setFormStep(1);
    setServicesDropdownOpen(false);
    setFormData({
      name: "",
      businessName: "",
      email: "",
      phone: "",
      requiredServices: [],
      websiteUrl: "",
      websiteRequirement: "New Website",
      numPages: "1-5",
      ecommerceReq: "No",
      requiredFeatures: "",
      platformPreference: "Shopify",
      contentAvailability: "Ready",
      designAvailability: "Ready",
      requiredIntegrations: "",
      expectedTimeline: "ASAP",
      budgetRange: "Under ₹25,000",
      additionalRequirements: ""
    });
  };

  return (
    <div className={`googly-shell relative ${isLight ? "light-mode" : "dark-mode dark"}`}>
      {!entryDismissed && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Enter Googly Studio"
          className={`fixed inset-0 z-[100] flex flex-col justify-between bg-[var(--ground)]/95 backdrop-blur-md p-6 md:p-10 transition-opacity duration-500 shadow-[inset_0_0_140px_rgba(182,246,74,0.18)] ${
            entered ? "opacity-0 pointer-events-none" : "opacity-100"
          }`}
          style={{
            backgroundImage: [
              "radial-gradient(circle at 50% 50%, rgba(182, 246, 74, 0.14) 0%, transparent 55%)",
              "radial-gradient(circle at 12% 18%, rgba(182, 246, 74, 0.16) 0%, transparent 38%)",
              "radial-gradient(circle at 88% 18%, rgba(182, 246, 74, 0.14) 0%, transparent 38%)",
              "radial-gradient(circle at 15% 85%, rgba(182, 246, 74, 0.14) 0%, transparent 40%)",
              "radial-gradient(circle at 85% 85%, rgba(182, 246, 74, 0.16) 0%, transparent 40%)",
            ].join(", "),
          }}
        >
          <div className="scan-lines pointer-events-none opacity-40" />

          <div className="relative z-10 flex items-center justify-between mono text-[10px] tracking-[0.2em] uppercase text-[var(--muted)] border-b border-[var(--acid)]/25 pb-4">
            <span className="inline-flex items-center gap-2 text-[var(--ink)] drop-shadow-[0_0_10px_rgba(182,246,74,0.35)]">
              <span className="w-2 h-2 rounded-full bg-[var(--acid)] animate-pulse shadow-[0_0_12px_rgba(182,246,74,0.9)]" />
              G/000 // AUDIO INITIALIZATION
            </span>
            <span className="hidden sm:inline">SOUNDTRACK: AC/DC — BACK IN BLACK</span>
          </div>

          <div className="relative z-10 my-auto mx-auto max-w-xl w-full text-center flex flex-col items-center gap-6">
            <span className="text-xl font-semibold tracking-tight text-[var(--ink)] drop-shadow-[0_0_18px_rgba(182,246,74,0.35)]">
              GOOGLY<sup>®</sup>
            </span>

            <div className="space-y-3">
              <span className="mono text-[10px] uppercase tracking-[0.24em] text-[var(--acid)] block drop-shadow-[0_0_12px_rgba(182,246,74,0.5)]">
                [WEBSITE DEV &amp; CRO STUDIO]
              </span>
              <h2 className="text-4xl sm:text-5xl md:text-6xl font-medium tracking-tight leading-[0.95] text-[var(--ink)] drop-shadow-[0_0_28px_rgba(182,246,74,0.22)]">
                Turn the Deck <em>On.</em>
              </h2>
              <p className="text-sm text-[var(--muted)] max-w-md mx-auto">
                Enter the studio with calibrated soundscape playback and interactive builds.
              </p>
            </div>

            <div className="flex flex-col items-center gap-4 pt-2">
              <button
                type="button"
                autoFocus
                onClick={() => enterStudio(true)}
                className="googly-fm-btn mono text-xs font-bold uppercase tracking-[0.2em] px-7 py-4"
              >
                <Disc3 size={16} className="animate-spin shrink-0" style={{ animationDuration: "3.6s" }} />
                <span>ENTER STUDIO</span>
                <span className="googly-fm-eq" aria-hidden="true">
                  <span />
                  <span />
                  <span />
                </span>
                <ArrowUpRight size={15} className="shrink-0" />
              </button>

              <button
                type="button"
                onClick={() => enterStudio(false)}
                className="mono text-[10px] uppercase tracking-[0.18em] text-[var(--muted)] hover:text-[var(--ink)] transition-colors cursor-pointer underline underline-offset-4"
              >
                Enter without audio
              </button>
            </div>
          </div>

          <div className="relative z-10 flex items-center justify-between mono text-[10px] tracking-[0.16em] uppercase text-[var(--muted)] border-t border-[var(--acid)]/25 pt-4">
            <span>INDIA / WORLDWIDE</span>
            <span>CLICK TO INITIALIZE EXPERIENCE</span>
          </div>
        </div>
      )}
      <div className="utility-rail">
        <span>G/{activeSection.toUpperCase()}</span>
        <span>WEBSITE DEV &amp; CRO STUDIO</span>
        <span className="rail-status-center">LOCAL / {time || "--:--:--"}</span>
        <span className="rail-scroll-indicator">SCROLL TO CALIBRATE</span>
      </div>

      <header className="topbar">
        <a href="#top" className="brand" aria-label="Googly home">
          <img src="/googley-reticle-logo_fe8804fe.png" alt="" />
          <span>GOOGLY<sup>®</sup></span>
        </a>
        <nav className="main-nav hide-tablet" aria-label="Primary navigation">
          <Link href="/">[00. HOME]</Link>
          <a href="#work">[02. WORK]</a>
          <a href="#services">[03. SERVICES]</a>
          <a href="#process">[04. PROCESS]</a>
          <a href="#contact">[05. ESTIMATOR]</a>
          <Link href="/about" className="text-[var(--acid)] font-bold">[ABOUT ME]</Link>
          <Link href="/website-development-management" className="text-[var(--acid)] font-bold">[WEBSITE DEV]</Link>
        </nav>
        <div className="utility-controls">
          <button className="utility-button hide-mobile" onClick={toggleTheme} aria-label="Toggle color theme">
            {isLight ? <Moon size={13} /> : <Sun size={13} />} <span>THEME</span>
          </button>
          <button className="utility-button hide-mobile" onClick={() => { setSoundOn((value) => !value); }} aria-label="Toggle interface sound">
            {soundOn ? <Volume2 size={13} /> : <VolumeX size={13} />} <span>SOUND</span>
          </button>
          <button className="menu-button show-tablet" onClick={() => setMenuOpen(true)} aria-label="Open navigation"><Menu size={18} /></button>
        </div>
      </header>

      <main id="top" className="relative z-10">
        {/* HERO SECTION */}
        <section id="hero" className="hero section-grid">
          <div className="hero-index mono">001 / INTRODUCTION</div>
          <div className="hero-main">
            <div className="available mono"><i /> AVAILABLE FOR NEW PROJECTS <span>[Q3/Q4]</span></div>
            <h1>We turn ambitious<br /><em>designs</em> into resilient,<br />hyper-fast web experiences.</h1>
            <div className="hero-bottom">
              <p>Googly is a team of developers and digital creators specializing in custom website development, e-commerce storefronts, landing pages, and Conversion Rate Optimization (CRO).</p>
              <div className="flex flex-wrap items-center gap-4">
                <a className="arrow-link" href="#contact" onMouseEnter={() => playMechanicalSound(soundOn, 280)}>Get a Project Estimate <ArrowUpRight size={19} /></a>
                <Link href="/website-development-management" className="mono text-xs text-[var(--acid)] hover:underline inline-flex items-center gap-1 font-bold border-b border-[var(--acid)]/40 pb-0.5" onClick={() => playMechanicalSound(soundOn, 220)}>
                  <span>[WEBSITE DEV &amp; MGMT PAGE →]</span>
                </Link>
              </div>
            </div>
          </div>
          <aside className="hero-side relative overflow-hidden">
            {/* Huge Horizontal Background Watermark Text */}
            <div className="absolute inset-0 pointer-events-none flex items-center justify-center overflow-hidden select-none z-0">
              <span className="text-[14vw] md:text-[9vw] font-black tracking-tighter text-white/[0.035] uppercase font-sans whitespace-nowrap">
                SOUNDTRACK
              </span>
            </div>

            {/* Vertical Background Watermark Text */}
            <div className="absolute right-1 top-1/2 -translate-y-1/2 pointer-events-none select-none z-0 hidden sm:block" style={{ writingMode: "vertical-rl", transform: "translateY(-50%) rotate(180deg)" }}>
              <span className="font-mono text-[9px] tracking-[0.4em] uppercase text-white/[0.07] font-semibold whitespace-nowrap">
                GOOGLY STUDIO // ANALOG SOUNDSYSTEM • LIVE AUDIO ENGINE
              </span>
            </div>

            <div className="relative z-10 flex flex-col justify-between h-full w-full">
              <div className="hero-signal">
                <span className="hero-signal-dot" />
                <span className="mono">GOOGLY.STUDIO<br />INDIA / WORLDWIDE</span>
              </div>

              <div className="flex justify-center pt-4 pb-2">
                <a
                  href="#jukebox"
                  className="googly-fm-btn mono text-[10px] font-bold uppercase tracking-[0.2em]"
                  onClick={(e) => {
                    e.preventDefault();
                    if (!soundOn) setSoundOn(true);
                    playMechanicalSound(true, 340);
                    window.dispatchEvent(new CustomEvent("googly:open-jukebox"));
                    document.getElementById("jukebox")?.scrollIntoView({ behavior: "smooth" });
                  }}
                >
                  <Disc3 size={14} className="animate-spin shrink-0" style={{ animationDuration: "4s" }} />
                  <span>GOOGLY / FM</span>
                  <span className="googly-fm-eq" aria-hidden="true">
                    <span />
                    <span />
                    <span />
                  </span>
                  <ArrowUpRight size={13} className="shrink-0" />
                </a>
              </div>

              <div className="my-auto py-2 flex flex-col items-center text-center">
                <span className="font-mono text-[9px] text-[var(--acid)] tracking-[0.25em] uppercase bg-[#111]/80 px-2 py-0.5 border border-[var(--acid)]/30 mb-1.5 inline-block">
                  [STUDIO SOUNDSYSTEM]
                </span>
                <h3 className="font-sans text-xs md:text-sm font-medium text-[var(--ink)] tracking-tight max-w-[280px] leading-snug mb-2">
                  Immerse in the Soundscape as You Explore Our Craft.
                </h3>
                <Turntable soundEnabled={soundOn} waitForEntry={!entered} />
              </div>

              <div className="hero-counter mono">
                <span>001 — 007</span>
                <span>SCROLL / nominal</span>
              </div>
            </div>
          </aside>
          <div className="platform-strip">
            {['SHOPIFY', 'WORDPRESS', 'WEBFLOW', 'CRO & CONVERSION ENGINE', 'CUSTOM / NEXT.JS'].map((item) => <span key={item}>{item}</span>)}
          </div>
          <div className="hero-stat-row">
            <div><b>99+</b><span>LIGHTHOUSE<br />TARGET</span></div>
            <div><b>100%</b><span>RESPONSIVE<br />CRAFT</span></div>
            <div><b>0</b><span>UNNECESSARY<br />BLOAT</span></div>
            <div className="stat-right mono">EST. 2019 / INDEPENDENT</div>
          </div>
        </section>

        {/* TELEMETRY MATRIX CANVAS */}
        <section id="telemetry" className="telemetry-section section-grid">
          <div className="mono section-index">001.5 / CALIBRATION SCREEN</div>
          <div className="telemetry-content relative py-12 md:py-16 flex flex-col items-center justify-center overflow-hidden border-b border-neutral-800">
            {/* Huge Overlapping Background Text */}
            <div className="absolute inset-0 pointer-events-none flex justify-center items-center overflow-hidden select-none">
              <span className="text-[15vw] font-black tracking-tighter text-neutral-200/5 dark:text-white/5 uppercase font-sans">
                CALIBRATE
              </span>
            </div>
            
            {/* Dynamic Flip Disk Matrix */}
            <div className="relative z-10 w-full flex justify-center">
              <FlipDiskMatrix />
            </div>

            {/* Overlapping Text Labels */}
            <div className="absolute bottom-6 left-6 pointer-events-none z-20 flex flex-col gap-0.5">
              <span className="font-mono text-[9px] text-[#B6F64A] tracking-[0.4em] uppercase bg-[#111] px-2 py-0.5 border border-[#B6F64A]/30">
                ACTIVE STATE
              </span>
              <span className="font-mono text-[8px] text-neutral-500 uppercase">
                MATRIX / LIVE / nom
              </span>
            </div>
            
            <div className="absolute top-6 right-6 pointer-events-none z-20 hidden md:block">
              <span className="font-mono text-[8px] text-neutral-500 uppercase tracking-widest bg-neutral-900 px-2 py-0.5 border border-neutral-800">
                [GRID_ALIGNMENT: OPTIMAL]
              </span>
            </div>
          </div>
        </section>

        {/* 002 / ABOUT SECTION */}
        <section id="about" className="about-section section-grid">
          <div className="mono section-index">002 / ABOUT GOOGLY</div>
          <div className="about-content">
            <h2>More Than Just<br />a <em>Website.</em></h2>
            <div className="about-intro-text">
              <p>We’re Googly — a team of web developers and CRO specialists who build high-converting websites and optimize existing digital assets.</p>
              <p>We work closely with clients to combine custom website development with Conversion Rate Optimization (CRO) to turn visitors into long-term customers.</p>
              <p>From full website development and e-commerce storefronts to data-backed CRO audits and funnel optimization, we engineer solutions built for measurable growth.</p>
            </div>
          </div>
        </section>

        {/* 003 / SELECTED WORK */}
        <section id="work" className="work-section">
          <div className="section-heading section-grid">
            <div className="mono section-index">003 / SELECTED WORK</div>
            <div><h2>Good work holds up<br />under <em>pressure.</em></h2></div>
            <p>Each project starts with a different constraint. The common outcome is an interface that feels inevitable, works quickly, and invites movement.</p>
          </div>
          <div className="filter-row" role="tablist" aria-label="Filter projects">
            {filters.map((filter) => (
              <button type="button" key={filter.label} className={activeFilter === filter.label ? "active" : ""} onClick={() => chooseFilter(filter.label)} role="tab" aria-selected={activeFilter === filter.label}>
                <span>{filter.label === "All" ? "ALL" : filter.label.toUpperCase()}</span><b>{filter.count}</b>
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

          <div className="mt-10 flex items-center justify-between flex-wrap gap-4 border-t border-[var(--line)] pt-8">
            <span className="mono text-xs text-[var(--muted)]">
              SHOWING {String(filteredProjects.length).padStart(2, "0")} OF {String(projects.length).padStart(2, "0")} PROJECTS
            </span>
            <Link
              href="/website-development-management#work"
              className="arrow-link"
              onClick={() => playMechanicalSound(soundOn, 280)}
            >
              View All Projects ({String(projects.length).padStart(2, "0")}) <ArrowUpRight size={19} />
            </Link>
          </div>

          {/* Stacked Carousel for All Works */}
          <div className="mt-16 border-t border-[var(--line)] pt-12">
            <div className="mono text-[10px] uppercase tracking-[0.2em] text-[var(--muted)] mb-6">
              [ARCHIVE] / ALL PROJECTS COMPILED
            </div>
            <CarouselStacked />
          </div>
        </section>

        {/* 004 / CAPABILITIES (SERVICES) */}
        <section id="services" className="service-section section-grid">
          <div className="mono section-index">004 / CAPABILITIES</div>
          <div className="service-intro">
            <h2>Services &amp;<br /><em>Platforms.</em></h2>
            <p>Our core engineering capabilities span Website Development &amp; Management and Conversion Rate Optimization (CRO). Select a category and expand any item to view detailed specifications.</p>
            <div className="pt-3">
              <Link
                href="/website-development-management"
                className="arrow-link text-xs font-bold uppercase inline-flex items-center gap-2"
                onClick={() => playMechanicalSound(soundOn, 220)}
              >
                <span>Explore Dedicated Website Dev &amp; Management Page</span>
                <ArrowUpRight size={16} />
              </Link>
            </div>
          </div>
          
          {/* Category Filter Bar / Dropdown Selector */}
          <div className="service-category-bar">
            {serviceCategories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                className={`service-category-btn ${activeServiceCategory === cat.id ? "active" : ""}`}
                onClick={() => {
                  playMechanicalSound(soundOn, 190);
                  setActiveServiceCategory(cat.id);
                  setActiveService(null);
                }}
              >
                <span>{cat.title.toUpperCase()}</span>
                <b className="mono">({String(cat.items.length).padStart(2, "0")})</b>
              </button>
            ))}
            <button
              type="button"
              className={`service-category-btn ${activeServiceCategory === "all" ? "active" : ""}`}
              onClick={() => {
                playMechanicalSound(soundOn, 190);
                setActiveServiceCategory("all");
                setActiveService(null);
              }}
            >
              <span>ALL CAPABILITIES</span>
              <b className="mono">(12)</b>
            </button>
          </div>

          <div className="service-matrix">
            <div className="service-matrix-head mono">
              <span>NO.</span>
              <span>SERVICE TITLE</span>
              <span>DESCRIPTION</span>
              <span></span>
            </div>
            {(activeServiceCategory === "all"
              ? serviceCategories.flatMap((cat) => cat.items.map((item) => ({ ...item, categoryId: cat.id, categoryTitle: cat.title })))
              : (serviceCategories.find((cat) => cat.id === activeServiceCategory)?.items || []).map((item) => ({ ...item, categoryId: activeServiceCategory, categoryTitle: "" }))
            ).map((service) => {
              const itemKey = `${service.categoryId}-${service.no}`;
              const isActive = activeService === itemKey;
              return (
                <div key={itemKey} style={{ display: "contents" }}>
                  <div 
                    className={`service-matrix-row ${isActive ? "active" : ""}`}
                    onClick={() => {
                      playMechanicalSound(soundOn, 210);
                      setActiveService(isActive ? null : itemKey);
                    }}
                  >
                    <span className="mono">{service.no}</span>
                    <div className="service-title-col">
                      <h3>{service.name}</h3>
                      {activeServiceCategory === "all" && service.categoryTitle && (
                        <span className="mono text-[9px] uppercase tracking-wider text-[var(--acid)] block mt-1">{service.categoryTitle}</span>
                      )}
                    </div>
                    <div className="service-desc-col">
                      <p>{service.description}</p>
                    </div>
                    <div className="service-trigger-icon">
                      <Plus size={16} />
                    </div>
                  </div>
                  <div className="service-details-panel">
                    <div className="service-meta-grid">
                      <div className="service-meta-col">
                        <h4>Suitable For</h4>
                        <p>{service.suitableFor}</p>
                      </div>
                      <div className="service-meta-col">
                        <h4>Common Layout / Components</h4>
                        <p>{service.commonPages}</p>
                      </div>
                      <div className="service-meta-col">
                        <h4>Key Integrations &amp; Features</h4>
                        <ul>
                          {service.features.map((feat) => (
                            <li key={feat}>{feat}</li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Platforms & Technologies sub-section */}
          <div className="supporting-platforms-title">Platforms &amp; Technologies</div>
          <div className="supporting-platforms-grid">
            {platformsData.map((plat) => (
              <div className="platform-card" key={plat.name}>
                <div>
                  <h4>{plat.name}</h4>
                  <p>{plat.desc}</p>
                </div>
                <span>{plat.workbench}</span>
              </div>
            ))}
          </div>
        </section>

        {/* 005 / OPERATING SYSTEM */}
        <section id="process" className="process-section">
          <div className="process-head section-grid">
            <div className="mono section-index">005 / OPERATING SYSTEM</div>
            <h2>Standard Dev<br /><em>Pipeline.</em></h2>
            <p>From initial blueprint to release calibration, every build goes through five checks to safeguard speed, accessibility, and clean deployment.</p>
          </div>
          <div className="process-list">
            {processSteps.map(([number, title, description]) => (
              <article key={number} onMouseEnter={() => playMechanicalSound(soundOn, 110)}>
                <span className="process-no mono">{number}</span>
                <div className="process-title">
                  <h3>{title}</h3>
                  <Plus size={19} />
                </div>
                <p>{description}</p>
              </article>
            ))}
          </div>
        </section>

        {/* 006 / FAQ SECTION */}
        <section id="faq" className="faq-section section-grid">
          <div className="mono section-index">006 / QUESTIONS</div>
          <div className="faq-content">
            <h2>Frequently Asked<br /><em>Telemetry.</em></h2>
            <div className="faq-accordion">
              {faqs.map((faq, idx) => {
                const isActive = activeFaq === idx;
                return (
                  <div key={idx} className={`faq-item ${isActive ? "active" : ""}`}>
                    <button 
                      className="faq-question"
                      onClick={() => {
                        playMechanicalSound(soundOn, 160);
                        setActiveFaq(isActive ? null : idx);
                      }}
                      aria-expanded={isActive}
                    >
                      <span>{faq.q}</span>
                      <div className="faq-icon"><Plus size={16} /></div>
                    </button>
                    <div className="faq-answer">
                      <p>{faq.a}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* 007 / ESTIMATOR & INTAKE SECTION */}
        <section id="contact" className="contact-section section-grid">
          <div className="mono section-index">007 / PROJECT ESTIMATOR</div>
          <div className="contact-copy">
            <h2>Estimate Your<br />Project <em>Specs.</em></h2>
            <p>Fill out our secure, step-by-step telemetry estimator. We will analyze your specifications and respond with an estimate within 2 working days.</p>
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

                    {/* Form-styled Trigger Line */}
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

                    {/* Dropdown Panel */}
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
                          padding: "14px",
                          zIndex: 50,
                          maxHeight: "320px",
                          overflowY: "auto",
                          boxShadow: "0 16px 36px rgba(0,0,0,0.6)"
                        }}
                      >
                        {allServiceOptions.map((cat) => (
                          <div key={cat.group} style={{ marginBottom: "14px" }}>
                            <span className="mono" style={{ display: "block", fontSize: "9px", color: "var(--acid)", letterSpacing: ".08em", marginBottom: "8px", borderBottom: "1px dashed var(--line)", paddingBottom: "4px" }}>
                              // {cat.group.toUpperCase()}
                            </span>
                            <div className="choice-grid">
                              {cat.items.map((service) => {
                                const isChecked = formData.requiredServices.includes(service);
                                return (
                                  <button
                                    type="button"
                                    key={service}
                                    className={isChecked ? "selected" : ""}
                                    onClick={() => toggleServiceSelection(service)}
                                  >
                                    {isChecked && <Check size={10} />}
                                    {service}
                                  </button>
                                );
                              })}
                            </div>
                          </div>
                        ))}

                        <div style={{ paddingTop: "8px", borderTop: "1px solid var(--line)", display: "flex", justifyContent: "flex-end" }}>
                          <button
                            type="button"
                            style={{
                              background: "var(--acid)",
                              color: "#111",
                              border: "0",
                              padding: "5px 12px",
                              font: "10px 'DM Mono', monospace",
                              fontWeight: "600",
                              cursor: "pointer",
                              letterSpacing: ".05em"
                            }}
                            onClick={() => setServicesDropdownOpen(false)}
                          >
                            CONFIRM SELECTION ({formData.requiredServices.length})
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                </fieldset>
                
                <div className="step-navigation">
                  <div />
                  <button 
                    type="button" 
                    className="step-nav-btn primary-btn" 
                    onClick={nextStep}
                    disabled={!formData.name || !formData.businessName || !formData.email || !formData.phone || formData.requiredServices.length === 0}
                  >
                    CONTINUE TO SPECS <ArrowRight size={14} />
                  </button>
                </div>
              </div>
            )}

            {formStep === 2 && (
              <div className="estimator-step">
                <fieldset>
                  <legend>02 / WEBSITE SPECIFICATIONS</legend>
                  <label>PROJECT TYPE
                    <div className="choice-grid" style={{ marginTop: "4px", marginBottom: "16px" }}>
                      {[
                        "New Website", "Landing Page", "E-commerce Website", 
                        "Portfolio Website", "Website Redesign", "Custom Website", 
                        "Website Maintenance", "Other"
                      ].map((type) => (
                        <button
                          type="button"
                          key={type}
                          className={formData.websiteRequirement === type ? "selected" : ""}
                          onClick={() => handleFormChange("websiteRequirement", type)}
                        >
                          {formData.websiteRequirement === type && <Check size={10} />}
                          {type}
                        </button>
                      ))}
                    </div>
                  </label>

                  <label>PLATFORM PREFERENCE
                    <div className="choice-grid" style={{ marginTop: "4px", marginBottom: "16px" }}>
                      {["Shopify", "WordPress", "Webflow", "Wix Studio", "Custom Development", "Open / Not Sure"].map((plat) => (
                        <button
                          type="button"
                          key={plat}
                          className={formData.platformPreference === plat ? "selected" : ""}
                          onClick={() => handleFormChange("platformPreference", plat)}
                        >
                          {formData.platformPreference === plat && <Check size={10} />}
                          {plat}
                        </button>
                      ))}
                    </div>
                  </label>

                  <div className="field-grid">
                    <label>NUMBER OF PAGES
                      <input 
                        type="text" 
                        value={formData.numPages} 
                        onChange={(e) => handleFormChange("numPages", e.target.value)}
                        placeholder="e.g. 5 pages" 
                      />
                    </label>
                    <label>E-COMMERCE REQUIREMENT
                      <div className="choice-grid" style={{ marginTop: "4px" }}>
                        {["Yes", "No", "Not Sure"].map((opt) => (
                          <button
                            type="button"
                            key={opt}
                            className={formData.ecommerceReq === opt ? "selected" : ""}
                            onClick={() => handleFormChange("ecommerceReq", opt)}
                          >
                            {opt}
                          </button>
                        ))}
                      </div>
                    </label>
                  </div>

                  <div className="field-grid" style={{ paddingTop: "12px" }}>
                    <label>CONTENT AVAILABILITY
                      <div className="choice-grid" style={{ marginTop: "4px" }}>
                        {["Ready", "In Progress", "Need Help"].map((opt) => (
                          <button
                            type="button"
                            key={opt}
                            className={formData.contentAvailability === opt ? "selected" : ""}
                            onClick={() => handleFormChange("contentAvailability", opt)}
                          >
                            {opt}
                          </button>
                        ))}
                      </div>
                    </label>
                    <label>DESIGN AVAILABILITY
                      <div className="choice-grid" style={{ marginTop: "4px" }}>
                        {["Ready", "In Progress", "Need Help"].map((opt) => (
                          <button
                            type="button"
                            key={opt}
                            className={formData.designAvailability === opt ? "selected" : ""}
                            onClick={() => handleFormChange("designAvailability", opt)}
                          >
                            {opt}
                          </button>
                        ))}
                      </div>
                    </label>
                  </div>
                </fieldset>

                <div className="step-navigation">
                  <button type="button" className="step-nav-btn" onClick={prevStep}>
                    BACK
                  </button>
                  <button type="button" className="step-nav-btn primary-btn" onClick={nextStep}>
                    CONTINUE TO BUDGET <ArrowRight size={14} />
                  </button>
                </div>
              </div>
            )}

            {formStep === 3 && (
              <div className="estimator-step">
                <fieldset>
                  <legend>03 / BUDGET &amp; TIMELINE</legend>
                  
                  <label>BUDGET RANGE
                    <div className="choice-grid" style={{ marginTop: "4px", marginBottom: "16px" }}>
                      {["Under ₹25,000", "₹25,000–₹50,000", "₹50,000–₹1,00,000", "₹1,00,000+", "Not Sure Yet"].map((bud) => (
                        <button
                          type="button"
                          key={bud}
                          className={formData.budgetRange === bud ? "selected" : ""}
                          onClick={() => handleFormChange("budgetRange", bud)}
                        >
                          {formData.budgetRange === bud && <Check size={10} />}
                          {bud}
                        </button>
                      ))}
                    </div>
                  </label>

                  <label>EXPECTED TIMELINE
                    <div className="choice-grid" style={{ marginTop: "4px", marginBottom: "16px" }}>
                      {["ASAP", "Within 1 Month", "1–3 Months", "3+ Months", "Not Sure"].map((timeOpt) => (
                        <button
                          type="button"
                          key={timeOpt}
                          className={formData.expectedTimeline === timeOpt ? "selected" : ""}
                          onClick={() => handleFormChange("expectedTimeline", timeOpt)}
                        >
                          {formData.expectedTimeline === timeOpt && <Check size={10} />}
                          {timeOpt}
                        </button>
                      ))}
                    </div>
                  </label>

                  <label className="wide-field">REQUIRED INTEGRATIONS / OTHER SPECS
                    <textarea 
                      value={formData.requiredIntegrations} 
                      onChange={(e) => handleFormChange("requiredIntegrations", e.target.value)}
                      rows={2} 
                      placeholder="e.g. CRM syncing, payment gateway preference, Figma links..." 
                    />
                  </label>

                  <label className="wide-field" style={{ display: "block", marginTop: "12px" }}>ADDITIONAL REQUIREMENTS
                    <textarea 
                      value={formData.additionalRequirements} 
                      onChange={(e) => handleFormChange("additionalRequirements", e.target.value)}
                      rows={2} 
                      placeholder="Tell us more about the project context and problem." 
                    />
                  </label>
                </fieldset>

                <div className="step-navigation">
                  <button type="button" className="step-nav-btn" onClick={prevStep}>
                    BACK
                  </button>
                  <button type="submit" className="step-nav-btn primary-btn">
                    SUBMIT SPECS <Check size={14} />
                  </button>
                </div>
              </div>
            )}

            {formStep === 4 && (
              <div className="estimator-step">
                <div className="estimator-summary-box resolve-in">
                  <h3>LEAD TELEMETRY SENT</h3>
                  <div className="lead-telemetry">
{`[SYSTEM STATUS: TRANSMITTED SUCCESSFULLY]
-----------------------------------------
NAME: ${formData.name}
COMPANY: ${formData.businessName}
EMAIL: ${formData.email}
PHONE: ${formData.phone}
REQUIRED SERVICES: ${formData.requiredServices.join(", ") || "None"}
TYPE: ${formData.websiteRequirement}
PLATFORM PREF: ${formData.platformPreference}
PAGES: ${formData.numPages}
E-COMMERCE: ${formData.ecommerceReq}
TIMELINE: ${formData.expectedTimeline}
BUDGET: ${formData.budgetRange}
CONTENT READY: ${formData.contentAvailability}
DESIGN READY: ${formData.designAvailability}`}
                  </div>
                  <button type="button" className="lead-reset-btn" onClick={resetForm}>
                    RESET INTAKE FORM
                  </button>
                </div>
              </div>
            )}
          </form>
        </section>

        {/* 007 / STUDIO JUKEBOX MUSIC PLAYER */}
        <StudioJukebox soundEnabled={soundOn} isLight={isLight} />
      </main>

      <footer className="footer section-grid">
        <div className="footer-brand"><img src="/googley-reticle-logo_fe8804fe.png" alt="" /><span>GOOGLY<sup>®</sup></span></div>
        <div className="footer-legal mono">GOOGLY WEBSITE DEVELOPMENT &amp; CRO TEAM © 2026.<br />ALL SYSTEMS DESIGNED WITH INTENT.</div>
        <div className="footer-health mono"><span>PAGE LOAD: 142MS</span><span>SYS HEALTH: 100%</span></div>
        <div className="footer-links"><a href="#top">BACK TO TOP <ArrowUpRight size={14} /></a><a href="https://github.com/" target="_blank" rel="noreferrer">GITHUB</a><a href="https://www.linkedin.com/" target="_blank" rel="noreferrer">LINKEDIN</a></div>
      </footer>

      {menuOpen && (
        <div className="mobile-menu">
          <div className="mobile-menu-top">
            <span className="brand-word">GOOGLY<sup>®</sup></span>
            <button onClick={() => setMenuOpen(false)} aria-label="Close navigation"><X size={21} /></button>
          </div>
          <nav>
            {[
              ["01", "About", "#about"],
              ["02", "Work", "#work"],
              ["03", "Services", "#services"],
              ["04", "Process", "#process"],
              ["05", "FAQ", "#faq"],
              ["06", "Contact", "#contact"]
            ].map(([number, label, href]) => (
              <a key={label} href={href} onClick={() => setMenuOpen(false)}>
                <span className="mono">{number}</span>
                {label}
                <ArrowUpRight size={22} />
              </a>
            ))}
            <Link href="/about" onClick={() => setMenuOpen(false)}>
              <span className="mono">07</span>
              About Me
              <ArrowUpRight size={22} />
            </Link>
            <Link href="/website-development-management" onClick={() => setMenuOpen(false)}>
              <span className="mono">08</span>
              Website Dev
              <ArrowUpRight size={22} />
            </Link>
          </nav>
          <div className="mobile-menu-actions">
            <button onClick={toggleTheme}>{isLight ? <Moon size={14} /> : <Sun size={14} />} THEME</button>
            <button onClick={() => setSoundOn((value) => !value)}>{soundOn ? <Volume2 size={14} /> : <VolumeX size={14} />} SOUND {soundOn ? "ON" : "OFF"}</button>
          </div>
        </div>
      )}
    </div>
  );
}
