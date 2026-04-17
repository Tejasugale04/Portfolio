import { FaGithub, FaLinkedin, FaEnvelope, FaInstagram } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-ink py-10 px-8">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        <p className="text-xs font-medium uppercase tracking-[0.25em] text-white/50">
          &copy; {new Date().getFullYear()} — Tejas Ugale. All rights reserved.
        </p>

        <div className="flex items-center gap-6">
          <a
            href="https://github.com/Tejasugale04"
            target="_blank"
            rel="noreferrer"
            className="text-white/50 hover:text-white transition-colors"
            aria-label="GitHub"
          >
            <FaGithub size={18} />
          </a>
          <a
            href="https://www.linkedin.com/in/tejasugale/"
            target="_blank"
            rel="noreferrer"
            className="text-white/50 hover:text-white transition-colors"
            aria-label="LinkedIn"
          >
            <FaLinkedin size={18} />
          </a>
          <a
            href="https://www.instagram.com/iam_tejasugale/"
            target="_blank"
            rel="noreferrer"
            className="text-white/50 hover:text-white transition-colors"
            aria-label="Instagram"
          >
            <FaInstagram size={18} />
          </a>
          <a
            href="mailto:tejasshivajiugale@gmail.com"
            className="text-white/50 hover:text-white transition-colors"
            aria-label="Email"
          >
            <FaEnvelope size={18} />
          </a>
        </div>
      </div>
    </footer>
  );
}
