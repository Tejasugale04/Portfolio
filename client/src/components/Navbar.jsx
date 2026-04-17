import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { HiMenuAlt3, HiX } from "react-icons/hi";

const navLinks = [
  { name: "Home", path: "/" },
  { name: "About", path: "/about" },
  { name: "Work", path: "/projects" },
  { name: "Contact", path: "/contact" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 z-50 w-full transition-all duration-300 ${
        scrolled
          ? "bg-ink/80 backdrop-blur-md border-b border-white/5"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-8 py-6 flex items-center justify-between">
        <Link
          to="/"
          className="text-2xl font-bold tracking-tight text-white transition-colors hover:text-white/80"
        >
          Tejas<span className="text-white/40"> Ugale</span>
        </Link>

        {/* Desktop links */}
        <ul className="hidden md:flex items-center gap-12">
          {navLinks.map((link) => {
            const active = location.pathname === link.path;
            return (
              <li key={link.name} className="relative">
                <Link
                  to={link.path}
                  className={`text-xs font-semibold uppercase tracking-[0.25em] transition-colors ${
                    active ? "text-white" : "text-white/50 hover:text-white"
                  }`}
                >
                  {link.name}
                </Link>
                {active && (
                  <span className="absolute -bottom-2 left-0 right-0 h-[2px] bg-white overflow-hidden">
                    <span className="absolute inset-y-0 -inset-x-full w-1/2 bg-gradient-to-r from-transparent via-white to-transparent animate-line-sweep" />
                  </span>
                )}
              </li>
            );
          })}
        </ul>

        <button
          className="md:hidden text-2xl text-white"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <HiX /> : <HiMenuAlt3 />}
        </button>
      </div>

      {isOpen && (
        <div className="border-t border-white/10 bg-ink px-8 pb-6 md:hidden">
          {navLinks.map((link) => {
            const active = location.pathname === link.path;
            return (
              <Link
                key={link.name}
                to={link.path}
                onClick={() => setIsOpen(false)}
                className={`block py-3 text-xs font-semibold uppercase tracking-[0.25em] ${
                  active ? "text-white" : "text-white/50 hover:text-white"
                }`}
              >
                {link.name}
              </Link>
            );
          })}
        </div>
      )}
    </nav>
  );
}
