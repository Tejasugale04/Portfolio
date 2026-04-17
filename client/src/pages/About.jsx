import {
  FaLinux,
  FaWindows,
  FaDocker,
  FaAws,
  FaJenkins,
  FaGithub,
  FaShieldAlt,
  FaNetworkWired,
  FaPython,
  FaReact,
  FaHtml5,
  FaCss3Alt,
  FaBootstrap,
  FaMicrosoft,
  FaDownload,
} from "react-icons/fa";
import {
  SiKubernetes,
  SiTerraform,
  SiAnsible,
  SiSonarqubeserver,
  SiGrafana,
  SiPrometheus,
  SiElastic,
  SiCentos,
  SiRedhat,
  SiMysql,
  SiCplusplus,
  SiGnubash,
  SiOdoo,
} from "react-icons/si";
import {
  HiOutlineBriefcase,
  HiOutlineLocationMarker,
  HiOutlineUser,
} from "react-icons/hi";
import portrait from "../assets/portfolio1.png";

const skillCategories = [
  {
    title: "DevOps & Automation",
    skills: [
      { name: "AWS", Icon: FaAws, color: "#FF9900" },
      { name: "Azure", Icon: FaMicrosoft, color: "#0078D4" },
      { name: "GitHub", Icon: FaGithub, color: "#f5f5f5" },
      { name: "Jenkins", Icon: FaJenkins, color: "#D33833" },
      { name: "Docker", Icon: FaDocker, color: "#2496ED" },
      { name: "Terraform", Icon: SiTerraform, color: "#844FBA" },
      { name: "Ansible", Icon: SiAnsible, color: "#EE0000" },
      { name: "Kubernetes", Icon: SiKubernetes, color: "#326CE5" },
      { name: "Grafana", Icon: SiGrafana, color: "#F46800" },
      { name: "Prometheus", Icon: SiPrometheus, color: "#E6522C" },
      { name: "SonarQube", Icon: SiSonarqubeserver, color: "#4E9BCD" },
      { name: "Trivy", Icon: FaShieldAlt, color: "#1F7AE0" },
      { name: "ELK", Icon: SiElastic, color: "#00BFB3" },
      { name: "Cybersecurity", Icon: FaShieldAlt, color: "#a855f7" },
    ],
  },
  {
    title: "System Administration & Networking",
    skills: [
      { name: "Ubuntu", Icon: FaLinux, color: "#E95420" },
      { name: "CentOS", Icon: SiCentos, color: "#9CCD2A" },
      { name: "RHEL", Icon: SiRedhat, color: "#EE0000" },
      { name: "Windows Server", Icon: FaWindows, color: "#0078D4" },
      { name: "Shell Scripting", Icon: SiGnubash, color: "#4EAA25" },
      { name: "Networking", Icon: FaNetworkWired, color: "#22d3ee" },
    ],
  },
  {
    title: "Programming",
    skills: [
      { name: "C / C++", Icon: SiCplusplus, color: "#00599C" },
      { name: "Python", Icon: FaPython, color: "#3776AB" },
    ],
  },
  {
    title: "Database",
    skills: [{ name: "MySQL", Icon: SiMysql, color: "#4479A1" }],
  },
  {
    title: "Web Development",
    skills: [
      { name: "HTML5", Icon: FaHtml5, color: "#E34F26" },
      { name: "CSS", Icon: FaCss3Alt, color: "#1572B6" },
      { name: "ReactJS", Icon: FaReact, color: "#61DAFB" },
      { name: "Bootstrap", Icon: FaBootstrap, color: "#7952B3" },
    ],
  },
  {
    title: "ERP",
    skills: [{ name: "Odoo", Icon: SiOdoo, color: "#714B67" }],
  },
];

export default function About() {
  return (
    <>
      <section className="pt-32 pb-24 px-8 bg-ink text-white">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-14 items-start">
          {/* Left: photo */}
          <div className="relative flex flex-col items-center md:items-start">
            <div className="relative ml-0 md:ml-8">
              <div
                className="absolute -top-3 -left-3 w-full h-full border border-white/20 animate-fade-in pointer-events-none"
                style={{ animationDelay: "0.3s" }}
              />
              <div
                className="relative w-56 md:w-64 aspect-[4/5] bg-white/5 overflow-hidden animate-fade-scale animate-float shadow-2xl shadow-black/60 group"
                style={{ animationDelay: "0.1s" }}
              >
                <img
                  src={portrait}
                  alt="Tejas"
                  className="absolute inset-0 w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-[1200ms] ease-out"
                />
              </div>
              <p
                className="font-script text-3xl text-white mt-5 ml-2 animate-fade-up"
                style={{ animationDelay: "0.6s" }}
              >
                Tejas Ugale
              </p>
            </div>
            <div
              className="absolute -bottom-2 -right-2 md:right-auto md:left-[-3rem] w-20 h-28 dot-pattern opacity-30 animate-fade-in"
              style={{ animationDelay: "0.5s" }}
            />
          </div>

          {/* Right: content */}
          <div>
            <p className="eyebrow mb-5 animate-fade-up" style={{ animationDelay: "0.1s" }}>
              About Me
            </p>
            <h2
              className="text-4xl md:text-5xl font-semibold leading-tight mb-8 animate-fade-up"
              style={{ animationDelay: "0.2s" }}
            >
              Building Reliable,
              <br />
              Automated Infrastructure
            </h2>

            <div
              className="space-y-4 text-white/60 leading-relaxed mb-10 animate-fade-up"
              style={{ animationDelay: "0.3s" }}
            >
              <p>
                I'm a Computer Engineer and DevOps Engineer with a Postgraduate
                Diploma in IT Infrastructure, Systems &amp; Security. Proficient
                in Linux/Ubuntu and Windows Server administration — managing
                system configurations, user permissions, and routine
                maintenance.
              </p>
              <p>
                Experienced in deploying and securing applications with Docker,
                Kubernetes, and Helm, and automating infrastructure using
                Terraform and AWS. Skilled in CI/CD with Jenkins and Git/GitHub,
                and DevSecOps tooling like SonarQube, Trivy, and ArgoCD.
              </p>
            </div>

            <div className="h-px bg-white/10 mb-8" />

            {/* Stats */}
            <div
              className="grid grid-cols-2 md:grid-cols-3 gap-6 mb-10 animate-fade-up"
              style={{ animationDelay: "0.4s" }}
            >
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <HiOutlineUser className="text-white/60" size={18} />
                  <p className="eyebrow">Experience</p>
                </div>
                <p className="text-sm font-medium text-white">Fresh Graduate</p>
              </div>
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <HiOutlineBriefcase className="text-white/60" size={18} />
                  <p className="eyebrow">Focus</p>
                </div>
                <p className="text-sm font-medium text-white">DevOps &amp; Cloud</p>
              </div>
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <HiOutlineLocationMarker className="text-white/60" size={18} />
                  <p className="eyebrow">Location</p>
                </div>
                <p className="text-sm font-medium text-white">India</p>
              </div>
            </div>

            <a
              href="#"
              className="btn-filled-light animate-fade-up"
              style={{ animationDelay: "0.5s" }}
            >
              Download Resume <FaDownload size={12} />
            </a>
          </div>
        </div>
      </section>

      {/* Skills section */}
      <section className="pb-24 px-8 border-t border-white/5 pt-20 bg-ink relative overflow-hidden">
        {/* Ambient scan line across entire section */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <div className="absolute inset-x-0 h-40 bg-gradient-to-b from-transparent via-white/[0.02] to-transparent animate-scan-line" />
        </div>

        <div className="max-w-7xl mx-auto relative">
          <div className="flex items-end justify-between mb-14">
            <div>
              <p className="eyebrow mb-3">Toolkit</p>
              <h3 className="text-3xl md:text-4xl font-semibold text-white">
                Skills &amp; Technologies
              </h3>
            </div>
            <span className="hidden md:flex items-center gap-2 font-mono text-xs text-white/40">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full rounded-full bg-white/40 animate-ping" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-white" />
              </span>
              {skillCategories.reduce((a, c) => a + c.skills.length, 0)} Tools
            </span>
          </div>

          <div className="space-y-14">
            {skillCategories.map((category, catIdx) => (
              <div
                key={category.title}
                className="grid md:grid-cols-4 gap-8 animate-fade-up"
                style={{ animationDelay: `${catIdx * 0.08}s` }}
              >
                <div className="md:col-span-1">
                  <p className="font-mono text-xs text-white/40 mb-1">
                    {String(catIdx + 1).padStart(2, "0")}
                  </p>
                  <h4 className="text-lg font-semibold text-white mb-3">
                    {category.title}
                  </h4>
                  <div className="h-px w-8 bg-white/40 mb-3" />
                  <p className="font-mono text-[10px] text-white/30 uppercase tracking-[0.2em]">
                    {category.skills.length} tools
                  </p>
                </div>
                <div className="md:col-span-3">
                  <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
                    {category.skills.map((skill, sIdx) => {
                      const { Icon, color } = skill;
                      return (
                        <div
                          key={skill.name}
                          className="group relative dark-card p-4 flex items-center gap-3 cursor-default hover:-translate-y-1 transition-all duration-500 ease-out animate-fade-up"
                          style={{
                            animationDelay: `${catIdx * 0.08 + sIdx * 0.04}s`,
                          }}
                          onMouseEnter={(e) => {
                            e.currentTarget.style.borderColor = `${color}aa`;
                            e.currentTarget.style.boxShadow = `0 0 30px -5px ${color}55, inset 0 0 20px -8px ${color}22`;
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
                              background: `radial-gradient(circle at 20% 50%, ${color}22, transparent 70%)`,
                            }}
                          />

                          {/* Icon — always blinking, glowing, tilt on hover */}
                          <span
                            className="relative z-10 flex items-center justify-center w-9 h-9 shrink-0 animate-blink animate-glow-blink group-hover:scale-125 group-hover:rotate-6 transition-transform duration-500"
                            style={{
                              animationDelay: `${sIdx * 0.15}s, ${sIdx * 0.15 + 0.3}s`,
                            }}
                          >
                            <Icon
                              className="text-2xl"
                              style={{
                                color,
                                filter: `drop-shadow(0 0 8px ${color}88)`,
                              }}
                            />
                          </span>

                          <span className="relative z-10 text-sm text-white/80 group-hover:text-white transition-colors truncate">
                            {skill.name}
                          </span>

                          {/* Tiny corner pulse dot in brand color */}
                          <span className="absolute top-2 right-2 flex h-1.5 w-1.5">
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
                      );
                    })}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
