"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";

const navLinks = [
  { name: "ABOUT", href: "#about" },
  { name: "SKILLS", href: "#skills" },
  { name: "WORK", href: "#work" },
  { name: "JOURNEY", href: "#journey" },
  { name: "HOBBIES", href: "#hobbies" },
  { name: "CONTACT", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("");

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
      if (window.scrollY < 200) {
        setActiveSection("");
      }
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const sectionIds = navLinks.map((l) => l.href.replace("#", ""));
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(`#${entry.target.id}`);
          }
        }
      },
      { rootMargin: "-35% 0px -55% 0px" }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <header className="fixed top-4 left-0 right-0 z-40 px-4 sm:px-6 pointer-events-none">
      <div
        className={`max-w-5xl mx-auto px-5 md:px-7 py-3 flex items-center justify-between pointer-events-auto rounded-full border transition-all duration-300 ${
          scrolled
            ? "bg-[var(--background)]/80 backdrop-blur-xl border-[var(--border)] shadow-[var(--shadow-grounded)]"
            : "bg-[var(--background)]/65 backdrop-blur-md border-[var(--border-subtle)]"
        }`}
      >
        {/* Left: Identity & SVG Logo */}
        <Link
          href="#"
          className="flex items-center gap-3 font-display font-bold text-sm tracking-wider uppercase text-[var(--foreground)] hover:text-[var(--accent)] transition-colors group"
        >
          <div className="relative w-7 h-7 rounded-full overflow-hidden shrink-0 transition-transform duration-300 group-hover:scale-105">
            <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
              <circle cx="50" cy="50" r="42" fill="#121212" />
              <path d="M36 35 L23 50 L36 65" stroke="#D4FF00" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M64 35 L77 50 L64 65" stroke="#D4FF00" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
              <line x1="56" y1="32" x2="44" y2="68" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" />
              <circle cx="50" cy="50" r="3" fill="#D4FF00" />
            </svg>
          </div>
          <span>SHIVAM SHAH</span>
        </Link>

        {/* Right: Desktop Navigation Links */}
        <nav className="hidden lg:flex items-center space-x-7 text-xs font-mono tracking-widest text-[var(--muted)]">
          {navLinks.map((link) => {
            const isActive = activeSection === link.href;
            return (
              <Link
                key={link.name}
                href={link.href}
                className={`relative group py-1 transition-colors ${
                  isActive
                    ? "text-[var(--accent)] font-semibold"
                    : "text-[var(--foreground)]/80 hover:text-[var(--accent)]"
                }`}
              >
                {link.name}
                <span
                  className={`absolute bottom-0 left-0 h-[1.5px] bg-[var(--accent)] transition-all duration-300 ${
                    isActive ? "w-full" : "w-0 group-hover:w-full"
                  }`}
                />
              </Link>
            );
          })}
        </nav>

        {/* Far Right: Portfolio Year Annotation */}
        <div className="hidden sm:flex items-center text-xs font-mono tracking-widest text-[var(--muted)]">
          <span>2026</span>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="lg:hidden p-2 text-[var(--foreground)] focus:outline-none"
          aria-label="Toggle menu"
        >
          {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      {mobileMenuOpen && (
        <div className="lg:hidden max-w-5xl mx-auto mt-2 rounded-2xl bg-[var(--background)]/95 backdrop-blur-xl border border-[var(--border)] px-6 py-6 shadow-[var(--shadow-elevated)] pointer-events-auto transition-all duration-200">
          <nav className="flex flex-col space-y-4 font-mono text-sm tracking-widest">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="text-[var(--foreground)] hover:text-[var(--accent)] py-1 transition-colors"
              >
                {link.name}
              </Link>
            ))}
            <div className="pt-4 border-t border-[var(--border)] text-xs text-[var(--muted)] flex items-center justify-between">
              <span>PORTFOLIO 2026</span>
              <span>AVAILABLE</span>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
