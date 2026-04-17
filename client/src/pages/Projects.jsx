import { useEffect, useRef, useState } from "react";
import {
  FaArrowRight,
  FaGithub,
  FaAws,
  FaDocker,
  FaJenkins,
  FaShieldAlt,
  FaCode,
  FaServer,
  FaDatabase,
  FaNetworkWired,
  FaBalanceScale,
  FaExpand,
  FaTimes,
  FaPlay,
  FaPause,
} from "react-icons/fa";
import {
  SiKubernetes,
  SiTerraform,
  SiSonarqubeserver,
  SiArgo,
  SiGrafana,
  SiPrometheus,
  SiGithub,
} from "react-icons/si";

const pipelineStages = [
  {
    name: "Code",
    Icon: FaCode,
    note: "Developer",
    color: "#94a3b8",
    desc: "Developer writes application code, Kubernetes manifests, and Terraform modules. Every change flows into version control.",
  },
  {
    name: "GitHub",
    Icon: SiGithub,
    note: "Source",
    color: "#f5f5f5",
    desc: "Source is pushed to GitHub. Webhook triggers the CI pipeline — branch protection and PR reviews enforce quality.",
  },
  {
    name: "Jenkins",
    Icon: FaJenkins,
    note: "CI",
    color: "#D33833",
    desc: "Jenkins orchestrates the build — checks out code, runs unit tests, and coordinates every downstream stage.",
  },
  {
    name: "SonarQube",
    Icon: SiSonarqubeserver,
    note: "SAST",
    color: "#4E9BCD",
    desc: "Static Application Security Testing. Scans code for bugs, vulnerabilities, and code smells; enforces quality gate.",
  },
  {
    name: "Trivy",
    Icon: FaShieldAlt,
    note: "Scan",
    color: "#1F7AE0",
    desc: "Scans container images and dependencies for CVEs, misconfigurations, and secrets — blocks deploy on critical issues.",
  },
  {
    name: "Docker",
    Icon: FaDocker,
    note: "Build",
    color: "#2496ED",
    desc: "Builds the container image with a minimal base, tags with commit SHA, and pushes to the registry.",
  },
  {
    name: "Terraform",
    Icon: SiTerraform,
    note: "IaC",
    color: "#844FBA",
    desc: "Provisions AWS infrastructure as code — VPC, subnets, IAM, and the managed EKS cluster itself.",
  },
  {
    name: "AWS EKS",
    Icon: FaAws,
    note: "Cluster",
    color: "#FF9900",
    desc: "Managed Kubernetes control plane. Hosts workloads across multiple AZs with automatic node group management.",
  },
  {
    name: "Kubernetes",
    Icon: SiKubernetes,
    note: "Orchestrate",
    color: "#326CE5",
    desc: "Schedules pods, exposes services, manages ingress, and runs HPA — scaling based on CPU/memory metrics.",
  },
  {
    name: "ArgoCD",
    Icon: SiArgo,
    note: "GitOps",
    color: "#EF7B4D",
    desc: "GitOps agent continuously syncs the cluster's desired state from Git — drift detection + automated rollback.",
  },
  {
    name: "Prometheus",
    Icon: SiPrometheus,
    note: "Metrics",
    color: "#E6522C",
    desc: "Scrapes time-series metrics from pods, nodes, and services. Powers alerting and autoscaling decisions.",
  },
  {
    name: "Grafana",
    Icon: SiGrafana,
    note: "Monitor",
    color: "#F46800",
    desc: "Dashboards visualize SLIs/SLOs, resource usage, and security events — closing the loop back to developers.",
  },
];

const tierArchitecture = [
  {
    name: "Route 53 / ALB",
    Icon: FaBalanceScale,
    note: "Traffic",
    color: "#a855f7",
    desc: "DNS routing via Route 53, Application Load Balancer distributes traffic across multiple Availability Zones with health checks.",
  },
  {
    name: "Public Subnet",
    Icon: FaNetworkWired,
    note: "Web Tier",
    color: "#22d3ee",
    desc: "Internet-facing subnet. Holds the ALB and bastion host — the only ingress path into the VPC.",
  },
  {
    name: "Auto Scaling Group",
    Icon: FaServer,
    note: "App Tier",
    color: "#10b981",
    desc: "ASG launches EC2 instances from a golden AMI, scaling horizontally based on load. Rolling updates keep the app up.",
  },
  {
    name: "Private Subnet",
    Icon: FaNetworkWired,
    note: "Isolated",
    color: "#f59e0b",
    desc: "App and data tiers run here — no direct internet exposure. Access tightly controlled via Security Groups.",
  },
  {
    name: "Aurora DB",
    Icon: FaDatabase,
    note: "Data Tier",
    color: "#3b82f6",
    desc: "Multi-AZ Amazon Aurora with automatic failover, encrypted at rest, and point-in-time recovery for durability.",
  },
];

function Pipeline({ stages, onExpand }) {
  return (
    <div className="dark-card p-6 md:p-8">
      {/* Scan line overlay across pipeline */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute inset-x-0 h-24 bg-gradient-to-b from-transparent via-white/[0.04] to-transparent animate-scan-line" />
      </div>

      <div className="flex items-center justify-between mb-6">
        <p className="eyebrow">Live Workflow</p>
        <div className="flex items-center gap-4">
          <span className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] text-white">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full rounded-full bg-white/40 animate-ping" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-white" />
            </span>
            Pipeline Active
          </span>
          <button
            onClick={onExpand}
            className="group inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] text-white border border-white/20 hover:border-white hover:bg-white hover:text-ink px-3 py-1.5 transition-all duration-300"
            aria-label="Expand workflow"
          >
            <FaExpand size={10} />
            <span>Expand</span>
          </button>
        </div>
      </div>

      {/* Pipeline */}
      <div className="relative overflow-x-auto no-scrollbar pb-2 -mx-2 px-2">
        <div className="flex items-stretch gap-0 min-w-max">
          {stages.map((stage, i) => {
            const { Icon, color } = stage;
            const nextColor = stages[i + 1]?.color;
            return (
              <div key={stage.name} className="flex items-stretch">
                {/* Node */}
                <div
                  className="group relative flex flex-col items-center justify-center w-24 md:w-28 py-4 animate-fade-up"
                  style={{ animationDelay: `${0.05 * i}s` }}
                >
                  {/* Outer pulse ring — in stage color */}
                  <span
                    className="absolute top-[14px] w-14 h-14 rounded-xl border animate-active-cycle pointer-events-none"
                    style={{
                      animationDelay: `${i * 0.25}s`,
                      borderColor: `${color}55`,
                    }}
                    aria-hidden
                  />
                  {/* Node body */}
                  <div
                    className="relative w-14 h-14 rounded-xl border flex items-center justify-center hover:-translate-y-1 hover:scale-110 transition-all duration-500 ease-out animate-node-glow cursor-default"
                    style={{
                      animationDelay: `${i * 0.2}s`,
                      borderColor: `${color}66`,
                      backgroundColor: `${color}15`,
                      boxShadow: `0 0 18px ${color}33`,
                    }}
                  >
                    <Icon
                      className="text-2xl group-hover:scale-110 transition-transform duration-500"
                      style={{ color, filter: `drop-shadow(0 0 6px ${color}80)` }}
                    />
                    {/* Corner ping in stage color */}
                    <span className="absolute -top-1 -right-1 flex h-2 w-2">
                      <span
                        className="absolute inline-flex h-full w-full rounded-full animate-ping"
                        style={{ backgroundColor: `${color}99` }}
                      />
                      <span
                        className="relative inline-flex h-2 w-2 rounded-full"
                        style={{ backgroundColor: color }}
                      />
                    </span>
                  </div>
                  <p className="mt-3 text-xs font-semibold text-white text-center">
                    {stage.name}
                  </p>
                  <p
                    className="text-[10px] font-mono uppercase tracking-[0.15em]"
                    style={{ color: `${color}cc` }}
                  >
                    {stage.note}
                  </p>
                </div>

                {/* Connector — gradient between adjacent colors, colored flowing dots */}
                {i < stages.length - 1 && (
                  <div className="relative flex items-center w-8 md:w-10 mt-[2.4rem] mb-auto">
                    <div className="relative w-full h-[2px] overflow-hidden rounded-full">
                      {/* Gradient track */}
                      <div
                        className="absolute inset-0"
                        style={{
                          background: `linear-gradient(90deg, ${color}55, ${nextColor}55)`,
                        }}
                      />
                      {/* Three staggered flowing dots — colored from source stage */}
                      <span
                        className="absolute top-1/2 -translate-y-1/2 left-0 w-3 h-[2px] animate-flow-dot"
                        style={{
                          backgroundColor: color,
                          boxShadow: `0 0 8px ${color}`,
                          animationDelay: `${i * 0.2}s`,
                        }}
                      />
                      <span
                        className="absolute top-1/2 -translate-y-1/2 left-0 w-2 h-[2px] animate-flow-dot"
                        style={{
                          backgroundColor: color,
                          opacity: 0.7,
                          animationDelay: `${i * 0.2 + 0.7}s`,
                        }}
                      />
                      <span
                        className="absolute top-1/2 -translate-y-1/2 left-0 w-1.5 h-[2px] animate-flow-dot"
                        style={{
                          backgroundColor: nextColor,
                          opacity: 0.5,
                          animationDelay: `${i * 0.2 + 1.4}s`,
                        }}
                      />
                    </div>
                    <span
                      className="absolute right-[-4px] top-1/2 -translate-y-1/2 text-xs"
                      style={{ color: `${nextColor}cc` }}
                    >
                      ›
                    </span>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Legend */}
      <div className="mt-6 flex flex-wrap items-center gap-5 text-[10px] font-mono uppercase tracking-[0.2em] text-white/40">
        <span className="flex items-center gap-2">
          <span className="w-6 h-[2px] bg-white" />
          Data Flow
        </span>
        <span className="flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-white animate-pulse" />
          Active Node
        </span>
        <span className="flex items-center gap-2">
          <span className="h-2 w-2 rounded-sm border border-white/40" />
          {stages.length} Stages
        </span>
      </div>
    </div>
  );
}

/* ---------------- Expanded workflow modal ---------------- */
function WorkflowModal({ project, onClose }) {
  const stages = project.pipeline;
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(true);
  const nodeRefs = useRef([]);

  useEffect(() => {
    if (!playing) return;
    const id = setInterval(() => {
      setActive((i) => (i + 1) % stages.length);
    }, 2200);
    return () => clearInterval(id);
  }, [playing, stages.length]);

  // Auto-scroll active node into view
  useEffect(() => {
    const node = nodeRefs.current[active];
    if (node) {
      node.scrollIntoView({
        behavior: "smooth",
        block: "nearest",
        inline: "center",
      });
    }
  }, [active]);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") setActive((i) => (i + 1) % stages.length);
      if (e.key === "ArrowLeft") setActive((i) => (i - 1 + stages.length) % stages.length);
      if (e.key === " ") {
        e.preventDefault();
        setPlaying((p) => !p);
      }
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [onClose, stages.length]);

  const current = stages[active];

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      {/* SOLID backdrop */}
      <div
        className="absolute inset-0 bg-ink"
        onClick={onClose}
        aria-hidden
      />

      {/* Modal — fits content, no scrolling, compact */}
      <div
        className="relative z-10 w-full max-w-[1400px] max-h-[92vh] border border-white/15 shadow-[0_40px_120px_rgba(0,0,0,0.9)] flex flex-col overflow-hidden animate-modal-in"
        style={{ backgroundColor: "#0f0f12" }}
      >
        {/* Top bar */}
        <div className="flex items-center justify-between gap-6 px-6 py-4 border-b border-white/10 shrink-0">
          <div className="min-w-0">
            <p className="eyebrow mb-1">Expanded Workflow</p>
            <h3 className="text-base md:text-lg font-bold text-white leading-snug truncate">
              {project.title}
            </h3>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <button
              onClick={() => setPlaying((p) => !p)}
              className="w-9 h-9 border border-white/20 hover:border-white hover:bg-white hover:text-ink text-white flex items-center justify-center transition-colors"
              style={{ backgroundColor: "#181820" }}
              aria-label={playing ? "Pause" : "Play"}
            >
              {playing ? <FaPause size={11} /> : <FaPlay size={11} />}
            </button>
            <button
              onClick={onClose}
              className="w-9 h-9 border border-white/20 hover:border-white hover:bg-white hover:text-ink text-white flex items-center justify-center transition-colors"
              style={{ backgroundColor: "#181820" }}
              aria-label="Close"
            >
              <FaTimes size={12} />
            </button>
          </div>
        </div>

        {/* Progress rail */}
        <div className="px-6 pt-4 pb-3 shrink-0">
          <div
            className="h-[3px] w-full rounded-full overflow-hidden"
            style={{ backgroundColor: "#1a1a22" }}
          >
            <div
              className="h-full transition-all duration-700 ease-out relative overflow-hidden"
              style={{
                width: `${((active + 1) / stages.length) * 100}%`,
                background: `linear-gradient(90deg, ${stages[0].color}, ${current.color})`,
                boxShadow: `0 0 10px ${current.color}`,
              }}
            >
              <div className="absolute inset-y-0 -inset-x-full w-1/3 bg-gradient-to-r from-transparent via-white/80 to-transparent animate-line-sweep" />
            </div>
          </div>
          <div className="mt-2 flex items-center justify-between">
            <p
              className="font-mono text-[10px] uppercase tracking-[0.25em]"
              style={{ color: current.color }}
            >
              Step {active + 1} / {stages.length} · {current.name}
            </p>
            <p className="font-mono text-[10px] text-white/30 uppercase tracking-[0.25em]">
              {Math.round(((active + 1) / stages.length) * 100)}% complete
            </p>
          </div>
        </div>

        {/* Pipeline flow — compact horizontal, auto-fit to width */}
        <div className="px-4 py-2">
          <div className="w-full overflow-x-auto no-scrollbar">
            <div className="flex items-stretch justify-center gap-0 min-w-max mx-auto">
              {stages.map((stage, i) => {
                const { Icon, color } = stage;
                const nextColor = stages[i + 1]?.color;
                const isActive = i === active;
                const isDone = i < active;

                return (
                  <div key={stage.name} className="flex items-stretch">
                    <button
                      ref={(el) => (nodeRefs.current[i] = el)}
                      onClick={() => setActive(i)}
                      className="group relative flex flex-col items-center justify-center w-20 md:w-24 py-3 cursor-pointer scroll-mx-16"
                      aria-label={`Show ${stage.name}`}
                    >
                      {/* Active halo */}
                      {isActive && (
                        <span
                          className="absolute top-[6px] w-20 h-20 rounded-full pointer-events-none"
                          style={{
                            background: `radial-gradient(circle, ${color}55, transparent 65%)`,
                          }}
                          aria-hidden
                        />
                      )}
                      {/* Active pulse ring */}
                      {isActive && (
                        <span
                          className="absolute top-[14px] w-14 h-14 rounded-xl border-2 animate-active-cycle pointer-events-none"
                          style={{ borderColor: color }}
                          aria-hidden
                        />
                      )}
                      {/* Node body */}
                      <div
                        key={`${i}-${isActive}`}
                        className={`relative w-14 h-14 rounded-xl border-2 flex items-center justify-center transition-all duration-400 ${
                          isActive ? "animate-node-activate" : ""
                        }`}
                        style={{
                          borderColor: isActive ? color : `${color}77`,
                          backgroundColor: isActive ? `${color}30` : "#1a1a22",
                          boxShadow: isActive
                            ? `0 0 24px ${color}, 0 0 50px ${color}44`
                            : "none",
                        }}
                      >
                        <Icon
                          className="text-2xl transition-transform duration-300"
                          style={{
                            color,
                            filter: isActive
                              ? `drop-shadow(0 0 8px ${color})`
                              : `drop-shadow(0 0 3px ${color}88)`,
                          }}
                        />
                        {/* Corner ping only on active */}
                        {isActive && (
                          <span className="absolute -top-1 -right-1 flex h-2.5 w-2.5">
                            <span
                              className="absolute inline-flex h-full w-full rounded-full animate-ping"
                              style={{ backgroundColor: `${color}aa` }}
                            />
                            <span
                              className="relative inline-flex h-2.5 w-2.5 rounded-full border-2"
                              style={{
                                backgroundColor: color,
                                borderColor: "#0f0f12",
                              }}
                            />
                          </span>
                        )}
                        {isDone && (
                          <span
                            className="absolute -bottom-1.5 -right-1.5 w-4 h-4 rounded-full flex items-center justify-center text-[9px] font-bold"
                            style={{ backgroundColor: color, color: "#0a0a0a" }}
                          >
                            ✓
                          </span>
                        )}
                      </div>
                      <p
                        className={`mt-2.5 text-[11px] font-semibold text-center transition-colors ${
                          isActive ? "text-white" : "text-white/60"
                        }`}
                      >
                        {stage.name}
                      </p>
                      <p
                        className="text-[9px] font-mono uppercase tracking-[0.15em] mt-0.5"
                        style={{
                          color: `${color}cc`,
                          opacity: isActive ? 1 : 0.5,
                        }}
                      >
                        {stage.note}
                      </p>
                    </button>

                    {/* SVG connector — marching dashes + live pulse + arrowhead */}
                    {i < stages.length - 1 && (
                      <div className="relative flex items-center w-10 md:w-14 mt-[2.2rem] mb-auto">
                        <svg
                          className="w-full h-[12px] overflow-visible"
                          viewBox="0 0 100 12"
                          preserveAspectRatio="none"
                          aria-hidden
                        >
                          <defs>
                            <linearGradient id={`grad-${i}`} x1="0" x2="1">
                              <stop offset="0%" stopColor={color} />
                              <stop offset="100%" stopColor={nextColor} />
                            </linearGradient>
                            <marker
                              id={`arrow-${i}`}
                              viewBox="0 0 10 10"
                              refX="8"
                              refY="5"
                              markerWidth="6"
                              markerHeight="6"
                              orient="auto"
                            >
                              <path d="M0,0 L10,5 L0,10 Z" fill={nextColor} />
                            </marker>
                          </defs>
                          {/* Faint base track */}
                          <line
                            x1="0"
                            y1="6"
                            x2="88"
                            y2="6"
                            stroke={`url(#grad-${i})`}
                            strokeOpacity="0.35"
                            strokeWidth="2"
                          />
                          {/* Marching dashes with arrowhead */}
                          <line
                            x1="0"
                            y1="6"
                            x2="88"
                            y2="6"
                            stroke={`url(#grad-${i})`}
                            strokeWidth="2.5"
                            strokeDasharray="6 6"
                            className="animate-dash-march"
                            style={{ animationDelay: `${i * 0.2}s` }}
                            markerEnd={`url(#arrow-${i})`}
                          />
                          {/* Bright leading pulse when this stage is active */}
                          {i === active && (
                            <circle
                              cx="0"
                              cy="6"
                              r="3"
                              fill={nextColor}
                              style={{
                                filter: `drop-shadow(0 0 5px ${nextColor})`,
                              }}
                            >
                              <animate
                                attributeName="cx"
                                from="0"
                                to="88"
                                dur="1.8s"
                                repeatCount="indefinite"
                              />
                              <animate
                                attributeName="opacity"
                                values="1;1;0"
                                keyTimes="0;0.9;1"
                                dur="1.8s"
                                repeatCount="indefinite"
                              />
                            </circle>
                          )}
                        </svg>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Active stage detail — compact horizontal bottom strip */}
        <div
          key={`detail-${active}`}
          className="relative border-t-2 px-6 py-5 transition-colors duration-300 animate-detail-slide shrink-0"
          style={{
            backgroundColor: "#131319",
            borderTopColor: current.color,
          }}
        >
          <div className="flex items-center gap-5">
            {/* Compact icon */}
            <div
              className="relative w-16 h-16 rounded-xl border-2 flex items-center justify-center flex-shrink-0"
              style={{
                borderColor: current.color,
                backgroundColor: `${current.color}20`,
                boxShadow: `0 0 24px ${current.color}66`,
              }}
            >
              <current.Icon
                className="text-3xl"
                style={{
                  color: current.color,
                  filter: `drop-shadow(0 0 8px ${current.color})`,
                }}
              />
            </div>

            {/* Text */}
            <div className="flex-1 min-w-0">
              <p
                className="font-mono text-[10px] uppercase tracking-[0.25em] mb-1"
                style={{ color: current.color }}
              >
                Step {String(active + 1).padStart(2, "0")} / {current.note}
              </p>
              <h4 className="text-lg md:text-xl font-bold text-white mb-1">
                {current.name}
              </h4>
              <p className="text-sm text-white/70 leading-snug line-clamp-2">
                {current.desc}
              </p>
            </div>

            {/* Nav */}
            <div className="flex gap-2 shrink-0">
              <button
                onClick={() => setActive((i) => (i - 1 + stages.length) % stages.length)}
                className="px-3 py-2 border border-white/20 hover:border-white hover:bg-white hover:text-ink text-white text-[10px] font-mono uppercase tracking-[0.2em] transition-colors"
                style={{ backgroundColor: "#181820" }}
              >
                ← Prev
              </button>
              <button
                onClick={() => setActive((i) => (i + 1) % stages.length)}
                className="px-3 py-2 border-2 text-[10px] font-mono uppercase tracking-[0.2em] transition-colors"
                style={{
                  borderColor: current.color,
                  backgroundColor: `${current.color}22`,
                  color: current.color,
                }}
              >
                Next →
              </button>
            </div>
          </div>
        </div>

        {/* Keyboard hint */}
        <div
          className="px-6 py-2 border-t border-white/5 shrink-0"
          style={{ backgroundColor: "#0a0a0e" }}
        >
          <p className="font-mono text-[9px] text-white/30 uppercase tracking-[0.25em] text-center">
            ← → navigate · space pause · esc close · click any node
          </p>
        </div>
      </div>
    </div>
  );
}

function ProjectCard({ project, index }) {
  const [expanded, setExpanded] = useState(false);

  return (
    <div
      className="dark-card p-8 md:p-10 hover:border-white/30 hover:shadow-2xl hover:shadow-white/5 transition-all duration-500 animate-fade-up group"
      style={{ animationDelay: `${0.1 * index}s` }}
    >
      <div className="flex items-start justify-between gap-6 mb-6">
        <div>
          <p className="font-mono text-[10px] text-white/40 mb-3">
            {String(index + 1).padStart(2, "0")} / Project
          </p>
          <h3 className="text-2xl md:text-3xl font-semibold text-white leading-tight mb-3 group-hover:translate-x-1 transition-transform duration-500">
            {project.title}
          </h3>
          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-white/60 hover:text-white transition-colors"
            >
              <FaGithub size={13} />
              View on GitHub
              <FaArrowRight size={10} />
            </a>
          )}
        </div>
        <span className="shrink-0 font-mono text-[10px] uppercase tracking-[0.2em] text-white border border-white/40 px-3 py-1">
          {project.category}
        </span>
      </div>

      <div className="h-px w-12 bg-white group-hover:w-24 transition-all duration-500 mb-6" />

      <p className="text-white/70 leading-relaxed mb-8 max-w-3xl">
        {project.description}
      </p>

      <div className="flex flex-wrap gap-2 mb-10">
        {project.tech.map((t) => (
          <span
            key={t}
            className="font-mono text-[10px] uppercase tracking-[0.15em] text-white/50 border border-white/15 px-2.5 py-1 hover:border-white hover:text-white transition-colors"
          >
            {t}
          </span>
        ))}
      </div>

      {project.pipeline && (
        <Pipeline stages={project.pipeline} onExpand={() => setExpanded(true)} />
      )}

      {expanded && (
        <WorkflowModal project={project} onClose={() => setExpanded(false)} />
      )}
    </div>
  );
}

const projects = [
  {
    title:
      "End-to-End DevSecOps Implementation & Secure Containerized Deployment on AWS EKS",
    category: "DevSecOps",
    github: "https://github.com/Tejasugale04/DevSecOps-Pipeline-on-AWS-EKS/",
    description:
      "Architected and automated a full-stack, microservices application deployment on AWS EKS — provisioning scalable infrastructure using Terraform (IaC) and orchestrating with Kubernetes/Docker via a Jenkins CI/CD pipeline and ArgoCD (GitOps). Implemented core DevSecOps practices by integrating SonarQube (SAST) and Trivy for mandatory security scanning throughout the lifecycle. Established full-stack observability using Prometheus and Grafana for proactive threat detection, monitoring, and robust auto-scaling (HPA).",
    tech: [
      "AWS EKS",
      "Terraform",
      "Kubernetes",
      "Docker",
      "Jenkins",
      "ArgoCD",
      "SonarQube",
      "Trivy",
      "Prometheus",
      "Grafana",
      "HPA",
      "GitOps",
    ],
    pipeline: pipelineStages,
  },
  {
    title: "Multi-Tier, Highly Available Application Deployment on AWS",
    category: "Cloud Architecture",
    description:
      "Designed and deployed a secure, highly available three-tier application across multiple AWS Availability Zones — segregating resources within a custom VPC and isolated subnets. Engineered resilient scaling by implementing golden AMIs under Auto Scaling Groups (ASG) and Load Balancers for efficient traffic management. Secured the data layer with an Amazon Aurora database in private subnets and enforced strict access control using specialized Security Groups.",
    tech: [
      "AWS VPC",
      "Subnets",
      "Availability Zones",
      "Golden AMI",
      "Auto Scaling Group",
      "Load Balancer",
      "Amazon Aurora",
      "Security Groups",
      "IAM",
    ],
    pipeline: tierArchitecture,
  },
];

export default function Projects() {
  return (
    <section className="pt-32 pb-24 px-8 bg-ink">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-end justify-between mb-14">
          <div>
            <p className="eyebrow mb-3 animate-fade-in">Selected Work</p>
            <h2
              className="text-4xl md:text-5xl font-semibold text-white animate-fade-up"
              style={{ animationDelay: "0.1s" }}
            >
              Projects &amp; Case Studies
            </h2>
          </div>
          <span className="hidden md:block font-mono text-xs text-white/40">
            02 / featured
          </span>
        </div>

        <div className="space-y-8">
          {projects.map((p, i) => (
            <ProjectCard key={p.title} project={p} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
