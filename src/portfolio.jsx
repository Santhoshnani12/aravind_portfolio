import React, { useState, useEffect, useRef, useMemo, useCallback } from "react";
import { motion, AnimatePresence, useScroll, useTransform, useMotionValue, useSpring, useInView } from "framer-motion";
import {
  Github, Linkedin, Mail, Twitter, ArrowUpRight, ArrowDown, Download,
  Moon, Sun, Menu, X, ArrowUp, MapPin, Calendar, Sparkles, Phone
} from "lucide-react";

/* ============================================================================
 * PORTFOLIO — Editorial Minimal
 * ----------------------------------------------------------------------------
 * ALL CONTENT LIVES IN THE `data` OBJECT BELOW. EDIT ONLY THAT TO UPDATE INFO.
 * Everything else is design / behavior — leave it alone unless tweaking the look.
 * ==========================================================================*/

const data = {
  // ——— IDENTITY ——————————————————————————————————————————————————————————
  name: "Aravindh Thoti",
  firstName: "Aravindh",
  lastName: "Thoti",
  role: "Software Developer",
  tagline: "Frontend-leaning full-stack developer. I build scalable web platforms with React, Next.js, and Java — and I sweat the small stuff.",
  location: "Bengaluru, India",
  available: true,

  // ——— HERO PORTRAIT ———————————————————————————————————————————————————
  // The image lives at /public/aravindh.jpg
  // To swap photo: drop a new image in /public and update this path.
  photoUrl: "/aravindh.jpg",

  heroWords: ["interfaces.", "platforms.", "products.", "experiences."],

  about: [
    "I'm a software developer with four years of experience at Cognizant, where I lead frontend development for the Premier Inn hotel booking platform — a system that serves three distinct user segments across leisure, corporate, and call-center operations.",
    "My day-to-day lives at the intersection of React, Next.js, and Java/Spring Boot. I care about reusable component libraries built on atomic design principles, clean API integrations, and the kind of performance work that quietly shaves seconds off every page load.",
    "I work in Agile teams, ship through CI/CD pipelines, and debug production issues with tools like Dynatrace, AppDynamics, and Kibana. What I enjoy most is turning business requirements into maintainable code that scales.",
  ],

  stats: [
    { value: 4, suffix: "+", label: "Years experience" },
    { value: 3, suffix: "", label: "User segments served" },
    { value: 1, suffix: "", label: "Flagship platform" },
    { value: 2, suffix: "", label: "Stacks mastered" },
  ],

  skills: [
    { group: "Languages", items: ["Java (8+)", "JavaScript (ES6+)", "TypeScript"] },
    { group: "Frontend", items: ["React.js (16+)", "Redux", "Next.js", "HTML5", "CSS3", "SSR", "Atomic Design"] },
    { group: "Backend & APIs", items: ["Spring Boot (2.x)", "JPA/Hibernate", "Node.js (18+)", "Maven", "NPM", "REST"] },
    { group: "Databases", items: ["MySQL"] },
    { group: "DevOps & Tools", items: ["AWS", "Kubernetes", "Git", "CI/CD", "Postman", "Dynatrace", "AppDynamics", "Kibana", "ServiceNow", "Jira", "Confluence"] },
    { group: "Methodologies", items: ["Agile (Scrum/Kanban)", "Microservices", "SOLID", "SDLC"] },
  ],

  experience: [
    {
      company: "Cognizant Technology Solutions",
      role: "Programmer Analyst",
      period: "Sept 2022 — Present",
      location: "India",
      bullets: [
        "Developed scalable web applications using ReactJS and Next.js with server-side rendering, improving page load performance and SEO for client-facing platforms.",
        "Built and maintained reusable UI component libraries applying atomic design principles, ensuring a maintainable and scalable codebase.",
        "Implemented React Hooks (useState, useEffect, useContext) for state management across complex component trees, improving reusability and reducing prop-drilling.",
        "Integrated RESTful APIs with comprehensive error handling and responsive UI feedback, collaborating with backend teams on Java, Spring Boot, and AWS-hosted microservices.",
        "Used Dynatrace, AppDynamics, and Kibana for real-time performance monitoring and log analysis — proactively identifying bottlenecks and reducing MTTR.",
        "Participated in Agile ceremonies using Jira and Confluence, working cross-functionally with QA, UX, and product teams.",
      ],
    },
    {
      company: "Cognizant Technology Solutions",
      role: "Programmer Analyst Trainee",
      period: "Feb 2022 — Aug 2022",
      location: "India",
      bullets: [
        "Contributed to the development and optimization of enterprise applications using Java and Spring Boot, focusing on backend reliability and performance tuning.",
        "Assisted senior developers in feature implementation, production troubleshooting, and module-level optimization.",
        "Documented technical processes, API specifications, and solution architectures to support knowledge transfer across teams.",
      ],
    },
  ],

  projects: [
    {
      name: "Premier Inn Booking Platform",
      blurb: "Responsive, high-performance web interfaces for Whitbread Digital Services, serving Leisure Bookers, Business Bookers, and the CCUI call-center customer service platform.",
      tags: ["React", "Next.js", "SSR", "Atomic Design", "Java", "Spring Boot", "AWS"],
      category: "Client Platform",
      live: null,
      github: null,
      featured: true,
      year: "2022 — Present",
      client: "Whitbread Digital Services",
    },
  ],

  education: [
    {
      school: "Siddharth Institute of Engineering Technology, Puttur",
      degree: "B.E. Computer Science & Engineering",
      period: "2018 — 2022",
      detail: "CGPA: 8.8 / 10 — Andhra Pradesh, India.",
    },
  ],

  // PLACEHOLDERS — Aravindh, replace with your real certifications.
  certifications: [
    { name: "Add your certification here (e.g., AWS Certified Developer)", year: "20XX" },
    { name: "Another certification (e.g., Oracle Certified Java Programmer)", year: "20XX" },
  ],

  languages: ["English", "Hindi", "Telugu"],

  email: "aravindharvi5555@gmail.com",
  phone: "+91 6304451493",
  resumeUrl: "/resume.pdf",

  // ——— CONTACT FORM (Formspree) ———————————————————————————————————————
  // Submissions go to Aravindh's Gmail inbox via Formspree (50 free/month).
  // To change provider: replace this URL with your own endpoint.
  formspreeUrl: "https://formspree.io/f/xjgjpkop",

  socials: {
    linkedin: "https://linkedin.com/in/aravindh-kittu-b47462248",
    github: "https://github.com/aravindhkittu",
    twitter: null,
  },
};

/* ============================================================================
 * THEME — editorial minimal palette
 * ==========================================================================*/
const themes = {
  light: {
    bg: "#F5F3EE",
    bgAlt: "#EDEAE2",
    fg: "#161512",
    fgMuted: "#6B665C",
    line: "#1615121A",
    accent: "#C2410C",
  },
  dark: {
    bg: "#0E0D0B",
    bgAlt: "#161513",
    fg: "#EEEAE0",
    fgMuted: "#7A756A",
    line: "#EEEAE01A",
    accent: "#FB923C",
  },
};

const SECTIONS = [
  { id: "home",    num: "01" },
  { id: "about",   num: "02" },
  { id: "work",    num: "03" },
  { id: "resume",  num: "04" },
  { id: "contact", num: "05" },
];

/* ============================================================================
 * MAGNETIC WRAPPER
 * ==========================================================================*/
function Magnetic({ children, strength = 0.35, className = "" }) {
  const ref = useRef(null);
  const x = useSpring(0, { stiffness: 150, damping: 15, mass: 0.1 });
  const y = useSpring(0, { stiffness: 150, damping: 15, mass: 0.1 });

  const onMove = (e) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const dx = e.clientX - (rect.left + rect.width / 2);
    const dy = e.clientY - (rect.top + rect.height / 2);
    x.set(dx * strength);
    y.set(dy * strength);
  };
  const onLeave = () => { x.set(0); y.set(0); };

  return (
    <motion.span
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      style={{ x, y, display: "inline-block" }}
      className={className}
    >
      {children}
    </motion.span>
  );
}

/* ============================================================================
 * CUSTOM CURSOR
 * ==========================================================================*/
function Cursor({ theme }) {
  const [hovering, setHovering] = useState(false);
  const [visible, setVisible] = useState(false);
  const [label, setLabel] = useState("");

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);
  const ringX = useSpring(mouseX, { stiffness: 200, damping: 20, mass: 0.5 });
  const ringY = useSpring(mouseY, { stiffness: 200, damping: 20, mass: 0.5 });

  useEffect(() => {
    if (window.matchMedia("(pointer: coarse)").matches) return;
    setVisible(true);

    const move = (e) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      const el = e.target.closest?.("[data-cursor]");
      if (el) {
        setHovering(true);
        setLabel(el.getAttribute("data-cursor") || "");
      } else {
        setHovering(false);
        setLabel("");
      }
    };
    window.addEventListener("mousemove", move);
    return () => window.removeEventListener("mousemove", move);
  }, [mouseX, mouseY]);

  if (!visible) return null;

  return (
    <>
      <motion.div
        aria-hidden
        className="pointer-events-none fixed top-0 left-0 z-[100] rounded-full mix-blend-difference"
        style={{
          x: mouseX, y: mouseY,
          width: 6, height: 6,
          translateX: "-50%", translateY: "-50%",
          background: "#fff",
        }}
      />
      <motion.div
        aria-hidden
        className="pointer-events-none fixed top-0 left-0 z-[100] rounded-full border mix-blend-difference flex items-center justify-center"
        style={{
          x: ringX, y: ringY,
          translateX: "-50%", translateY: "-50%",
          borderColor: "#fff",
        }}
        animate={{
          width: hovering ? (label ? 72 : 44) : 28,
          height: hovering ? (label ? 72 : 44) : 28,
        }}
        transition={{ type: "spring", stiffness: 300, damping: 25 }}
      >
        {label && (
          <span className="text-[10px] uppercase tracking-widest text-white font-medium">{label}</span>
        )}
      </motion.div>
    </>
  );
}

/* ============================================================================
 * FIXED INDEX COUNTER
 * ==========================================================================*/
function IndexCounter({ activeId, theme }) {
  const current = SECTIONS.find((s) => s.id === activeId) || SECTIONS[0];
  const total = SECTIONS.length.toString().padStart(2, "0");
  return (
    <div
      className="hidden md:flex fixed top-28 right-10 z-40 items-center gap-3 text-xs tracking-[0.3em] uppercase pointer-events-none"
      style={{ color: themes[theme].fgMuted }}
    >
      <span>Index</span>
      <span className="w-6 h-px" style={{ background: themes[theme].fgMuted }} />
      <AnimatePresence mode="wait">
        <motion.span
          key={current.num}
          initial={{ y: 8, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: -8, opacity: 0 }}
          transition={{ duration: 0.3 }}
          style={{ color: themes[theme].fg }}
        >
          {current.num}
        </motion.span>
      </AnimatePresence>
      <span>/ {total}</span>
    </div>
  );
}

/* ============================================================================
 * NAVBAR
 * ==========================================================================*/
function Navbar({ theme, toggleTheme, active, onLogoClick, pixelMode, mobileOpen, setMobileOpen }) {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const items = [
    { id: "work", label: "Work" },
    { id: "about", label: "About" },
    { id: "resume", label: "Resume" },
    { id: "contact", label: "Contact" },
  ];

  return (
    <motion.header
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: 0.3, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed top-0 left-0 right-0 z-[55] transition-all duration-500 ${
        scrolled || mobileOpen ? "py-3" : "py-6"
      }`}
      style={{
        backgroundColor: scrolled || mobileOpen ? `${themes[theme].bg}EE` : "transparent",
        backdropFilter: scrolled || mobileOpen ? "blur(16px) saturate(180%)" : "none",
        WebkitBackdropFilter: scrolled || mobileOpen ? "blur(16px) saturate(180%)" : "none",
        borderBottom: scrolled ? `1px solid ${themes[theme].line}` : "1px solid transparent",
      }}
    >
      <div className="mx-auto max-w-[1400px] px-6 md:px-10 flex items-center justify-between">
        <button
          onClick={onLogoClick}
          data-cursor="click"
          className="flex items-center gap-2 group"
          aria-label="Home"
        >
          <span
            className="inline-block w-2.5 h-2.5 rounded-full transition-transform group-hover:scale-125"
            style={{ backgroundColor: themes[theme].accent }}
          />
          <span
            className="text-lg tracking-tight font-medium"
            style={{ fontFamily: pixelMode ? '"Press Start 2P", monospace' : '"Instrument Serif", serif', fontSize: pixelMode ? "11px" : undefined }}
          >
            {data.firstName.toLowerCase()}<span style={{ color: themes[theme].fgMuted }}>.</span>
          </span>
        </button>

        <nav className="hidden md:flex items-center gap-10">
          {items.map((it) => (
            <button
              key={it.id}
              onClick={() => {
                const el = document.getElementById(it.id);
                if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
              }}
              data-cursor=""
              className="relative text-sm tracking-wide transition-colors group"
              style={{ color: active === it.id ? themes[theme].fg : themes[theme].fgMuted }}
            >
              <span className="relative">
                {it.label}
                <span
                  className="absolute -bottom-1 left-0 h-px transition-all duration-500"
                  style={{
                    width: active === it.id ? "100%" : "0%",
                    backgroundColor: themes[theme].accent,
                  }}
                />
              </span>
            </button>
          ))}
          <button
            onClick={toggleTheme}
            data-cursor={theme === "dark" ? "light" : "dark"}
            aria-label="Toggle theme"
            className="w-9 h-9 rounded-full flex items-center justify-center transition-colors"
            style={{ border: `1px solid ${themes[theme].line}` }}
          >
            <AnimatePresence mode="wait">
              {theme === "dark" ? (
                <motion.div key="sun" initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }} transition={{ duration: 0.3 }}>
                  <Sun size={15} />
                </motion.div>
              ) : (
                <motion.div key="moon" initial={{ rotate: 90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: -90, opacity: 0 }} transition={{ duration: 0.3 }}>
                  <Moon size={15} />
                </motion.div>
              )}
            </AnimatePresence>
          </button>
        </nav>

        <div className="flex md:hidden items-center gap-3">
          <button
            onClick={toggleTheme}
            aria-label="Toggle theme"
            className="w-10 h-10 rounded-full flex items-center justify-center"
            style={{ border: `1px solid ${themes[theme].line}` }}
          >
            {theme === "dark" ? <Sun size={16} /> : <Moon size={16} />}
          </button>
          <button
            onClick={() => setMobileOpen((v) => !v)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            className="w-10 h-10 rounded-full flex items-center justify-center relative z-[2]"
            style={{ border: `1px solid ${themes[theme].line}` }}
          >
            {mobileOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>
    </motion.header>
  );
}

/* ============================================================================
 * MOBILE MENU
 * ==========================================================================*/
function MobileMenu({ open, setOpen, active, theme }) {
  const items = [
    { id: "home", label: "Home" },
    { id: "work", label: "Work" },
    { id: "about", label: "About" },
    { id: "resume", label: "Resume" },
    { id: "contact", label: "Contact" },
  ];

  const jump = (id) => {
    setOpen(false);
    setTimeout(() => {
      const el = document.getElementById(id);
      if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 180);
  };

  useEffect(() => {
    if (open) document.body.style.overflow = "hidden";
    else document.body.style.overflow = "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="md:hidden fixed inset-0 z-[50] flex flex-col"
          style={{ backgroundColor: themes[theme].bg }}
        >
          <div className="h-20 flex-shrink-0" />

          <motion.nav
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            transition={{ duration: 0.4, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="flex-1 flex flex-col justify-center px-8 gap-2"
          >
            {items.map((it, i) => (
              <motion.button
                key={it.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.15 + i * 0.06 }}
                onClick={() => jump(it.id)}
                className="text-left py-3 flex items-baseline gap-4 group"
                style={{
                  color: active === it.id ? themes[theme].accent : themes[theme].fg,
                  borderBottom: `1px solid ${themes[theme].line}`,
                  fontFamily: '"Instrument Serif", serif',
                }}
              >
                <span
                  className="text-xs tracking-[0.3em] uppercase"
                  style={{ color: themes[theme].fgMuted, fontFamily: "Inter, sans-serif" }}
                >
                  0{i + 1}
                </span>
                <span className="text-4xl">{it.label}</span>
                <ArrowUpRight
                  size={20}
                  className="ml-auto self-center transition-transform group-hover:rotate-45"
                  style={{ color: themes[theme].accent }}
                />
              </motion.button>
            ))}
          </motion.nav>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="px-8 pb-10 pt-6 flex justify-between items-center text-xs tracking-[0.2em] uppercase"
            style={{ color: themes[theme].fgMuted, borderTop: `1px solid ${themes[theme].line}` }}
          >
            <span>{data.location}</span>
            <a href={`mailto:${data.email}`} style={{ color: themes[theme].fg }}>
              Say hello
            </a>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/* ============================================================================
 * DUOTONE PORTRAIT
 * ==========================================================================*/
function DuotonePortrait({ theme, src }) {
  const filterId = `duotone-${theme}`;
  const darkColor = themes[theme].fg;
  const lightColor = themes[theme].accent;

  const hexToRgb01 = (hex) => {
    const h = hex.replace("#", "");
    return [
      parseInt(h.slice(0, 2), 16) / 255,
      parseInt(h.slice(2, 4), 16) / 255,
      parseInt(h.slice(4, 6), 16) / 255,
    ];
  };
  const [dr, dg, db] = hexToRgb01(darkColor);
  const [lr, lg, lb] = hexToRgb01(lightColor);

  return (
    <div className="relative w-[420px] h-[560px] xl:w-[460px] xl:h-[600px]">
      <svg width="0" height="0" style={{ position: "absolute" }}>
        <defs>
          <filter id={filterId}>
            <feColorMatrix
              type="matrix"
              values={`0.3 0.59 0.11 0 0
                       0.3 0.59 0.11 0 0
                       0.3 0.59 0.11 0 0
                       0   0    0    1 0`}
            />
            <feComponentTransfer>
              <feFuncR type="table" tableValues={`${dr} ${lr}`} />
              <feFuncG type="table" tableValues={`${dg} ${lg}`} />
              <feFuncB type="table" tableValues={`${db} ${lb}`} />
            </feComponentTransfer>
          </filter>
        </defs>
      </svg>

      <motion.div
        animate={{ scale: [1, 1.03, 1] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -right-20 -top-16 w-[420px] h-[420px] rounded-full pointer-events-none"
        style={{
          border: `1px solid ${themes[theme].line}`,
          background: `radial-gradient(circle at 30% 30%, ${themes[theme].accent}14, transparent 60%)`,
        }}
      />

      <div
        className="absolute inset-0 overflow-hidden"
        style={{
          borderRadius: "230px 230px 12px 12px",
          border: `1px solid ${themes[theme].line}`,
          boxShadow: theme === "dark"
            ? "0 40px 80px -30px rgba(0,0,0,0.6)"
            : "0 40px 80px -30px rgba(22,21,18,0.25)",
          background: themes[theme].bgAlt,
        }}
      >
        <img
          src={src}
          alt="Aravindh Thoti"
          className="absolute inset-0 w-full h-full object-cover"
          style={{
            filter: "saturate(0.78) contrast(1.05) brightness(1.02)",
          }}
          loading="eager"
        />

        <img
          src={src}
          alt=""
          aria-hidden
          className="absolute inset-0 w-full h-full object-cover pointer-events-none"
          style={{
            filter: `url(#${filterId})`,
            mixBlendMode: theme === "dark" ? "lighten" : "multiply",
            opacity: 0.4,
          }}
        />

        <div
          className="absolute inset-x-0 bottom-0 h-2/5 pointer-events-none"
          style={{
            background: `linear-gradient(180deg, ${themes[theme].bg}00 0%, ${themes[theme].bg}E0 70%, ${themes[theme].bg} 100%)`,
          }}
        />
      </div>

      <div
        className="absolute -left-3 bottom-4 rotate-[-90deg] origin-bottom-left text-[10px] tracking-[0.35em] uppercase pointer-events-none"
        style={{ color: themes[theme].fgMuted }}
      >
        Plate 01 — Portrait
      </div>
    </div>
  );
}

/* ============================================================================
 * HERO
 * ==========================================================================*/
function Hero({ theme }) {
  const ref = useRef(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rotX = useSpring(useTransform(my, [-0.5, 0.5], [6, -6]), { stiffness: 100, damping: 20 });
  const rotY = useSpring(useTransform(mx, [-0.5, 0.5], [-8, 8]), { stiffness: 100, damping: 20 });
  const parX = useSpring(useTransform(mx, [-0.5, 0.5], [-20, 20]), { stiffness: 80, damping: 20 });
  const parY = useSpring(useTransform(my, [-0.5, 0.5], [-14, 14]), { stiffness: 80, damping: 20 });

  const onMove = (e) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    mx.set((e.clientX - rect.left) / rect.width - 0.5);
    my.set((e.clientY - rect.top) / rect.height - 0.5);
  };
  const onLeave = () => { mx.set(0); my.set(0); };

  const [wi, setWi] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setWi((i) => (i + 1) % data.heroWords.length), 2600);
    return () => clearInterval(t);
  }, []);

  const { scrollY } = useScroll();
  const heroOpacity = useTransform(scrollY, [0, 400], [1, 0]);
  const heroY = useTransform(scrollY, [0, 400], [0, 80]);

  const socials = [
    data.socials.github && { icon: Github, href: data.socials.github, label: "GitHub" },
    data.socials.linkedin && { icon: Linkedin, href: data.socials.linkedin, label: "LinkedIn" },
    data.socials.twitter && { icon: Twitter, href: data.socials.twitter, label: "Twitter" },
    { icon: Mail, href: `mailto:${data.email}`, label: "Email" },
  ].filter(Boolean);

  return (
    <section
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      className="relative min-h-screen flex items-center overflow-hidden"
      style={{ perspective: 1400 }}
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.04] mix-blend-multiply"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")",
        }}
      />

      <motion.div
        aria-hidden
        style={{ x: parX, y: parY, rotateX: rotX, rotateY: rotY }}
        className="absolute right-[2%] lg:right-[6%] top-[12%] hidden md:block"
      >
        <motion.div
          animate={{ y: [0, -8, 0] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        >
          <DuotonePortrait theme={theme} src={data.photoUrl} />
        </motion.div>
      </motion.div>

      <motion.div
        style={{ opacity: heroOpacity, y: heroY }}
        className="relative mx-auto w-full max-w-[1400px] px-6 md:px-10 pt-32 pb-20"
      >
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.8 }}
          className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs tracking-[0.25em] uppercase mb-14"
          style={{ color: themes[theme].fgMuted }}
        >
          {data.available && (
            <span className="flex items-center gap-2">
              <span className="relative flex w-1.5 h-1.5">
                <span className="absolute inset-0 rounded-full animate-ping" style={{ background: "#10B981" }} />
                <span className="relative w-1.5 h-1.5 rounded-full" style={{ background: "#10B981" }} />
              </span>
              Available for work
            </span>
          )}
          <span className="flex items-center gap-1.5"><MapPin size={11} /> {data.location}</span>
          <span className="flex items-center gap-1.5"><Calendar size={11} /> {new Date().getFullYear()}</span>
        </motion.div>

        <motion.div style={{ rotateX: rotX, rotateY: rotY, transformStyle: "preserve-3d" }}>
          <h1
            className="leading-[0.88] tracking-[-0.03em] font-light"
            style={{
              fontFamily: '"Instrument Serif", serif',
              fontSize: "clamp(3.5rem, 12vw, 11rem)",
              color: themes[theme].fg,
            }}
          >
            <motion.span
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
              className="block"
            >
              {data.firstName}
            </motion.span>
            <motion.span
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="block italic"
              style={{ color: themes[theme].accent }}
            >
              {data.lastName}.
            </motion.span>
          </h1>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="mt-10 flex flex-col md:flex-row md:items-baseline gap-3 md:gap-6"
          >
            <span
              className="text-xl md:text-2xl"
              style={{ fontFamily: '"Instrument Serif", serif', color: themes[theme].fg }}
            >
              {data.role}
            </span>
            <span
              className="h-px hidden md:block w-[120px]"
              style={{ background: themes[theme].line }}
            />
            <span
              className="text-base md:text-lg inline-flex items-baseline gap-2"
              style={{ color: themes[theme].fgMuted }}
            >
              building
              <span className="relative inline-block overflow-hidden" style={{ minWidth: 180 }}>
                <AnimatePresence mode="wait">
                  <motion.span
                    key={wi}
                    initial={{ y: "100%", opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: "-100%", opacity: 0 }}
                    transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                    className="inline-block italic"
                    style={{ fontFamily: '"Instrument Serif", serif', color: themes[theme].accent }}
                  >
                    {data.heroWords[wi]}
                  </motion.span>
                </AnimatePresence>
              </span>
            </span>
          </motion.div>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.65, duration: 0.8 }}
          className="mt-12 max-w-xl text-base md:text-lg leading-relaxed"
          style={{ color: themes[theme].fgMuted }}
        >
          {data.tagline}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.8 }}
          className="mt-10 flex flex-wrap items-center gap-3"
        >
          <Magnetic>
            <button
              onClick={() => document.getElementById("work").scrollIntoView({ behavior: "smooth" })}
              data-cursor="view"
              className="group relative overflow-hidden rounded-full px-6 py-3 text-sm tracking-wide inline-flex items-center gap-2 transition-colors"
              style={{ backgroundColor: themes[theme].fg, color: themes[theme].bg }}
            >
              <span className="relative z-10">View selected work</span>
              <ArrowUpRight size={15} className="relative z-10 transition-transform group-hover:rotate-45" />
            </button>
          </Magnetic>
          <Magnetic>
            <button
              onClick={() => document.getElementById("contact").scrollIntoView({ behavior: "smooth" })}
              data-cursor="say hi"
              className="rounded-full px-6 py-3 text-sm tracking-wide inline-flex items-center gap-2"
              style={{ border: `1px solid ${themes[theme].line}`, color: themes[theme].fg }}
            >
              Get in touch
            </button>
          </Magnetic>
          <Magnetic>
            <a
              href={data.resumeUrl}
              download
              data-cursor="pdf"
              className="rounded-full px-6 py-3 text-sm tracking-wide inline-flex items-center gap-2"
              style={{ color: themes[theme].fgMuted }}
            >
              <Download size={14} /> Resume
            </a>
          </Magnetic>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 0.8 }}
          className="mt-14 flex items-center gap-5"
        >
          {socials.map(({ icon: Icon, href, label }) => (
            <Magnetic key={label} strength={0.5}>
              <a
                href={href}
                target={href.startsWith("http") ? "_blank" : undefined}
                rel="noreferrer"
                aria-label={label}
                data-cursor={label.toLowerCase()}
                className="block transition-colors"
                style={{ color: themes[theme].fgMuted }}
              >
                <Icon size={18} />
              </a>
            </Magnetic>
          ))}
        </motion.div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4, duration: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-xs tracking-[0.25em] uppercase"
        style={{ color: themes[theme].fgMuted }}
      >
        <span>Scroll</span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        >
          <ArrowDown size={14} />
        </motion.div>
      </motion.div>
    </section>
  );
}

/* ============================================================================
 * SECTION HEADER
 * ==========================================================================*/
function SectionHeader({ index, label, title, theme }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  return (
    <div ref={ref} className="mb-20 flex items-end justify-between flex-wrap gap-8">
      <div>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="flex items-center gap-4 mb-6 text-xs tracking-[0.3em] uppercase"
          style={{ color: themes[theme].fgMuted }}
        >
          <span>{index}</span>
          <span className="w-12 h-px" style={{ background: themes[theme].line }} />
          <span>{label}</span>
        </motion.div>
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="leading-[0.95] tracking-[-0.02em]"
          style={{
            fontFamily: '"Instrument Serif", serif',
            fontSize: "clamp(2.25rem, 6vw, 4.5rem)",
            color: themes[theme].fg,
            fontWeight: 400,
          }}
          dangerouslySetInnerHTML={{ __html: title }}
        />
      </div>
    </div>
  );
}

/* ============================================================================
 * ABOUT
 * ==========================================================================*/
function About({ theme }) {
  return (
    <section id="about" className="relative py-32 md:py-48">
      <div className="mx-auto max-w-[1400px] px-6 md:px-10">
        <SectionHeader
          index="02"
          label="About"
          title='A little <em style="color:inherit;font-style:italic;">about</em><br/>the way I work.'
          theme={theme}
        />

        <div className="grid grid-cols-12 gap-8">
          <div className="col-span-12 md:col-span-7 md:col-start-2">
            {data.about.map((p, i) => (
              <motion.p
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.7, delay: i * 0.1 }}
                className="text-lg md:text-xl leading-[1.65] mb-8"
                style={{
                  color: i === 0 ? themes[theme].fg : themes[theme].fgMuted,
                  fontFamily: i === 0 ? '"Instrument Serif", serif' : 'inherit',
                  fontSize: i === 0 ? "clamp(1.5rem, 2.5vw, 2rem)" : undefined,
                  lineHeight: i === 0 ? 1.4 : 1.65,
                }}
              >
                {p}
              </motion.p>
            ))}

            <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-8">
              {data.stats.map((s, i) => (
                <Counter key={i} {...s} theme={theme} delay={i * 0.1} />
              ))}
            </div>
          </div>

          <div className="col-span-12 md:col-span-3 md:col-start-10">
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="pt-3"
              style={{ borderTop: `1px solid ${themes[theme].line}` }}
            >
              <div
                className="text-xs tracking-[0.3em] uppercase mb-6"
                style={{ color: themes[theme].fgMuted }}
              >
                Languages
              </div>
              <ul className="space-y-3">
                {data.languages.map((f, i) => (
                  <motion.li
                    key={i}
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.3 + i * 0.08 }}
                    className="text-base leading-relaxed flex gap-3"
                    style={{ color: themes[theme].fg, fontFamily: '"Instrument Serif", serif' }}
                  >
                    <span style={{ color: themes[theme].accent }}>—</span>
                    {f}
                  </motion.li>
                ))}
              </ul>

              <div
                className="mt-10 pt-6 text-xs tracking-[0.3em] uppercase mb-4"
                style={{ color: themes[theme].fgMuted, borderTop: `1px solid ${themes[theme].line}` }}
              >
                Based in
              </div>
              <p
                className="text-base leading-relaxed"
                style={{ color: themes[theme].fg, fontFamily: '"Instrument Serif", serif' }}
              >
                {data.location}
              </p>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Counter({ value, suffix, label, theme, delay }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!inView) return;
    const duration = 1500;
    const start = performance.now();
    let raf;
    const tick = (t) => {
      const p = Math.min(1, (t - start) / duration);
      const eased = 1 - Math.pow(1 - p, 3);
      setN(Math.round(value * eased));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, value]);
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay }}
    >
      <div
        className="tracking-[-0.02em] mb-1"
        style={{
          fontFamily: '"Instrument Serif", serif',
          fontSize: "clamp(2.5rem, 4vw, 3.5rem)",
          color: themes[theme].fg,
          lineHeight: 1,
        }}
      >
        {n}{suffix}
      </div>
      <div className="text-xs tracking-[0.2em] uppercase" style={{ color: themes[theme].fgMuted }}>
        {label}
      </div>
    </motion.div>
  );
}

/* ============================================================================
 * WORK
 * ==========================================================================*/
function Work({ theme }) {
  const [filter, setFilter] = useState("All");
  const categories = useMemo(() => ["All", ...new Set(data.projects.map((p) => p.category))], []);
  const filtered = filter === "All" ? data.projects : data.projects.filter((p) => p.category === filter);

  return (
    <section id="work" className="relative py-32 md:py-48" style={{ backgroundColor: themes[theme].bgAlt }}>
      <div className="mx-auto max-w-[1400px] px-6 md:px-10">
        <SectionHeader
          index="03"
          label="Selected Work"
          title='Things I&rsquo;ve shipped,<br/><em style="font-style:italic;">at scale</em>.'
          theme={theme}
        />

        {categories.length > 2 && (
          <div className="flex flex-wrap gap-2 mb-16">
            {categories.map((c) => (
              <button
                key={c}
                onClick={() => setFilter(c)}
                data-cursor=""
                className="px-4 py-2 rounded-full text-sm transition-all"
                style={{
                  border: `1px solid ${filter === c ? themes[theme].fg : themes[theme].line}`,
                  background: filter === c ? themes[theme].fg : "transparent",
                  color: filter === c ? themes[theme].bg : themes[theme].fg,
                }}
              >
                {c}
              </button>
            ))}
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
          <AnimatePresence mode="popLayout">
            {filtered.filter((p) => p.featured).map((p, i) => (
              <ProjectCard key={p.name} project={p} theme={theme} featured delay={i * 0.1} />
            ))}
          </AnimatePresence>
        </div>

        {filtered.filter((p) => !p.featured).length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <AnimatePresence mode="popLayout">
              {filtered.filter((p) => !p.featured).map((p, i) => (
                <ProjectCard key={p.name} project={p} theme={theme} delay={i * 0.08} />
              ))}
            </AnimatePresence>
          </div>
        )}

        {data.projects.length === 1 && (
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="mt-12 max-w-md text-sm leading-relaxed italic"
            style={{ color: themes[theme].fgMuted, fontFamily: '"Instrument Serif", serif', fontSize: "1.1rem" }}
          >
            — More case studies and side projects are in the works. In the meantime, the work above is what I spend my days on.
          </motion.p>
        )}
      </div>
    </section>
  );
}

function ProjectCard({ project, theme, featured = false, delay = 0 }) {
  const [hover, setHover] = useState(false);
  const hasLinks = project.live || project.github;
  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      exit={{ opacity: 0, y: 20 }}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      className="group relative overflow-hidden rounded-2xl"
      style={{
        border: `1px solid ${themes[theme].line}`,
        backgroundColor: themes[theme].bg,
        aspectRatio: featured ? "4/3" : "3/4",
      }}
      data-cursor={hasLinks ? "open" : ""}
    >
      <div
        className="absolute inset-0 flex items-center justify-center overflow-hidden"
        style={{ background: `linear-gradient(135deg, ${themes[theme].bgAlt}, ${themes[theme].bg})` }}
      >
        <ProjectMockup name={project.name} theme={theme} featured={featured} />
      </div>

      <div
        className="absolute top-5 right-5 text-xs tracking-[0.2em]"
        style={{ color: themes[theme].fgMuted }}
      >
        {project.year}
      </div>

      {project.client && (
        <div
          className="absolute top-5 left-5 text-[10px] tracking-[0.3em] uppercase px-2 py-1 rounded-full"
          style={{
            color: themes[theme].fgMuted,
            border: `1px solid ${themes[theme].line}`,
            background: `${themes[theme].bg}AA`,
          }}
        >
          {project.client}
        </div>
      )}

      <motion.div
        initial={false}
        animate={{ y: hover ? 0 : "calc(100% - 130px)" }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className="absolute inset-x-0 bottom-0 p-6 md:p-8"
        style={{ background: `linear-gradient(to top, ${themes[theme].bg} 60%, ${themes[theme].bg}00)` }}
      >
        <div className="flex items-start justify-between gap-4 mb-3">
          <h3
            className="tracking-[-0.01em]"
            style={{
              fontFamily: '"Instrument Serif", serif',
              fontSize: featured ? "clamp(1.5rem, 2.5vw, 2rem)" : "1.5rem",
              color: themes[theme].fg,
              lineHeight: 1.1,
            }}
          >
            {project.name}
          </h3>
          <motion.div
            animate={{ rotate: hover ? 45 : 0 }}
            transition={{ duration: 0.4 }}
            style={{ color: themes[theme].accent }}
          >
            <ArrowUpRight size={featured ? 22 : 18} />
          </motion.div>
        </div>
        <p className="text-sm leading-relaxed mb-4" style={{ color: themes[theme].fgMuted }}>
          {project.blurb}
        </p>
        <div className="flex items-center justify-between flex-wrap gap-2">
          <div className="flex flex-wrap gap-1.5">
            {project.tags.map((t) => (
              <span
                key={t}
                className="text-[11px] tracking-wide px-2 py-1 rounded-full"
                style={{
                  border: `1px solid ${themes[theme].line}`,
                  color: themes[theme].fgMuted,
                }}
              >
                {t}
              </span>
            ))}
          </div>
          {hasLinks && (
            <motion.div
              initial={false}
              animate={{ opacity: hover ? 1 : 0 }}
              transition={{ duration: 0.3 }}
              className="flex gap-2"
            >
              {project.github && (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noreferrer"
                  onClick={(e) => e.stopPropagation()}
                  className="w-8 h-8 rounded-full flex items-center justify-center"
                  style={{ border: `1px solid ${themes[theme].line}`, color: themes[theme].fg }}
                  aria-label="GitHub"
                >
                  <Github size={13} />
                </a>
              )}
              {project.live && (
                <a
                  href={project.live}
                  target="_blank"
                  rel="noreferrer"
                  onClick={(e) => e.stopPropagation()}
                  className="w-8 h-8 rounded-full flex items-center justify-center"
                  style={{ background: themes[theme].fg, color: themes[theme].bg }}
                  aria-label="Live"
                >
                  <ArrowUpRight size={13} />
                </a>
              )}
            </motion.div>
          )}
        </div>
      </motion.div>
    </motion.article>
  );
}

function ProjectMockup({ name, theme, featured }) {
  const seed = name.split("").reduce((a, c) => a + c.charCodeAt(0), 0);
  const variant = seed % 4;
  const accent = themes[theme].accent;
  const fg = themes[theme].fg;
  const muted = themes[theme].fgMuted;

  return (
    <svg viewBox="0 0 400 300" className="w-3/4 h-3/4 opacity-90" preserveAspectRatio="xMidYMid meet">
      {variant === 0 && (
        <>
          <circle cx="200" cy="150" r="90" fill="none" stroke={muted} strokeWidth="0.5" opacity="0.4" />
          <circle cx="200" cy="150" r="60" fill="none" stroke={muted} strokeWidth="0.5" opacity="0.6" />
          <circle cx="200" cy="150" r="30" fill={accent} opacity="0.9" />
          <line x1="200" y1="60" x2="200" y2="240" stroke={fg} strokeWidth="0.5" opacity="0.2" />
          <line x1="110" y1="150" x2="290" y2="150" stroke={fg} strokeWidth="0.5" opacity="0.2" />
        </>
      )}
      {variant === 1 && (
        <>
          {Array.from({ length: 12 }).map((_, i) => (
            <rect
              key={i}
              x={60 + i * 24}
              y={150 - (i % 4) * 20 - 20}
              width="14"
              height={40 + (i % 5) * 18}
              fill={i === 6 ? accent : fg}
              opacity={i === 6 ? 1 : 0.15 + (i % 3) * 0.1}
            />
          ))}
        </>
      )}
      {variant === 2 && (
        <>
          <path d="M 40 200 Q 120 60 200 150 T 360 100" fill="none" stroke={accent} strokeWidth="2" />
          <path d="M 40 220 Q 120 120 200 180 T 360 160" fill="none" stroke={fg} strokeWidth="0.5" opacity="0.3" />
          <circle cx="200" cy="150" r="4" fill={accent} />
          <circle cx="280" cy="125" r="3" fill={fg} opacity="0.5" />
          <circle cx="120" cy="110" r="3" fill={fg} opacity="0.5" />
        </>
      )}
      {variant === 3 && (
        <>
          <rect x="60" y="60" width="280" height="180" fill="none" stroke={muted} strokeWidth="0.5" opacity="0.3" />
          <rect x="80" y="80" width="120" height="140" fill={fg} opacity="0.06" />
          <rect x="210" y="80" width="60" height="60" fill={accent} opacity="0.85" />
          <rect x="210" y="150" width="60" height="70" fill={fg} opacity="0.1" />
          <rect x="280" y="80" width="60" height="140" fill={fg} opacity="0.06" />
        </>
      )}
      <text
        x="200"
        y="280"
        textAnchor="middle"
        fontFamily="Instrument Serif, serif"
        fontSize={featured ? "18" : "14"}
        fontStyle="italic"
        fill={muted}
        opacity="0.5"
      >
        {name}
      </text>
    </svg>
  );
}

/* ============================================================================
 * RESUME
 * ==========================================================================*/
function Resume({ theme }) {
  const hasCerts = data.certifications && data.certifications.length > 0;
  return (
    <section id="resume" className="relative py-32 md:py-48">
      <div className="mx-auto max-w-[1400px] px-6 md:px-10">
        <SectionHeader
          index="04"
          label="Resume"
          title='The <em style="font-style:italic;">long-form</em><br/>version.'
          theme={theme}
        />

        <div className="grid grid-cols-12 gap-8 mb-24">
          <div className="col-span-12 md:col-span-4">
            <Magnetic>
              <a
                href={data.resumeUrl}
                download
                data-cursor="pdf"
                className="group inline-flex items-center gap-3 rounded-full px-6 py-4 transition-colors"
                style={{ backgroundColor: themes[theme].fg, color: themes[theme].bg }}
              >
                <Download size={16} />
                Download full CV (PDF)
                <ArrowUpRight size={14} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </Magnetic>
            <p
              className="mt-6 text-sm leading-relaxed max-w-xs"
              style={{ color: themes[theme].fgMuted }}
            >
              The single-page version, ready to print or share. Or keep scrolling for the full story below.
            </p>
          </div>

          <div className="col-span-12 md:col-span-8">
            <div
              className="pt-4 text-xs tracking-[0.3em] uppercase mb-8"
              style={{ color: themes[theme].fgMuted, borderTop: `1px solid ${themes[theme].line}` }}
            >
              Toolbox
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-8">
              {data.skills.map((g, i) => (
                <motion.div
                  key={g.group}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: i * 0.05 }}
                >
                  <div
                    className="text-sm mb-3"
                    style={{ color: themes[theme].accent, fontFamily: '"Instrument Serif", serif', fontStyle: "italic", fontSize: "1.1rem" }}
                  >
                    {g.group}
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {g.items.map((s) => (
                      <span
                        key={s}
                        className="text-sm px-3 py-1 rounded-full"
                        style={{
                          border: `1px solid ${themes[theme].line}`,
                          color: themes[theme].fg,
                        }}
                      >
                        {s}
                      </span>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        <div
          className="text-xs tracking-[0.3em] uppercase mb-10 pt-4"
          style={{ color: themes[theme].fgMuted, borderTop: `1px solid ${themes[theme].line}` }}
        >
          Experience
        </div>
        <div className="relative">
          <div
            className="absolute left-0 md:left-[22%] top-2 bottom-0 w-px"
            style={{ background: themes[theme].line }}
          />
          <div className="space-y-20">
            {data.experience.map((job, i) => (
              <TimelineItem key={i} job={job} theme={theme} index={i} />
            ))}
          </div>
        </div>

        <div className={`grid grid-cols-1 ${hasCerts ? "md:grid-cols-2" : ""} gap-12 mt-24`}>
          <div>
            <div
              className="text-xs tracking-[0.3em] uppercase mb-8 pt-4"
              style={{ color: themes[theme].fgMuted, borderTop: `1px solid ${themes[theme].line}` }}
            >
              Education
            </div>
            {data.education.map((ed, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                className="mb-8"
              >
                <div className="flex justify-between items-baseline gap-4 mb-1 flex-wrap">
                  <h4
                    className="text-xl"
                    style={{ fontFamily: '"Instrument Serif", serif', color: themes[theme].fg }}
                  >
                    {ed.school}
                  </h4>
                  <span className="text-xs tracking-[0.2em]" style={{ color: themes[theme].fgMuted }}>
                    {ed.period}
                  </span>
                </div>
                <div className="text-sm mb-1" style={{ color: themes[theme].fg }}>{ed.degree}</div>
                <div className="text-sm" style={{ color: themes[theme].fgMuted }}>{ed.detail}</div>
              </motion.div>
            ))}
          </div>

          {hasCerts && (
            <div>
              <div
                className="text-xs tracking-[0.3em] uppercase mb-8 pt-4"
                style={{ color: themes[theme].fgMuted, borderTop: `1px solid ${themes[theme].line}` }}
              >
                Certifications
              </div>
              {data.certifications.map((c, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: i * 0.1 }}
                  className="flex items-baseline justify-between gap-4 mb-5 pb-5"
                  style={{ borderBottom: `1px solid ${themes[theme].line}` }}
                >
                  <span className="text-base" style={{ color: themes[theme].fg }}>{c.name}</span>
                  <span className="text-xs tracking-[0.2em] flex-shrink-0" style={{ color: themes[theme].fgMuted }}>
                    {c.year}
                  </span>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

function TimelineItem({ job, theme, index }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, delay: index * 0.08 }}
      className="relative grid grid-cols-1 md:grid-cols-[22%_1fr] gap-6 md:gap-12 pl-8 md:pl-0"
    >
      <div className="md:text-right md:pr-12">
        <div className="text-sm tracking-[0.15em]" style={{ color: themes[theme].fgMuted }}>
          {job.period}
        </div>
        <div className="text-xs mt-1 tracking-wide" style={{ color: themes[theme].fgMuted }}>
          {job.location}
        </div>
      </div>

      <div
        className="absolute left-0 md:left-[22%] top-2 -translate-x-1/2 w-3 h-3 rounded-full ring-4"
        style={{
          background: themes[theme].accent,
          boxShadow: `0 0 0 4px ${themes[theme].bg}`,
        }}
      />

      <div className="pl-4 md:pl-6">
        <h3
          className="tracking-[-0.01em] mb-1"
          style={{
            fontFamily: '"Instrument Serif", serif',
            fontSize: "clamp(1.5rem, 3vw, 2rem)",
            color: themes[theme].fg,
            lineHeight: 1.1,
          }}
        >
          {job.role}
        </h3>
        <div className="mb-5 text-sm" style={{ color: themes[theme].accent }}>
          {job.company}
        </div>
        <ul className="space-y-2">
          {job.bullets.map((b, i) => (
            <li
              key={i}
              className="text-base leading-relaxed flex gap-3"
              style={{ color: themes[theme].fgMuted }}
            >
              <span style={{ color: themes[theme].fg }}>—</span>
              <span>{b}</span>
            </li>
          ))}
        </ul>
      </div>
    </motion.div>
  );
}

/* ============================================================================
 * CONTACT — wired to Formspree (real submissions)
 * ----------------------------------------------------------------------------
 * On submit, POSTs JSON to data.formspreeUrl. Aravindh receives an email at
 * his Gmail inbox. Status states: idle → sending → sent | error.
 * ==========================================================================*/
function Contact({ theme }) {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState("idle"); // idle | sending | sent | error

  const submit = async (e) => {
    e.preventDefault();
    setStatus("sending");
    try {
      const res = await fetch(data.formspreeUrl, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Accept": "application/json",
        },
        body: JSON.stringify({
          name: form.name,
          email: form.email,
          message: form.message,
          // Formspree treats _replyto as the visitor's reply address
          _replyto: form.email,
          _subject: `New portfolio message from ${form.name}`,
        }),
      });
      if (res.ok) {
        setStatus("sent");
        setForm({ name: "", email: "", message: "" });
        setTimeout(() => setStatus("idle"), 4000);
      } else {
        setStatus("error");
        setTimeout(() => setStatus("idle"), 4500);
      }
    } catch {
      setStatus("error");
      setTimeout(() => setStatus("idle"), 4500);
    }
  };

  const contactLinks = [
    data.socials.linkedin && { label: "LinkedIn", href: data.socials.linkedin, icon: Linkedin, isExternal: true },
    data.socials.github && { label: "GitHub", href: data.socials.github, icon: Github, isExternal: true },
    data.socials.twitter && { label: "Twitter", href: data.socials.twitter, icon: Twitter, isExternal: true },
    data.phone && { label: data.phone, href: `tel:${data.phone.replace(/\s+/g, "")}`, icon: Phone, isExternal: false },
  ].filter(Boolean);

  return (
    <section id="contact" className="relative py-32 md:py-48" style={{ backgroundColor: themes[theme].bgAlt }}>
      <div className="mx-auto max-w-[1400px] px-6 md:px-10">
        <SectionHeader
          index="05"
          label="Contact"
          title='Let&rsquo;s make<br/><em style="font-style:italic;">something</em> together.'
          theme={theme}
        />

        <div className="grid grid-cols-12 gap-8">
          <div className="col-span-12 md:col-span-7">
            <Magnetic strength={0.15}>
              <a
                href={`mailto:${data.email}`}
                data-cursor="email"
                className="group inline-block"
              >
                <div
                  className="leading-[1.1] tracking-[-0.02em] transition-colors break-all"
                  style={{
                    fontFamily: '"Instrument Serif", serif',
                    fontSize: "clamp(1.5rem, 4vw, 3rem)",
                    color: themes[theme].fg,
                  }}
                >
                  <span className="inline-flex items-start gap-3">
                    {data.email}
                    <ArrowUpRight
                      className="mt-1 flex-shrink-0 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
                      size={28}
                      style={{ color: themes[theme].accent }}
                    />
                  </span>
                </div>
              </a>
            </Magnetic>

            <div className="mt-12 flex flex-col sm:flex-row flex-wrap gap-6 sm:gap-10">
              {contactLinks.map(({ label, href, icon: Icon, isExternal }) => (
                <Magnetic key={label}>
                  <a
                    href={href}
                    target={isExternal ? "_blank" : undefined}
                    rel="noreferrer"
                    data-cursor={
                      label.toLowerCase().includes("linkedin") ? "linkedin"
                      : label.toLowerCase().includes("github") ? "github"
                      : "call"
                    }
                    className="group inline-flex items-center gap-3"
                    style={{ color: themes[theme].fg }}
                  >
                    <Icon size={16} style={{ color: themes[theme].fgMuted }} />
                    <span className="text-base relative">
                      {label}
                      <span
                        className="absolute -bottom-0.5 left-0 h-px w-0 group-hover:w-full transition-all duration-500"
                        style={{ background: themes[theme].accent }}
                      />
                    </span>
                  </a>
                </Magnetic>
              ))}
            </div>
          </div>

          <div className="col-span-12 md:col-span-5">
            <form onSubmit={submit} className="space-y-6">
              <Field label="Your name" value={form.name} onChange={(v) => setForm({ ...form, name: v })} theme={theme} />
              <Field label="Email" type="email" value={form.email} onChange={(v) => setForm({ ...form, email: v })} theme={theme} />
              <Field label="What's on your mind?" value={form.message} onChange={(v) => setForm({ ...form, message: v })} theme={theme} textarea />
              <Magnetic>
                <button
                  type="submit"
                  disabled={status === "sending" || status === "sent"}
                  data-cursor="send"
                  className="group relative overflow-hidden rounded-full px-6 py-3 text-sm inline-flex items-center gap-2 disabled:opacity-60"
                  style={{
                    backgroundColor: status === "error" ? "#B91C1C" : themes[theme].fg,
                    color: themes[theme].bg,
                    transition: "background-color 0.4s",
                  }}
                >
                  <AnimatePresence mode="wait">
                    {status === "idle" && (
                      <motion.span key="idle" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="inline-flex items-center gap-2">
                        Send message
                        <ArrowUpRight size={14} className="transition-transform group-hover:rotate-45" />
                      </motion.span>
                    )}
                    {status === "sending" && (
                      <motion.span key="sending" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                        Sending…
                      </motion.span>
                    )}
                    {status === "sent" && (
                      <motion.span key="sent" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="inline-flex items-center gap-2">
                        <Sparkles size={14} /> Sent — talk soon
                      </motion.span>
                    )}
                    {status === "error" && (
                      <motion.span key="error" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="inline-flex items-center gap-2">
                        Couldn't send — try email instead
                      </motion.span>
                    )}
                  </AnimatePresence>
                </button>
              </Magnetic>

              {/* Tiny helper text below the button */}
              <p className="text-xs leading-relaxed" style={{ color: themes[theme].fgMuted }}>
                Replies usually within a day or two. For something urgent, the email link above is fastest.
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

function Field({ label, value, onChange, theme, type = "text", textarea = false }) {
  const [focus, setFocus] = useState(false);
  const active = focus || value.length > 0;
  return (
    <div className="relative">
      <label
        className="absolute left-0 pointer-events-none transition-all duration-300"
        style={{
          top: active ? 0 : 22,
          fontSize: active ? 11 : 15,
          letterSpacing: active ? "0.2em" : "0",
          textTransform: active ? "uppercase" : "none",
          color: active ? themes[theme].accent : themes[theme].fgMuted,
        }}
      >
        {label}
      </label>
      {textarea ? (
        <textarea
          rows={4}
          value={value}
          required
          onChange={(e) => onChange(e.target.value)}
          onFocus={() => setFocus(true)}
          onBlur={() => setFocus(false)}
          className="w-full bg-transparent pt-6 pb-2 outline-none resize-none text-base"
          style={{ color: themes[theme].fg, borderBottom: `1px solid ${focus ? themes[theme].accent : themes[theme].line}`, transition: "border-color 0.3s" }}
        />
      ) : (
        <input
          type={type}
          value={value}
          required
          onChange={(e) => onChange(e.target.value)}
          onFocus={() => setFocus(true)}
          onBlur={() => setFocus(false)}
          className="w-full bg-transparent pt-6 pb-2 outline-none text-base"
          style={{ color: themes[theme].fg, borderBottom: `1px solid ${focus ? themes[theme].accent : themes[theme].line}`, transition: "border-color 0.3s" }}
        />
      )}
    </div>
  );
}

/* ============================================================================
 * FOOTER
 * ==========================================================================*/
function Footer({ theme }) {
  return (
    <footer className="py-12" style={{ borderTop: `1px solid ${themes[theme].line}` }}>
      <div className="mx-auto max-w-[1400px] px-6 md:px-10 flex flex-wrap items-center justify-between gap-4 text-sm">
        <span style={{ color: themes[theme].fgMuted }}>
          © {new Date().getFullYear()} {data.name}. Handcrafted with care.
        </span>
        <span className="text-xs tracking-[0.3em] uppercase" style={{ color: themes[theme].fgMuted }}>
          Index 06 / End
        </span>
      </div>
    </footer>
  );
}

/* ============================================================================
 * BACK TO TOP
 * ==========================================================================*/
function BackToTop({ theme }) {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const on = () => setShow(window.scrollY > 800);
    window.addEventListener("scroll", on);
    return () => window.removeEventListener("scroll", on);
  }, []);
  return (
    <AnimatePresence>
      {show && (
        <motion.button
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.8 }}
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          data-cursor="top"
          aria-label="Back to top"
          className="fixed bottom-6 right-6 md:bottom-8 md:right-8 z-40 w-12 h-12 rounded-full flex items-center justify-center"
          style={{ backgroundColor: themes[theme].fg, color: themes[theme].bg }}
        >
          <ArrowUp size={16} />
        </motion.button>
      )}
    </AnimatePresence>
  );
}

/* ============================================================================
 * LOADING SCREEN
 * ==========================================================================*/
function LoadingScreen({ theme, onDone }) {
  const [progress, setProgress] = useState(0);
  useEffect(() => {
    const start = performance.now();
    const dur = 1400;
    let raf;
    const tick = (t) => {
      const p = Math.min(1, (t - start) / dur);
      setProgress(Math.round(p * 100));
      if (p < 1) raf = requestAnimationFrame(tick);
      else setTimeout(onDone, 400);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [onDone]);

  return (
    <motion.div
      initial={{ y: 0 }}
      exit={{ y: "-100%" }}
      transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
      className="fixed inset-0 z-[200] flex flex-col items-center justify-center"
      style={{ backgroundColor: themes[theme].bg }}
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-center"
      >
        <div
          className="mb-6"
          style={{
            fontFamily: '"Instrument Serif", serif',
            fontSize: "clamp(3rem, 8vw, 6rem)",
            color: themes[theme].fg,
            lineHeight: 1,
            fontStyle: "italic",
          }}
        >
          {data.firstName}.
        </div>
        <div className="w-48 h-px relative overflow-hidden mx-auto" style={{ background: themes[theme].line }}>
          <motion.div
            className="absolute left-0 top-0 h-full"
            style={{ background: themes[theme].accent, width: `${progress}%` }}
          />
        </div>
        <div className="mt-4 text-xs tracking-[0.3em] uppercase" style={{ color: themes[theme].fgMuted }}>
          {progress.toString().padStart(3, "0")} — Loading
        </div>
      </motion.div>
    </motion.div>
  );
}

/* ============================================================================
 * PIXEL MODE BANNER
 * ==========================================================================*/
function PixelBanner({ theme }) {
  return (
    <motion.div
      initial={{ y: -50, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      exit={{ y: -50, opacity: 0 }}
      className="fixed top-0 left-0 right-0 z-[60] py-2 text-center text-[10px] tracking-widest"
      style={{
        backgroundColor: themes[theme].accent,
        color: theme === "dark" ? "#0E0D0B" : "#F5F3EE",
        fontFamily: '"Press Start 2P", system-ui, monospace',
      }}
    >
      ▸ PIXEL MODE ENGAGED — CLICK LOGO AGAIN TO DISABLE ◂
    </motion.div>
  );
}

/* ============================================================================
 * MAIN APP
 * ==========================================================================*/
export default function Portfolio() {
  const [theme, setTheme] = useState("light");
  const toggleTheme = () => setTheme((t) => (t === "light" ? "dark" : "light"));

  const [loading, setLoading] = useState(true);
  const [mobileOpen, setMobileOpen] = useState(false);

  const [active, setActive] = useState("home");
  useEffect(() => {
    const ids = SECTIONS.map((s) => s.id);
    const compute = () => {
      const screenCenter = window.innerHeight / 2;
      let bestId = ids[0];
      let bestDist = Infinity;
      for (const id of ids) {
        const el = document.getElementById(id);
        if (!el) continue;
        const r = el.getBoundingClientRect();
        const sectionCenter = r.top + Math.min(r.height, window.innerHeight) / 2;
        const dist = Math.abs(sectionCenter - screenCenter);
        if (dist < bestDist) {
          bestDist = dist;
          bestId = id;
        }
      }
      if (window.scrollY < 100) bestId = "home";
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 80) {
        bestId = "contact";
      }
      setActive((prev) => (prev === bestId ? prev : bestId));
    };
    compute();
    window.addEventListener("scroll", compute, { passive: true });
    window.addEventListener("resize", compute);
    return () => {
      window.removeEventListener("scroll", compute);
      window.removeEventListener("resize", compute);
    };
  }, []);

  const { scrollYProgress } = useScroll();
  const progressWidth = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  const [logoClicks, setLogoClicks] = useState(0);
  const [pixelMode, setPixelMode] = useState(false);
  const clickTimer = useRef(null);
  const onLogoClick = useCallback(() => {
    if (logoClicks === 0 && !pixelMode) {
      clickTimer.current = setTimeout(() => setLogoClicks(0), 2500);
    }
    const next = logoClicks + 1;
    setLogoClicks(next);
    if (next >= 5) {
      setPixelMode((p) => !p);
      setLogoClicks(0);
      clearTimeout(clickTimer.current);
    } else if (pixelMode) {
      setPixelMode(false);
      setLogoClicks(0);
    }
  }, [logoClicks, pixelMode]);

  useEffect(() => {
    const id = "portfolio-fonts";
    if (document.getElementById(id)) return;
    const link = document.createElement("link");
    link.id = id;
    link.rel = "stylesheet";
    link.href = "https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=Inter:wght@300;400;500;600&family=Press+Start+2P&display=swap";
    document.head.appendChild(link);
  }, []);

  return (
    <div
      className="min-h-screen relative transition-colors duration-700"
      style={{
        backgroundColor: themes[theme].bg,
        color: themes[theme].fg,
        fontFamily: pixelMode ? '"Press Start 2P", monospace' : "Inter, system-ui, sans-serif",
        fontSize: pixelMode ? "10px" : undefined,
        cursor: pixelMode ? "crosshair" : undefined,
        imageRendering: pixelMode ? "pixelated" : undefined,
        filter: pixelMode ? "contrast(1.05) saturate(1.1)" : undefined,
      }}
    >
      <AnimatePresence>
        {loading && <LoadingScreen theme={theme} onDone={() => setLoading(false)} />}
      </AnimatePresence>

      <AnimatePresence>{pixelMode && <PixelBanner theme={theme} />}</AnimatePresence>

      <motion.div
        className="fixed top-0 left-0 h-[2px] z-[70]"
        style={{ width: progressWidth, backgroundColor: themes[theme].accent }}
      />

      <Cursor theme={theme} />

      <Navbar
        theme={theme}
        toggleTheme={toggleTheme}
        active={active}
        onLogoClick={onLogoClick}
        pixelMode={pixelMode}
        mobileOpen={mobileOpen}
        setMobileOpen={setMobileOpen}
      />

      <MobileMenu open={mobileOpen} setOpen={setMobileOpen} active={active} theme={theme} />

      <IndexCounter activeId={active} theme={theme} />

      <main id="home">
        <Hero theme={theme} />
        <About theme={theme} />
        <Work theme={theme} />
        <Resume theme={theme} />
        <Contact theme={theme} />
      </main>

      <Footer theme={theme} />
      <BackToTop theme={theme} />
    </div>
  );
}
