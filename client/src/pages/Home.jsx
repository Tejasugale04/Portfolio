import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  FaLinkedin,
  FaGithub,
  FaInstagram,
  FaArrowRight,
  FaEnvelope,
  FaPhoneAlt,
  FaCloud,
  FaServer,
  FaShieldAlt,
  FaChartLine,
  FaCode,
  FaLaptopCode,
  FaCogs,
  FaCodeBranch,
  FaDocker,
  FaAws,
  FaJenkins,
  FaPython,
  FaArrowDown,
} from "react-icons/fa";
import { SiKubernetes, SiTerraform, SiGrafana } from "react-icons/si";
import {
  FaGraduationCap,
  FaBookOpen,
  FaSchool,
  FaCertificate,
  FaAward,
  FaTerminal,
  FaQuoteLeft,
  FaCheckCircle,
  FaBolt,
  FaLock,
  FaCubes,
  FaBriefcase,
  FaMapMarkerAlt,
  FaCalendarAlt,
} from "react-icons/fa";
import portrait from "../assets/portfolio1.png";

const roles = [
  "DevOps Engineer",
  "Cloud Architect",
  "Server Specialist",
  "CI/CD Engineer",
  "DevSecOps Expert",
];

const terminalCommands = [
  "$ terraform apply --auto-approve",
  "$ kubectl get pods -A",
  "$ docker build -t app:latest .",
  "$ ansible-playbook deploy.yml",
  "$ argocd app sync production",
  "$ trivy image app:latest",
];

const highlights = [
  { Icon: FaBolt, title: "Automation First", desc: "IaC, CI/CD & GitOps everywhere.", color: "#FF9900" },
  { Icon: FaLock, title: "Security By Default", desc: "DevSecOps scanning at every stage.", color: "#a855f7" },
  { Icon: FaCubes, title: "Cloud Native", desc: "Containers, K8s & microservices.", color: "#326CE5" },
  { Icon: FaCheckCircle, title: "Production Ready", desc: "Observable, scalable, compliant.", color: "#10b981" },
];

const orbitIcons1 = [
  { Icon: FaDocker, color: "#2496ED" },
  { Icon: SiKubernetes, color: "#326CE5" },
  { Icon: FaAws, color: "#FF9900" },
  { Icon: FaJenkins, color: "#D33833" },
  { Icon: SiTerraform, color: "#844FBA" },
];

const orbitIcons2 = [
  { Icon: SiGrafana, color: "#F46800" },
  { Icon: FaPython, color: "#3776AB" },
  { Icon: FaShieldAlt, color: "#a855f7" },
  { Icon: FaCogs, color: "#22d3ee" },
];

const stats = [
  { value: "2+", label: "Years of Learning" },
  { value: "25+", label: "Tools Mastered" },
  { value: "10+", label: "Projects Built" },
  { value: "2", label: "Major Certifications" },
];

const expertise = [
  { t: "DevOps & Automation", d: "Docker · Kubernetes · Terraform · Ansible · Jenkins", Icon: FaCogs, color: "#2496ED" },
  { t: "Cloud Platforms", d: "AWS · Azure · Infrastructure as Code", Icon: FaCloud, color: "#FF9900" },
  { t: "Server Management", d: "Ubuntu · CentOS · RHEL · Windows Server", Icon: FaServer, color: "#10b981" },
  { t: "CI/CD", d: "Jenkins · GitHub Actions · ArgoCD", Icon: FaCodeBranch, color: "#D33833" },
  { t: "DevSecOps", d: "SonarQube · Trivy · SSL/TLS · Hardening", Icon: FaShieldAlt, color: "#a855f7" },
  { t: "Monitoring & ERP", d: "Grafana · Prometheus · ELK · Odoo", Icon: FaChartLine, color: "#F46800" },
  { t: "Programming", d: "C · C++ · Python · Shell Scripting", Icon: FaCode, color: "#3776AB" },
  { t: "Web Development", d: "HTML5 · CSS · ReactJS · Bootstrap", Icon: FaLaptopCode, color: "#61DAFB" },
];

const education = [
  {
    date: "2020 — 2024",
    period: "Jul 2020 – Jun 2024",
    degree: "B.E. in Computer Science & Engineering",
    school:
      "Sandip Foundation's, Sandip Institute of Engineering and Management College",
    place: "Nashik",
    grade: "CGPA 7.71",
    Icon: FaGraduationCap,
    color: "#22d3ee",
  },
  {
    date: "2020",
    period: "Feb 2020",
    degree: "HSC (12th) — Maharashtra State Board",
    school: "Modern Junior College",
    place: "Akole",
    grade: "69.69%",
    Icon: FaBookOpen,
    color: "#f59e0b",
  },
  {
    date: "2018",
    period: "Mar 2018",
    degree: "SSC (10th) — Maharashtra State Board",
    school: "Agasti Secondary & Higher Secondary School",
    place: "Samsherpur",
    grade: "85%",
    Icon: FaSchool,
    color: "#10b981",
  },
];

const certifications = [
  {
    program: "PG Diploma in IT Infrastructure, System & Security",
    institute: "CDAC's Advanced Computing Training School",
    place: "Pune",
    period: "Feb 2025 – Aug 2025",
    grade: "Grade A",
    summary:
      "Post-Graduate specialization focused on advanced DevSecOps principles and hands-on application, with deep training in Cybersecurity (NDC, PKI) and Network Fundamentals. Comprehensive practical experience includes Linux Administration (RHEL / CentOS / Ubuntu) and large-scale infrastructure projects.",
    tags: ["DevSecOps", "Cybersecurity", "PKI", "Linux Admin", "Networking"],
    Icon: FaAward,
    color: "#a855f7",
    progress: 100,
  },
  {
    program: "Web Development",
    institute: "TechnoKraft Training Solutions",
    place: "Nashik",
    period: "Training Certificate",
    grade: "Certified",
    summary:
      "Hands-on training in modern web development — HTML5, CSS, JavaScript, and ReactJS — covering responsive design, component architecture, and production-ready front-end workflows.",
    tags: ["HTML5", "CSS", "JavaScript", "ReactJS"],
    Icon: FaCertificate,
    color: "#61DAFB",
    progress: 100,
  },
];

/* ----- Typewriter hook ----- */
function useTypewriter(words, speed = 90, pause = 1800) {
  const [index, setIndex] = useState(0);
  const [text, setText] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const word = words[index % words.length];
    let timeout;

    if (!deleting && text !== word) {
      timeout = setTimeout(() => setText(word.slice(0, text.length + 1)), speed);
    } else if (!deleting && text === word) {
      timeout = setTimeout(() => setDeleting(true), pause);
    } else if (deleting && text !== "") {
      timeout = setTimeout(() => setText(word.slice(0, text.length - 1)), speed / 2);
    } else if (deleting && text === "") {
      setDeleting(false);
      setIndex((i) => i + 1);
    }

    return () => clearTimeout(timeout);
  }, [text, deleting, index, words, speed, pause]);

  return text;
}

/* ----- Terminal window with typing commands + output lines ----- */
function Terminal() {
  const cmd = useTypewriter(terminalCommands, 55, 1600);

  return (
    <div className="relative dark-card font-mono text-sm overflow-hidden">
      {/* Title bar */}
      <div className="flex items-center justify-between px-4 py-2.5 border-b border-white/10 bg-white/[0.03]">
        <div className="flex items-center gap-2">
          <span className="w-3 h-3 rounded-full bg-red-400/70" />
          <span className="w-3 h-3 rounded-full bg-yellow-400/70" />
          <span className="w-3 h-3 rounded-full bg-emerald-400/70" />
        </div>
        <div className="flex items-center gap-2 text-[10px] text-white/50 uppercase tracking-[0.2em]">
          <FaTerminal size={10} />
          tejas@devops
        </div>
        <span className="font-mono text-[10px] text-white/30">~/infra</span>
      </div>

      {/* Body */}
      <div className="px-5 py-5 space-y-1.5 min-h-[240px]">
        <p className="text-emerald-400/80">
          <span className="text-white/40">✓</span> connected to{" "}
          <span className="text-cyan-300">aws-eks</span> · us-east-1
        </p>
        <p className="text-white/50">
          <span className="text-amber-300">→</span> 12 services · 8 nodes · 47 pods healthy
        </p>
        <p className="text-white/40">─────────────────────────</p>
        <p className="text-white">
          {cmd}
          <span className="inline-block w-[7px] h-[14px] bg-white ml-0.5 align-middle animate-typing-caret" />
        </p>
        <p className="text-emerald-400/90">
          <span className="text-white/40">$</span> deployment.apps/web-api{" "}
          <span className="text-emerald-300">scaled</span>
        </p>
        <p className="text-cyan-300/80">
          <span className="text-white/40">$</span> hpa triggered:{" "}
          <span className="text-white">3 → 6 replicas</span>
        </p>
        <p className="text-white/50">
          <span className="text-white/40">$</span> monitoring handoff →{" "}
          <span className="text-orange-300">grafana</span>
        </p>

        {/* Scan line */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <div className="absolute inset-x-0 h-24 bg-gradient-to-b from-transparent via-white/[0.05] to-transparent animate-scan-line" />
        </div>
      </div>

      {/* Status bar */}
      <div className="flex items-center justify-between px-4 py-2 border-t border-white/10 bg-white/[0.02] text-[10px] text-white/40 uppercase tracking-[0.2em]">
        <span className="flex items-center gap-2">
          <span className="relative flex h-1.5 w-1.5">
            <span className="absolute inline-flex h-full w-full rounded-full bg-emerald-400 animate-ping" />
            <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-400" />
          </span>
          running
        </span>
        <span>cpu 12% · mem 28%</span>
      </div>
    </div>
  );
}

export default function Home() {
  const role = useTypewriter(roles);

  return (
    <>
      {/* Hero */}
      <section className="relative min-h-screen bg-ink text-white overflow-hidden">
        {/* Animated grid backdrop */}
        <div
          className="absolute inset-0 opacity-[0.12] animate-grid-drift pointer-events-none"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.9) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.9) 1px, transparent 1px)",
            backgroundSize: "60px 60px",
            maskImage:
              "radial-gradient(ellipse 80% 70% at 50% 40%, black 20%, transparent 80%)",
            WebkitMaskImage:
              "radial-gradient(ellipse 80% 70% at 50% 40%, black 20%, transparent 80%)",
          }}
          aria-hidden
        />

        {/* Constellation dots */}
        <div className="absolute inset-0 pointer-events-none" aria-hidden>
          {[
            { x: "10%", y: "20%", d: "0s" },
            { x: "80%", y: "15%", d: "0.6s" },
            { x: "30%", y: "70%", d: "1.2s" },
            { x: "65%", y: "80%", d: "1.8s" },
            { x: "92%", y: "60%", d: "0.3s" },
            { x: "5%", y: "55%", d: "2.4s" },
          ].map((p, i) => (
            <span
              key={i}
              className="absolute w-1 h-1 rounded-full bg-white/40 animate-blink"
              style={{ left: p.x, top: p.y, animationDelay: p.d }}
            />
          ))}
        </div>

        {/* Vignette */}
        <div className="absolute inset-0 bg-gradient-to-b from-ink/40 via-transparent to-ink pointer-events-none" aria-hidden />

        <div className="relative max-w-7xl mx-auto grid md:grid-cols-2 gap-0 min-h-screen">
          {/* Left — copy */}
          <div className="flex items-center px-8 md:px-12 pt-32 pb-16 md:pt-40 md:pb-20 relative z-10">
            <div className="max-w-lg w-full">
              <div className="flex items-center gap-3 mb-6 animate-fade-in">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full rounded-full bg-emerald-400/80 animate-ping" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
                </span>
                <p className="text-xs font-medium uppercase tracking-[0.3em] text-white/60">
                  Available for work
                </p>
              </div>

              {/* Name with gradient + animated underline */}
              <div className="relative mb-8">
                <h1
                  className="relative text-4xl sm:text-5xl md:text-[6.5rem] font-black uppercase tracking-tight leading-[0.9] animate-fade-up"
                  style={{ animationDelay: "0.1s" }}
                >
                  <span className="block bg-gradient-to-br from-white via-white to-white/30 bg-clip-text text-transparent">
                    Tejas
                  </span>
                  <span className="block bg-gradient-to-br from-white/80 via-white/50 to-white/20 bg-clip-text text-transparent">
                    Ugale
                  </span>
                  <span className="absolute -top-6 -right-2 md:-right-6 font-mono text-xs text-white/30 rotate-6">
                    / 01
                  </span>
                </h1>
                <div className="relative mt-4 h-[2px] w-48 overflow-hidden origin-left animate-line-draw">
                  <div className="absolute inset-0 bg-white/20" />
                  <div className="absolute inset-y-0 -inset-x-1/2 w-1/2 bg-gradient-to-r from-transparent via-white to-transparent animate-line-sweep" />
                </div>
              </div>

              {/* Typewriter role */}
              <div
                className="flex items-center gap-3 mb-6 animate-fade-up"
                style={{ animationDelay: "0.25s" }}
              >
                <span className="font-mono text-xs uppercase tracking-[0.25em] text-white/40">
                  &gt;
                </span>
                <p className="text-xl md:text-2xl font-semibold">
                  {role}
                  <span className="inline-block w-[3px] h-6 md:h-7 bg-white ml-1 align-middle animate-typing-caret" />
                </p>
              </div>

              <p
                className="text-sm md:text-[15px] text-white/60 leading-relaxed mb-10 max-w-md animate-fade-up"
                style={{ animationDelay: "0.35s" }}
              >
                Results-driven DevOps professional with a Postgraduate Diploma in
                IT Infrastructure, Systems &amp; Security. I architect and
                automate resilient cloud environments — engineering secure CI/CD
                pipelines, container orchestration, and observability that keep
                production systems fast, compliant, and always-on.
              </p>

              {/* Stats strip — 2x2 on mobile, 4-up on desktop */}
              <div
                className="grid grid-cols-2 sm:grid-cols-4 gap-y-4 border-y border-white/10 py-5 mb-10 animate-fade-up"
                style={{ animationDelay: "0.45s" }}
              >
                {stats.map((s, i) => (
                  <div
                    key={s.label}
                    className={`px-3 ${
                      i % 2 !== 0 ? "border-l border-white/10" : ""
                    } ${
                      i !== 0 ? "sm:border-l sm:border-white/10" : ""
                    }`}
                  >
                    <p className="text-2xl md:text-3xl font-bold text-white">
                      {s.value}
                    </p>
                    <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-white/40 mt-1">
                      {s.label}
                    </p>
                  </div>
                ))}
              </div>

              <div
                className="flex flex-wrap items-center gap-4 mb-12 animate-fade-up"
                style={{ animationDelay: "0.55s" }}
              >
                <Link to="/projects" className="btn-filled-dark">
                  View My Work <FaArrowRight size={10} />
                </Link>
                <Link to="/contact" className="btn-outline-light">
                  Contact Me
                </Link>
              </div>

              {/* Contact strip */}
              <div
                className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-5 mb-8 animate-fade-up"
                style={{ animationDelay: "0.6s" }}
              >
                <a
                  href="mailto:tejasshivajiugale@gmail.com"
                  className="group inline-flex items-center gap-2.5 text-white/70 hover:text-white transition-colors"
                >
                  <span className="w-8 h-8 border border-white/20 flex items-center justify-center group-hover:border-white group-hover:bg-white group-hover:text-ink transition-colors">
                    <FaEnvelope size={12} />
                  </span>
                  <span className="text-[13px] font-medium">
                    tejasshivajiugale@gmail.com
                  </span>
                </a>
                <a
                  href="tel:+917219194542"
                  className="group inline-flex items-center gap-2.5 text-white/70 hover:text-white transition-colors"
                >
                  <span className="w-8 h-8 border border-white/20 flex items-center justify-center group-hover:border-white group-hover:bg-white group-hover:text-ink transition-colors">
                    <FaPhoneAlt size={11} />
                  </span>
                  <span className="text-[13px] font-medium font-mono tracking-wider">
                    +91 72191 94542
                  </span>
                </a>
              </div>

              <div
                className="flex items-center gap-5 text-white/70 animate-fade-up"
                style={{ animationDelay: "0.7s" }}
              >
                <a href="https://www.linkedin.com/in/tejasugale/" target="_blank" rel="noreferrer" className="hover:text-white hover:-translate-y-0.5 transition-all"><FaLinkedin size={18} /></a>
                <a href="https://github.com/Tejasugale04" target="_blank" rel="noreferrer" className="hover:text-white hover:-translate-y-0.5 transition-all"><FaGithub size={18} /></a>
                <a href="https://www.instagram.com/iam_tejasugale/" target="_blank" rel="noreferrer" className="hover:text-white hover:-translate-y-0.5 transition-all"><FaInstagram size={18} /></a>
              </div>
            </div>
          </div>

          {/* Right — portrait with orbiting tech + animated frame */}
          <div className="relative flex items-center justify-center px-4 md:px-8 py-10 md:py-20 overflow-hidden">
            {/* Ambient glow */}
            <div className="absolute w-[18rem] h-[18rem] md:w-[28rem] md:h-[28rem] rounded-full bg-white/[0.06] blur-3xl animate-pulse-soft" aria-hidden />
            <div className="absolute w-[14rem] h-[14rem] md:w-[20rem] md:h-[20rem] rounded-full bg-white/[0.04] blur-2xl animate-pulse-soft" style={{ animationDelay: "2s" }} aria-hidden />

            {/* Orbit rings */}
            <div className="absolute w-[18rem] h-[18rem] md:w-[28rem] md:h-[28rem] rounded-full border border-dashed border-white/15 animate-ring-spin pointer-events-none" aria-hidden />
            <div className="absolute w-[14rem] h-[14rem] md:w-[22rem] md:h-[22rem] rounded-full border border-white/5 animate-ring-spin-reverse pointer-events-none" aria-hidden />

            {/* Orbiting tech icons — inner orbit */}
            {orbitIcons1.map(({ Icon, color }, i) => (
              <div
                key={i}
                className="absolute w-9 h-9 md:w-10 md:h-10 pointer-events-none [--orbit-r:8rem] md:[--orbit-r:13rem]"
                style={{
                  animation: `orbit-1 22s linear infinite`,
                  animationDelay: `${(-22 / orbitIcons1.length) * i}s`,
                }}
                aria-hidden
              >
                <div
                  className="w-10 h-10 rounded-full border flex items-center justify-center bg-ink/60 backdrop-blur-sm"
                  style={{
                    borderColor: `${color}66`,
                    boxShadow: `0 0 18px ${color}55`,
                  }}
                >
                  <Icon className="text-lg" style={{ color }} />
                </div>
              </div>
            ))}

            {/* Orbiting tech icons — outer orbit */}
            {orbitIcons2.map(({ Icon, color }, i) => (
              <div
                key={i}
                className="absolute w-8 h-8 md:w-9 md:h-9 pointer-events-none [--orbit-r-2:10rem] md:[--orbit-r-2:16rem]"
                style={{
                  animation: `orbit-2 32s linear infinite`,
                  animationDelay: `${(-32 / orbitIcons2.length) * i}s`,
                }}
                aria-hidden
              >
                <div
                  className="w-9 h-9 rounded-full border flex items-center justify-center bg-ink/60 backdrop-blur-sm"
                  style={{
                    borderColor: `${color}55`,
                    boxShadow: `0 0 14px ${color}44`,
                  }}
                >
                  <Icon className="text-base" style={{ color }} />
                </div>
              </div>
            ))}

            {/* Portrait card with viewfinder corners */}
            <div
              className="relative z-10 w-64 md:w-72 aspect-[4/5] animate-fade-scale animate-float group"
              style={{ animationDelay: "0.2s" }}
            >
              {/* Corner brackets */}
              {["-top-3 -left-3 border-t border-l", "-top-3 -right-3 border-t border-r", "-bottom-3 -left-3 border-b border-l", "-bottom-3 -right-3 border-b border-r"].map(
                (pos) => (
                  <span
                    key={pos}
                    className={`absolute ${pos} w-6 h-6 border-white/60 animate-blink`}
                  />
                )
              )}

              <div className="relative w-full h-full overflow-hidden shadow-2xl shadow-black/60 hover:scale-[1.03] transition-transform duration-700 ease-out">
                <img
                  src={portrait}
                  alt="Tejas"
                  className="absolute inset-0 w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-[1200ms] ease-out"
                />
                {/* Gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent to-transparent pointer-events-none" />
                {/* Thin white frame */}
                <div className="absolute inset-[6px] border border-white/10 pointer-events-none" />
                {/* Scan line */}
                <div className="absolute inset-0 overflow-hidden pointer-events-none">
                  <div className="absolute inset-x-0 h-24 bg-gradient-to-b from-transparent via-white/10 to-transparent animate-scan-line" />
                </div>
                {/* Bottom label */}
                <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-[9px] font-mono uppercase tracking-[0.3em] text-white/70">
                  <span>REC ·</span>
                  <span className="flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-red-500 animate-pulse" />
                    LIVE
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 z-10">
          <span className="font-mono text-[9px] uppercase tracking-[0.3em] text-white/40">
            Scroll
          </span>
          <FaArrowDown className="text-white/60 animate-bounce-down" size={12} />
        </div>
      </section>

      {/* Introduction */}
      <section className="bg-ink py-24 px-8 border-t border-white/5 relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <div className="absolute inset-x-0 h-40 bg-gradient-to-b from-transparent via-white/[0.02] to-transparent animate-scan-line" />
        </div>

        <div className="max-w-6xl mx-auto relative">
          {/* Header row */}
          <div className="flex items-end justify-between mb-10 animate-fade-up">
            <div>
              <p className="eyebrow mb-3">02 / Introduction</p>
              <h2 className="text-3xl md:text-5xl lg:text-6xl font-bold leading-[1.05] max-w-4xl">
                Building{" "}
                <span className="relative inline-block">
                  <span className="bg-gradient-to-r from-white via-white to-white/30 bg-clip-text text-transparent">
                    reliable, secure,
                  </span>
                  <span className="absolute -bottom-1 left-0 right-0 h-[2px] bg-gradient-to-r from-white/80 to-transparent" />
                </span>{" "}
                and <span className="text-white/40">automated infrastructure</span>{" "}
                that runs itself.
              </h2>
            </div>
            <span className="hidden md:flex items-center gap-2 font-mono text-xs text-white/40 whitespace-nowrap">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full rounded-full bg-white/40 animate-ping" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-white" />
              </span>
              A Quiet Craft
            </span>
          </div>

          {/* Pull quote */}
          <div
            className="dark-card p-6 md:p-8 mb-12 animate-fade-up"
            style={{ animationDelay: "0.2s" }}
          >
            <div className="flex items-start gap-5">
              <FaQuoteLeft className="text-2xl text-white/30 shrink-0 mt-1 animate-blink" />
              <p className="text-lg md:text-xl text-white/90 leading-relaxed font-light italic">
                "I'm a Computer Engineer with a Postgraduate Diploma in{" "}
                <span className="text-white font-medium not-italic">
                  IT Infrastructure, Systems &amp; Security
                </span>{" "}
                — building systems that are fast, compliant, and always-on."
              </p>
            </div>
            <div className="mt-5 flex items-center gap-3">
              <span className="h-px w-10 bg-white/40" />
              <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-white/50">
                Tejas Ugale · DevOps Engineer
              </span>
            </div>
          </div>

          {/* Main content grid — copy + terminal */}
          <div className="grid md:grid-cols-12 gap-10 mb-16">
            <div
              className="md:col-span-7 space-y-6 text-white/70 leading-relaxed animate-fade-up"
              style={{ animationDelay: "0.3s" }}
            >
              <p>
                I specialize in{" "}
                <span className="relative inline-block px-2 py-0.5 mx-0.5 text-white font-semibold">
                  <span className="absolute inset-0 bg-white/10 border border-white/20" />
                  <span className="relative">server management</span>
                </span>{" "}
                and administration on Linux (Ubuntu, CentOS, RHEL) and Windows
                Server — handling configurations, permissions, hardening,
                patching, and routine maintenance.
              </p>
              <p>
                I design and automate cloud-native infrastructure with{" "}
                <span className="text-[#2496ED] font-medium">Docker</span>,{" "}
                <span className="text-[#326CE5] font-medium">Kubernetes</span>,{" "}
                <span className="text-[#844FBA] font-medium">Terraform</span>,{" "}
                <span className="text-[#EE0000] font-medium">Ansible</span>, and{" "}
                <span className="text-[#FF9900] font-medium">AWS / Azure</span>{" "}
                — building CI/CD pipelines with{" "}
                <span className="text-[#D33833] font-medium">Jenkins</span>{" "}
                &amp; GitHub, monitoring with{" "}
                <span className="text-[#F46800] font-medium">Grafana</span>,{" "}
                <span className="text-[#E6522C] font-medium">Prometheus</span>{" "}
                &amp; ELK, and hardening delivery through DevSecOps tools like{" "}
                <span className="text-[#4E9BCD] font-medium">SonarQube</span>,{" "}
                Trivy, and{" "}
                <span className="text-[#EF7B4D] font-medium">ArgoCD</span>.
              </p>
              <p>
                I also work with{" "}
                <span className="text-[#714B67] font-medium">Odoo</span> —
                deploying, configuring, and maintaining Odoo ERP environments
                for business operations.
              </p>
              <p>
                Beyond operations, I also write code — comfortable with{" "}
                <span className="text-[#3776AB] font-medium">Python</span>,{" "}
                <span className="text-[#00599C] font-medium">C / C++</span>, and{" "}
                <span className="text-[#61DAFB] font-medium">ReactJS</span> /
                HTML / CSS — shipping end-to-end, from infrastructure to
                interface.
              </p>
            </div>

            <div
              className="md:col-span-5 animate-fade-up"
              style={{ animationDelay: "0.4s" }}
            >
              <Terminal />
            </div>
          </div>

          {/* Highlight strip */}
          <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-3 mb-20">
            {highlights.map(({ Icon, title, desc, color }, i) => (
              <div
                key={title}
                className="dark-card p-5 hover:-translate-y-1 transition-all duration-500 animate-fade-up group"
                style={{ animationDelay: `${0.1 * i + 0.4}s` }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = `${color}80`;
                  e.currentTarget.style.boxShadow = `0 18px 30px -10px ${color}33`;
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = "";
                  e.currentTarget.style.boxShadow = "";
                }}
              >
                <Icon
                  className="text-2xl mb-4 animate-blink group-hover:scale-125 transition-transform duration-500"
                  style={{
                    color,
                    filter: `drop-shadow(0 0 6px ${color}88)`,
                    animationDelay: `${i * 0.3}s`,
                  }}
                />
                <h5 className="text-sm font-semibold text-white mb-1">
                  {title}
                </h5>
                <p className="text-xs text-white/50 leading-relaxed">{desc}</p>
                <span
                  className="absolute bottom-2 right-2 font-mono text-[9px]"
                  style={{ color: `${color}99` }}
                >
                  0{i + 1}
                </span>
              </div>
            ))}
          </div>

          {/* Expertise cards */}
          <div className="mt-20">
            <div className="flex items-end justify-between mb-8">
              <div>
                <p className="eyebrow mb-3">Core Expertise</p>
                <h3 className="text-2xl md:text-3xl font-semibold text-white">What I do best.</h3>
              </div>
              <span className="hidden md:block font-mono text-xs text-white/40">08 / areas</span>
            </div>
            <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-5">
              {expertise.map((item, i) => {
                const { Icon, color } = item;
                return (
                  <div
                    key={item.t}
                    className="dark-card p-6 cursor-default animate-fade-up hover:scale-[1.04] hover:-translate-y-1 hover:shadow-2xl transition-all duration-500 ease-out group"
                    style={{ animationDelay: `${0.08 * i}s` }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.borderColor = `${color}80`;
                      e.currentTarget.style.boxShadow = `0 20px 40px -10px ${color}33`;
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.borderColor = "";
                      e.currentTarget.style.boxShadow = "";
                    }}
                  >
                    <span className="absolute top-3 right-3 flex h-2 w-2">
                      <span className="absolute inline-flex h-full w-full rounded-full animate-ping" style={{ backgroundColor: `${color}80` }} />
                      <span className="relative inline-flex h-2 w-2 rounded-full" style={{ backgroundColor: color }} />
                    </span>
                    <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" style={{ background: `radial-gradient(circle at top left, ${color}1a, transparent 60%)` }} />
                    <div className="relative z-10">
                      <div className="mb-5 animate-float" style={{ animationDelay: `${i * 0.4}s` }}>
                        <Icon className="text-3xl group-hover:scale-125 group-hover:-rotate-6 transition-all duration-500 ease-out animate-blink" style={{ color, filter: `drop-shadow(0 0 8px ${color}55)`, animationDelay: `${i * 0.15}s` }} />
                      </div>
                      <div className="flex items-start justify-between mb-2">
                        <p className="font-mono text-[10px]" style={{ color: `${color}99` }}>{String(i + 1).padStart(2, "0")}</p>
                        <span className="font-mono text-[10px] text-white/40 group-hover:translate-x-1 transition-all duration-500">↗</span>
                      </div>
                      <h4 className="text-base font-semibold text-white mb-2">{item.t}</h4>
                      <div className="h-px w-6 group-hover:w-16 transition-all duration-500 mb-3" style={{ backgroundColor: color }} />
                      <p className="text-xs text-white/60 leading-relaxed">{item.d}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Experience */}
          <div className="mt-24">
            <div className="flex items-end justify-between mb-10">
              <div>
                <p className="eyebrow mb-3">Experience</p>
                <h3 className="text-2xl md:text-3xl font-semibold text-white">
                  Currently working.
                </h3>
              </div>
              <span className="hidden md:flex items-center gap-2 font-mono text-xs text-emerald-400">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full rounded-full bg-emerald-400/60 animate-ping" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
                </span>
                Active Role
              </span>
            </div>

            <div
              className="dark-card p-7 md:p-10 animate-fade-up relative overflow-hidden group"
              style={{ animationDelay: "0.1s" }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = "#10b98180";
                e.currentTarget.style.boxShadow = "0 20px 40px -10px #10b98133";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = "";
                e.currentTarget.style.boxShadow = "";
              }}
            >
              {/* Ambient scan line */}
              <div className="absolute inset-0 pointer-events-none overflow-hidden">
                <div
                  className="absolute inset-x-0 h-24 animate-scan-line"
                  style={{
                    background:
                      "linear-gradient(to bottom, transparent, #10b98115, transparent)",
                  }}
                />
              </div>

              {/* Radial wash from top-right */}
              <div
                className="absolute inset-0 pointer-events-none"
                style={{
                  background:
                    "radial-gradient(circle at 90% 10%, rgba(16,185,129,0.08), transparent 55%)",
                }}
              />

              {/* "Live" tag */}
              <span className="absolute top-5 right-5 inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] text-emerald-400 border border-emerald-400/40 bg-emerald-400/10 px-2.5 py-1 z-10">
                <span className="relative flex h-1.5 w-1.5">
                  <span className="absolute inline-flex h-full w-full rounded-full bg-emerald-400/60 animate-ping" />
                  <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-400" />
                </span>
                Live · Full-time
              </span>

              <div className="relative z-10 grid md:grid-cols-[auto_1fr] gap-6 md:gap-10">
                {/* Company icon */}
                <div className="relative">
                  <span
                    className="absolute inset-[-6px] rounded-2xl border border-dashed border-emerald-400/40 animate-ring-spin pointer-events-none"
                    aria-hidden
                  />
                  <div
                    className="relative w-20 h-20 rounded-2xl border-2 flex items-center justify-center animate-node-glow"
                    style={{
                      borderColor: "#10b98188",
                      backgroundColor: "#10b98115",
                      boxShadow: "0 0 24px #10b98144",
                    }}
                  >
                    <FaBriefcase
                      className="text-3xl animate-blink"
                      style={{
                        color: "#10b981",
                        filter: "drop-shadow(0 0 8px #10b98188)",
                      }}
                    />
                  </div>
                </div>

                {/* Details */}
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-emerald-400/90 mb-2">
                    01 / Feb 2026 — Present · Ongoing
                  </p>
                  <h4 className="text-2xl md:text-3xl font-bold text-white leading-tight mb-1 group-hover:translate-x-1 transition-transform duration-500">
                    DevOps Engineer
                  </h4>
                  <p className="text-base md:text-lg text-white/80 mb-4">
                    <span className="text-emerald-400 font-semibold">
                      Techspawn Solutions
                    </span>
                    <span className="text-white/40"> — Pune, India</span>
                  </p>

                  {/* Meta row */}
                  <div className="flex flex-wrap items-center gap-5 mb-5 text-[11px] font-mono uppercase tracking-[0.15em] text-white/50">
                    <span className="flex items-center gap-2">
                      <FaCalendarAlt className="text-emerald-400/70" size={10} />
                      Full-time
                    </span>
                    <span className="flex items-center gap-2">
                      <FaMapMarkerAlt className="text-emerald-400/70" size={10} />
                      Pune, India
                    </span>
                    <span className="flex items-center gap-2">
                      <FaBriefcase className="text-emerald-400/70" size={10} />
                      On-site
                    </span>
                  </div>

                  <p className="text-sm md:text-base text-white/70 leading-relaxed mb-5">
                    Driving DevOps practices across client projects — handling
                    server management, automated deployments, and secure CI/CD
                    pipelines with{" "}
                    <span className="text-[#f5f5f5] font-medium">GitHub</span>{" "}
                    and <span className="text-[#FC6D26] font-medium">GitLab</span>.
                    Containerizing applications with{" "}
                    <span className="text-[#2496ED] font-medium">Docker</span>{" "}
                    and orchestrating them on{" "}
                    <span className="text-[#326CE5] font-medium">Kubernetes</span>,
                    automating workflows with{" "}
                    <span className="text-[#EA4B71] font-medium">n8n</span>, and
                    deploying, configuring &amp; maintaining{" "}
                    <span className="text-[#714B67] font-medium">Odoo</span> ERP
                    environments for business operations.
                  </p>

                  {/* Responsibilities */}
                  <div className="flex flex-wrap gap-2">
                    {[
                      "Server Management",
                      "Deployment",
                      "CI/CD",
                      "GitHub",
                      "GitLab",
                      "Docker & Kubernetes",
                      "Automation with n8n",
                      "Odoo",
                      "Linux Administration",
                      "Production Support",
                    ].map((tag, tIdx) => (
                      <span
                        key={tag}
                        className="font-mono text-[10px] uppercase tracking-[0.15em] px-2 py-1 transition-all duration-300 hover:scale-105"
                        style={{
                          color: "#10b981dd",
                          borderWidth: 1,
                          borderStyle: "solid",
                          borderColor: "#10b98133",
                          backgroundColor: "#10b98108",
                          animation: `blink 2.6s ease-in-out ${tIdx * 0.15}s infinite`,
                        }}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Education */}
          <div className="mt-24 relative">
            <div className="flex items-end justify-between mb-10">
              <div>
                <p className="eyebrow mb-3">Education</p>
                <h3 className="text-2xl md:text-3xl font-semibold text-white">
                  Academic background.
                </h3>
              </div>
              <span className="hidden md:flex items-center gap-2 font-mono text-xs text-white/40">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full rounded-full bg-white/40 animate-ping" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-white" />
                </span>
                03 / milestones
              </span>
            </div>

            <div className="relative">
              {/* Animated vertical timeline with flowing gradient */}
              <div className="absolute left-4 md:left-[calc(22%-1px)] top-4 bottom-4 w-[2px] overflow-hidden rounded-full">
                <div className="absolute inset-0 bg-gradient-to-b from-cyan-400/50 via-amber-400/50 to-emerald-400/50" />
                {/* Flowing pulse down the timeline */}
                <div
                  className="absolute top-0 left-0 right-0 h-12 bg-gradient-to-b from-transparent via-white to-transparent"
                  style={{ animation: "scan-line 4s linear infinite" }}
                />
              </div>

              {education.map((edu, i) => {
                const { Icon, color } = edu;
                return (
                  <div
                    key={edu.degree}
                    className="group relative grid md:grid-cols-[22%_1fr] gap-4 md:gap-12 py-6 animate-fade-up"
                    style={{ animationDelay: `${0.1 * i}s` }}
                  >
                    {/* Timeline node */}
                    <span
                      className="absolute left-[11px] md:left-[calc(22%-10px)] top-11 w-5 h-5 rounded-full bg-ink border-2 z-10 flex items-center justify-center animate-node-glow"
                      style={{
                        borderColor: color,
                        boxShadow: `0 0 16px ${color}88`,
                        animationDelay: `${i * 0.3}s`,
                      }}
                    >
                      <span
                        className="w-1.5 h-1.5 rounded-full animate-pulse"
                        style={{ backgroundColor: color }}
                      />
                    </span>

                    {/* Date block */}
                    <div className="pl-12 md:pl-0 md:pr-8 md:text-right">
                      <p
                        className="font-mono text-[10px] mb-2"
                        style={{ color: `${color}cc` }}
                      >
                        {String(i + 1).padStart(2, "0")} / MILESTONE
                      </p>
                      <p className="text-xl md:text-2xl font-bold text-white leading-tight">
                        {edu.date}
                      </p>
                      <p className="text-[11px] font-mono uppercase tracking-[0.15em] text-white/40 mt-2">
                        {edu.period}
                      </p>
                    </div>

                    {/* Card */}
                    <div
                      className="dark-card p-6 md:p-7 ml-12 md:ml-0 hover:-translate-y-1 transition-all duration-500 ease-out"
                      onMouseEnter={(e) => {
                        e.currentTarget.style.borderColor = `${color}80`;
                        e.currentTarget.style.boxShadow = `0 20px 40px -10px ${color}33`;
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.borderColor = "";
                        e.currentTarget.style.boxShadow = "";
                      }}
                    >
                      {/* Radial color wash on hover */}
                      <div
                        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                        style={{
                          background: `radial-gradient(circle at top left, ${color}15, transparent 60%)`,
                        }}
                      />

                      <div className="relative z-10 flex items-start gap-4">
                        {/* Icon with blink + glow */}
                        <div
                          className="shrink-0 w-12 h-12 rounded-xl border flex items-center justify-center animate-node-glow"
                          style={{
                            borderColor: `${color}66`,
                            backgroundColor: `${color}10`,
                            boxShadow: `0 0 18px ${color}33`,
                            animationDelay: `${i * 0.4}s`,
                          }}
                        >
                          <Icon
                            className="text-xl animate-blink"
                            style={{
                              color,
                              filter: `drop-shadow(0 0 6px ${color}88)`,
                              animationDelay: `${i * 0.2}s`,
                            }}
                          />
                        </div>

                        <div className="flex-1 min-w-0">
                          <h4 className="text-lg md:text-xl font-semibold text-white mb-1 group-hover:translate-x-1 transition-transform duration-500">
                            {edu.degree}
                          </h4>
                          <p className="text-sm text-white/60 leading-relaxed mb-3">
                            {edu.school}
                            <span className="text-white/40"> — {edu.place}</span>
                          </p>

                          {/* Grade bar */}
                          <div className="flex items-center gap-3">
                            <span
                              className="h-[2px] w-10 group-hover:w-20 transition-all duration-500"
                              style={{ backgroundColor: color }}
                            />
                            <span
                              className="font-mono text-xs uppercase tracking-[0.2em] font-bold"
                              style={{ color }}
                            >
                              {edu.grade}
                            </span>
                            <span className="relative flex h-1.5 w-1.5">
                              <span
                                className="absolute inline-flex h-full w-full rounded-full animate-ping"
                                style={{ backgroundColor: `${color}88` }}
                              />
                              <span
                                className="relative inline-flex h-1.5 w-1.5 rounded-full"
                                style={{ backgroundColor: color }}
                              />
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Certifications */}
          <div className="mt-24">
            <div className="flex items-end justify-between mb-10">
              <div>
                <p className="eyebrow mb-3">Certifications & Training</p>
                <h3 className="text-2xl md:text-3xl font-semibold text-white">
                  Specialized programs.
                </h3>
              </div>
              <span className="hidden md:flex items-center gap-2 font-mono text-xs text-white/40">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full rounded-full bg-white/40 animate-ping" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-white" />
                </span>
                02 / certifications
              </span>
            </div>

            <div className="grid md:grid-cols-2 gap-5">
              {certifications.map((c, i) => {
                const { Icon, color, progress } = c;
                return (
                  <div
                    key={c.program}
                    className="dark-card p-7 hover:-translate-y-1 transition-all duration-500 ease-out group animate-fade-up relative overflow-hidden"
                    style={{ animationDelay: `${0.1 * i}s` }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.borderColor = `${color}80`;
                      e.currentTarget.style.boxShadow = `0 20px 40px -10px ${color}33`;
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.borderColor = "";
                      e.currentTarget.style.boxShadow = "";
                    }}
                  >
                    {/* Scan line */}
                    <div className="absolute inset-0 pointer-events-none overflow-hidden">
                      <div
                        className="absolute inset-x-0 h-20 animate-scan-line"
                        style={{
                          background: `linear-gradient(to bottom, transparent, ${color}10, transparent)`,
                          animationDelay: `${i * 1.5}s`,
                        }}
                      />
                    </div>

                    {/* Radial wash on hover */}
                    <div
                      className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                      style={{
                        background: `radial-gradient(circle at top right, ${color}18, transparent 60%)`,
                      }}
                    />

                    {/* Grade badge */}
                    <span
                      className="absolute top-5 right-5 inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] px-2.5 py-1 z-10"
                      style={{
                        color,
                        backgroundColor: `${color}15`,
                        borderWidth: 1,
                        borderStyle: "solid",
                        borderColor: `${color}66`,
                      }}
                    >
                      <span className="relative flex h-1.5 w-1.5">
                        <span
                          className="absolute inline-flex h-full w-full rounded-full animate-ping"
                          style={{ backgroundColor: `${color}88` }}
                        />
                        <span
                          className="relative inline-flex h-1.5 w-1.5 rounded-full"
                          style={{ backgroundColor: color }}
                        />
                      </span>
                      {c.grade}
                    </span>

                    <div className="relative z-10">
                      {/* Icon with orbit ring */}
                      <div className="relative mb-4 w-14 h-14">
                        <span
                          className="absolute inset-[-6px] rounded-full border border-dashed animate-ring-spin pointer-events-none"
                          style={{ borderColor: `${color}40` }}
                          aria-hidden
                        />
                        <div
                          className="relative w-14 h-14 rounded-xl border flex items-center justify-center animate-node-glow"
                          style={{
                            borderColor: `${color}66`,
                            backgroundColor: `${color}15`,
                            boxShadow: `0 0 18px ${color}33`,
                            animationDelay: `${i * 0.4}s`,
                          }}
                        >
                          <Icon
                            className="text-2xl animate-blink"
                            style={{
                              color,
                              filter: `drop-shadow(0 0 6px ${color}88)`,
                              animationDelay: `${i * 0.25}s`,
                            }}
                          />
                        </div>
                      </div>

                      <p
                        className="font-mono text-[10px] mb-3"
                        style={{ color: `${color}cc` }}
                      >
                        {String(i + 1).padStart(2, "0")} / {c.period}
                      </p>

                      <h4 className="text-lg md:text-xl font-semibold text-white leading-snug mb-2 group-hover:translate-x-1 transition-transform duration-500">
                        {c.program}
                      </h4>
                      <p className="text-sm text-white/60 mb-5">
                        {c.institute}
                        <span className="text-white/40"> — {c.place}</span>
                      </p>

                      {/* Animated progress bar */}
                      <div className="mb-5">
                        <div className="flex items-center justify-between mb-2">
                          <span className="font-mono text-[9px] uppercase tracking-[0.25em] text-white/40">
                            Completion
                          </span>
                          <span
                            className="font-mono text-[10px] font-bold"
                            style={{ color }}
                          >
                            {progress}%
                          </span>
                        </div>
                        <div className="h-[3px] w-full bg-white/5 rounded-full overflow-hidden relative">
                          <div
                            className="absolute inset-y-0 left-0 rounded-full transition-all duration-1000"
                            style={{
                              width: `${progress}%`,
                              background: `linear-gradient(90deg, ${color}, ${color}aa)`,
                              boxShadow: `0 0 10px ${color}88`,
                            }}
                          >
                            {/* Shine sweeping through the filled bar */}
                            <div
                              className="absolute inset-0 overflow-hidden rounded-full"
                              aria-hidden
                            >
                              <div className="absolute inset-y-0 -inset-x-full w-1/3 bg-gradient-to-r from-transparent via-white/70 to-transparent animate-line-sweep" />
                            </div>
                          </div>
                        </div>
                      </div>

                      <p className="text-sm text-white/60 leading-relaxed mb-5">
                        {c.summary}
                      </p>

                      <div className="flex flex-wrap gap-2">
                        {c.tags.map((tag, tIdx) => (
                          <span
                            key={tag}
                            className="font-mono text-[10px] uppercase tracking-[0.15em] px-2 py-1 transition-all duration-300 hover:scale-105"
                            style={{
                              color: `${color}dd`,
                              borderWidth: 1,
                              borderStyle: "solid",
                              borderColor: `${color}33`,
                              backgroundColor: `${color}08`,
                              animation: `blink 2.6s ease-in-out ${tIdx * 0.2}s infinite`,
                            }}
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* CTA row */}
          <div className="mt-20 flex flex-wrap items-center justify-between gap-6 border-t border-white/10 pt-10">
            <p className="text-lg md:text-xl text-white max-w-md">
              Have a project or infrastructure challenge in mind?
            </p>
            <Link to="/contact" className="btn-filled-light">
              Get In Touch <FaArrowRight size={12} />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
