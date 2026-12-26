import { useEffect, useState } from "react";
import "./App.css";
import portrait from "./assets/kuldeepImage.png";
import studysync from "./assets/studysync.webp";
import projectManager from "./assets/project_manager.webp";
import authSystem from "./assets/auth_system.webp";
import studySyncAndroid from "./assets/studysync_android.webp";
import { BsLinkedin } from "react-icons/bs";
import { FaGithub, FaArrowUpRightFromSquare } from "react-icons/fa6";
import { SiLeetcode } from "react-icons/si";
import { IoMailOutline, IoLocationOutline, IoMenu, IoClose } from "react-icons/io5";

const RESUME =
  "https://drive.google.com/file/d/1979B_JJJxDpgTAHhHGTp_GGr2b2XMlgv/view?usp=sharing";
const LINKEDIN = "https://www.linkedin.com/in/kuldeepvarma/";
const GITHUB = "https://github.com/kuldeepvarma7413";
const EMAIL = "kuldeepvarma7413@gmail.com";

const metrics = [
  { value: "~90%", label: "fewer settlement mismatches", note: "Real-time partner reconciliation" },
  { value: "~60%", label: "fewer retry failures", note: "SQS + Kafka event-driven migration" },
  { value: "500+", label: "eKYC verifications / day", note: "Scaled from 150 / day" },
  { value: "$8.1K", label: "AWS saved / month", note: "DynamoDB + Lambda optimisation" },
];

const impact = [
  {
    index: "01",
    title: "Loans servicing platform",
    role: "Owner · Jupiter Money",
    body: "End-to-end ownership of core loans servicing — supporting 2K+ daily transactions, with API latency cut ~35% through caching and async processing.",
    tags: ["Kotlin", "Java", "Spring Boot", "AWS", "Kafka"],
    result: "2K+ txns / day · −35% latency",
  },
  {
    index: "02",
    title: "Reconciliation & event-driven systems",
    role: "Design + delivery · Jupiter Money",
    body: "Built real-time reconciliation for partner transactions and led migration of legacy workflows to SQS + Kafka — eliminating manual intervention for 10–12 cases a week.",
    tags: ["Kafka", "AWS SQS", "Microservices", "Distributed systems"],
    result: "−90% mismatches · −60% retry failures",
  },
  {
    index: "03",
    title: "KYC at scale",
    role: "Microservices · Jupiter Money",
    body: "Scaled eKYC from 150 to 500+ verifications a day and built a generic Partner KYC Upload API that onboarded Khatabook and Finsall, contributing to ₹10–15 Cr in loan disbursal.",
    tags: ["eKYC / CKYC", "Partner APIs", "SQS", "State machines"],
    result: "₹22–27L / month revenue · 80% less manual ops",
  },
];

const experience = [
  {
    role: "Software Development Engineer (SDE-1)",
    company: "Jupiter Money",
    period: "Apr 2026 — Present",
    place: "Bengaluru",
    points: [
      "Designed real-time reconciliation for partner transactions — settlement mismatches down ~90%, manual intervention eliminated for ~10–12 cases/week.",
      "Led migration to event-driven architecture (AWS SQS + Kafka), reducing retry failures by ~60%.",
      "Own the core Loans servicing platform end to end: ~2K+ daily transactions, API latency improved ~35%.",
      "Integrated Partner Onboarding for new financial partners.",
    ],
  },
  {
    role: "Associate Software Development Engineer",
    company: "Jupiter Money",
    period: "Oct 2025 — Mar 2026",
    place: "Bengaluru",
    points: [
      "Integrated third-party Collections CRM for Loans & Cards — ~61K+ card and ~14K+ loan records daily via API Gateway, Cognito and Kubernetes.",
      "Implemented Platform Fee logic during the loan cooling-off period, generating ₹2.5L+ revenue/month.",
      "Fixed partner transaction-status mismatches, eliminating ~4–5 manual corrections/week.",
    ],
  },
  {
    role: "Software Development Engineer Intern",
    company: "Jupiter Money",
    period: "Dec 2024 — Sep 2025",
    place: "Jaipur",
    points: [
      "Scaled eKYC capacity 150 → 500+ daily verifications (₹22–27L/month revenue).",
      "Built Generic Partner KYC Upload API — Khatabook (3.5K+ users) and Finsall (2.4K+ users); ₹10–15 Cr loan disbursal.",
      "Automated CKYC with SQS + state machine: 10K–20K monthly uploads, 80% less manual ops time.",
      "Cut AWS cost by $8,100/month by optimising DynamoDB throughput and preventing Lambda retry storms.",
    ],
  },
  {
    role: "Frontend Developer Intern",
    company: "EVE Healthcare Center",
    period: "Jun 2023 — Aug 2023",
    place: "Remote",
    points: ["Built responsive React interfaces and a portfolio website with optimised load time."],
  },
];

const skills = [
  { title: "Backend", items: ["Java", "Kotlin", "Scala", "Spring Boot", "Spring WebFlux", "Play Framework", "Node.js", "REST APIs", "Microservices"] },
  { title: "Data & messaging", items: ["PostgreSQL", "MySQL", "DynamoDB", "MongoDB", "Redis", "Elasticsearch", "Kafka", "RabbitMQ", "AWS SQS / SNS"] },
  { title: "Cloud & reliability", items: ["AWS", "Lambda", "API Gateway", "Cognito", "Docker", "Kubernetes", "CI/CD", "Grafana", "Prometheus", "Datadog"] },
  { title: "Also builds with", items: ["React", "JavaScript", "Android (Kotlin)", "System design", "Distributed systems"] },
];

const projects = [
  {
    title: "StudySync",
    kind: "Full-stack · Real-time collaboration",
    body: "Academic companion with real-time collaboration, note-taking, search and compiler-driven features, backed by MongoDB and Cloudinary.",
    image: studysync,
    href: "https://github.com/kuldeepvarma7413/StudySync-MERN",
    tags: ["React", "Node.js", "MongoDB"],
  },
  {
    title: "Project Manager",
    kind: "Full-stack · Team productivity",
    body: "Plan, assign and track team work with progress monitoring and deadline management.",
    image: projectManager,
    href: "https://github.com/kuldeepvarma7413/project_manager",
    tags: ["React", "Node.js", "PostgreSQL"],
  },
  {
    title: "Authentication System",
    kind: "Security · OAuth & JWT",
    body: "Local and Google OAuth sign-in with email verification, JWT sessions and user-status management.",
    image: authSystem,
    href: "https://github.com/kuldeepvarma7413/Authentication-using-MERN",
    tags: ["OAuth", "JWT", "MERN"],
  },
  {
    title: "StudySync Android",
    kind: "Android · Kotlin",
    body: "Native Android companion for StudySync — note sharing and real-time collaboration for study sessions.",
    image: studySyncAndroid,
    href: "https://github.com/kuldeepvarma7413/StudySync-Android",
    tags: ["Kotlin", "Android", "Jetpack"],
  },
];

/* eslint-disable-next-line react/prop-types */
function SectionHead({ index, eyebrow, title, accent }) {
  return (
    <div className="section-head reveal">
      <p className="eyebrow"><span>{index}</span>{eyebrow}</p>
      <h2>{title} <em>{accent}</em></h2>
    </div>
  );
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const year = new Date().getFullYear();

  useEffect(() => {
    const els = document.querySelectorAll(".reveal");
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      els.forEach((el) => el.classList.add("in"));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => {
        if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
      }),
      { threshold: 0.12 }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  const nav = [
    ["Impact", "#impact"], ["Experience", "#experience"], ["Skills", "#skills"],
    ["Projects", "#projects"], ["Contact", "#contact"],
  ];

  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <header className="site-header">
        <a className="brand" href="#top" aria-label="Kuldeep Varma — home">KV<span>.</span></a>
        <nav className={menuOpen ? "nav open" : "nav"} aria-label="Primary">
          {nav.map(([label, href]) => (
            <a key={href} href={href} onClick={() => setMenuOpen(false)}>{label}</a>
          ))}
          <a className="nav-resume" href={RESUME} target="_blank" rel="noreferrer">Resume <FaArrowUpRightFromSquare aria-hidden /></a>
        </nav>
        <button className="menu-btn" aria-expanded={menuOpen} aria-label="Toggle menu" onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? <IoClose /> : <IoMenu />}
        </button>
      </header>

      <main id="main">
        {/* HERO */}
        <section className="hero" id="top">
          <div className="hero-copy reveal in">
            <p className="status"><span className="dot" /> Backend Engineer (SDE-1) · Jupiter Money</p>
            <h1>Backend systems that move <em>money</em> reliably.</h1>
            <p className="lede">
              I&apos;m <strong>Kuldeep Varma</strong> — I build digital-lending and payments
              infrastructure in Java, Kotlin and Spring Boot: microservices, event-driven
              pipelines and APIs that hold up in production.
            </p>
            <div className="hero-cta">
              <a className="btn btn-primary" href="#impact">See production impact</a>
              <a className="btn btn-ghost" href={RESUME} target="_blank" rel="noreferrer">View resume</a>
            </div>
            <div className="hero-meta">
              <span><IoLocationOutline aria-hidden /> Bengaluru, India</span>
              <a href={LINKEDIN} target="_blank" rel="noreferrer" aria-label="LinkedIn"><BsLinkedin /></a>
              <a href={GITHUB} target="_blank" rel="noreferrer" aria-label="GitHub"><FaGithub /></a>
              <a href="https://leetcode.com/u/kuldeepvarma7413/" target="_blank" rel="noreferrer" aria-label="LeetCode"><SiLeetcode /></a>
              <a href={`mailto:${EMAIL}`} aria-label="Email"><IoMailOutline /></a>
            </div>
          </div>
          <div className="hero-card reveal in">
            <img src={portrait} alt="Kuldeep Varma" width="640" height="640" />
            <div className="hero-card-bar">
              <div><strong>Kuldeep Varma</strong><span>Java · Kotlin · Spring Boot · AWS · Kafka</span></div>
              <span className="hero-badge">2 yrs in production fintech</span>
            </div>
          </div>
        </section>

        {/* METRICS */}
        <section className="metrics reveal" aria-label="Production results">
          {metrics.map((m) => (
            <article key={m.label}>
              <strong>{m.value}</strong>
              <p>{m.label}</p>
              <span>{m.note}</span>
            </article>
          ))}
        </section>

        {/* IMPACT */}
        <section className="section" id="impact">
          <SectionHead index="01" eyebrow="Selected work" title="Production" accent="impact" />
          <div className="impact-grid">
            {impact.map((item) => (
              <article className="impact-card reveal" key={item.index}>
                <p className="card-index">{item.index}</p>
                <h3>{item.title}</h3>
                <p className="card-role">{item.role}</p>
                <p className="card-body">{item.body}</p>
                <div className="tags">{item.tags.map((t) => <span key={t}>{t}</span>)}</div>
                <p className="card-result">{item.result}</p>
              </article>
            ))}
          </div>
        </section>

        {/* EXPERIENCE */}
        <section className="section" id="experience">
          <SectionHead index="02" eyebrow="Career" title="Work" accent="experience" />
          <div className="timeline">
            {experience.map((job) => (
              <article className="job reveal" key={job.role + job.period}>
                <div className="job-meta">
                  <p className="job-period">{job.period}</p>
                  <p className="job-place">{job.place}</p>
                </div>
                <div className="job-main">
                  <h3>{job.role}</h3>
                  <p className="job-company">{job.company}</p>
                  <ul>{job.points.map((p) => <li key={p}>{p}</li>)}</ul>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* SKILLS */}
        <section className="section" id="skills">
          <SectionHead index="03" eyebrow="Toolbox" title="Technical" accent="skills" />
          <div className="skills-grid">
            {skills.map((group) => (
              <article className="skill-card reveal" key={group.title}>
                <h3>{group.title}</h3>
                <div className="tags">{group.items.map((s) => <span key={s}>{s}</span>)}</div>
              </article>
            ))}
          </div>
          <div className="credentials reveal">
            <article>
              <p className="eyebrow"><span>◆</span>Education</p>
              <h3>B.Tech, Computer Science</h3>
              <p>Lovely Professional University · 2021 — 2025 · CGPA 8.30</p>
            </article>
            <article>
              <p className="eyebrow"><span>◆</span>Credentials</p>
              <h3>36 Google Cloud skill badges</h3>
              <p><a href="https://g.dev/kuldeepvarma" target="_blank" rel="noreferrer">g.dev/kuldeepvarma</a> · 400+ LeetCode problems solved</p>
            </article>
          </div>
        </section>

        {/* PROJECTS */}
        <section className="section" id="projects">
          <SectionHead index="04" eyebrow="Side builds" title="Selected" accent="projects" />
          <div className="projects-grid">
            {projects.map((project) => (
              <a className="project-card reveal" key={project.title} href={project.href} target="_blank" rel="noreferrer"
                 aria-label={`${project.title} on GitHub`}>
                <div className="project-media">
                  <img src={project.image} alt="" loading="lazy" decoding="async" />
                  <span className="project-open"><FaArrowUpRightFromSquare aria-hidden /></span>
                </div>
                <div className="project-body">
                  <p className="card-role">{project.kind}</p>
                  <h3>{project.title}</h3>
                  <p className="card-body">{project.body}</p>
                  <div className="tags">{project.tags.map((t) => <span key={t}>{t}</span>)}</div>
                </div>
              </a>
            ))}
          </div>
        </section>

        {/* CONTACT */}
        <section className="section contact" id="contact">
          <div className="contact-copy reveal">
            <p className="eyebrow"><span>05</span>Contact</p>
            <h2>Let&apos;s build something <em>reliable.</em></h2>
            <p>Open to backend engineering roles and collaborations. The fastest way to reach me is email — I usually reply within a day.</p>
            <a className="contact-email" href={`mailto:${EMAIL}`}>{EMAIL}</a>
            <div className="hero-meta">
              <a href={LINKEDIN} target="_blank" rel="noreferrer" aria-label="LinkedIn"><BsLinkedin /></a>
              <a href={GITHUB} target="_blank" rel="noreferrer" aria-label="GitHub"><FaGithub /></a>
              <a href="https://leetcode.com/u/kuldeepvarma7413/" target="_blank" rel="noreferrer" aria-label="LeetCode"><SiLeetcode /></a>
            </div>
          </div>
          <form className="contact-form reveal" action="https://public.herotofu.com/v1/ca1a0aa0-47e2-11ef-9c40-81ddfd46a512" method="post" acceptCharset="UTF-8">
            <label>Name<input name="Name" type="text" placeholder="Your name" autoComplete="name" /></label>
            <label>Email<input name="Email" type="email" placeholder="you@company.com" autoComplete="email" required /></label>
            <label>Message<textarea name="Message" rows="4" placeholder="Role, project, or just hello…" /></label>
            <div className="honeypot" aria-hidden="true"><input type="text" name="_gotcha" tabIndex="-1" autoComplete="off" /></div>
            <button className="btn btn-primary" type="submit">Send message</button>
          </form>
        </section>
      </main>

      <footer className="site-footer">
        <a className="brand" href="#top">KV<span>.</span></a>
        <p>Backend Engineer (SDE-1) at Jupiter Money · Bengaluru</p>
        <p className="footer-note">© {year} Kuldeep Varma</p>
        <a className="footer-top" href="#top">Back to top ↑</a>
      </footer>
    </>
  );
}
