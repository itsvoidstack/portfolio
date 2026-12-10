"use client";

import { useRef } from "react";
import Link from "next/link";
import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion";
import { siteConfig } from "@/config/site";
import { featuredProjects } from "@/data/projects";

const navLinks = [
  { name: "ABOUT", href: "#about" },
  { name: "SKILLS", href: "#skills" },
  { name: "WORK", href: "#work" },
  { name: "JOURNEY", href: "#journey" },
  { name: "HOBBIES", href: "#hobbies" },
  { name: "CONTACT", href: "#contact" },
];

export default function Footer() {
  const footerRef = useRef<HTMLElement>(null);
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: footerRef,
    offset: ["start end", "end end"],
  });

  // Top staircase: dark steps slide in from left & right as footer enters viewport
  const topStep1 = useTransform(scrollYProgress, [0, 0.45], ["0%", "14%"]);
  const topStep2 = useTransform(scrollYProgress, [0.08, 0.52], ["0%", "28%"]);
  const topStep3 = useTransform(scrollYProgress, [0.16, 0.6], ["0%", "50%"]);

  // Bottom staircase: light steps slide in from left & right near the bottom
  const bottomStep1 = useTransform(scrollYProgress, [0.55, 0.92], ["0%", "50%"]);
  const bottomStep2 = useTransform(scrollYProgress, [0.62, 0.96], ["0%", "28%"]);
  const bottomStep3 = useTransform(scrollYProgress, [0.7, 1], ["0%", "14%"]);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer ref={footerRef} className="relative bg-[var(--background)] overflow-hidden">
      {/* Top Staircase Transition: steps slide in from both sides */}
      <div aria-hidden="true" className="w-full flex flex-col">
        <div className="relative h-6 sm:h-8 w-full">
          <motion.div
            style={{ width: shouldReduceMotion ? "14%" : topStep1 }}
            className="absolute left-0 top-0 bottom-0 bg-[var(--dark-surface)]"
          />
          <motion.div
            style={{ width: shouldReduceMotion ? "14%" : topStep1 }}
            className="absolute right-0 top-0 bottom-0 bg-[var(--dark-surface)]"
          />
        </div>
        <div className="relative h-6 sm:h-8 w-full">
          <motion.div
            style={{ width: shouldReduceMotion ? "28%" : topStep2 }}
            className="absolute left-0 top-0 bottom-0 bg-[var(--dark-surface)]"
          />
          <motion.div
            style={{ width: shouldReduceMotion ? "28%" : topStep2 }}
            className="absolute right-0 top-0 bottom-0 bg-[var(--dark-surface)]"
          />
        </div>
        <div className="relative h-6 sm:h-8 w-full">
          <motion.div
            style={{ width: shouldReduceMotion ? "50%" : topStep3 }}
            className="absolute left-0 top-0 bottom-0 bg-[var(--dark-surface)]"
          />
          <motion.div
            style={{ width: shouldReduceMotion ? "50%" : topStep3 }}
            className="absolute right-0 top-0 bottom-0 bg-[var(--dark-surface)]"
          />
        </div>
      </div>

      {/* Main Dark Footer Body */}
      <div className="bg-[var(--dark-surface)] text-white pt-14 pb-12 px-6 md:px-12">
        <div className="max-w-7xl mx-auto">
          {/* Editorial Grid */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-12 pb-14 border-b border-slate-800">
            {/* Brand & Positioning */}
            <div className="md:col-span-5 space-y-4">
              <Link
                href="#"
                className="inline-block font-display font-black text-xl tracking-tight uppercase text-white hover:text-[var(--accent)] transition-colors"
              >
                {siteConfig.name}
              </Link>
              <p className="font-sans text-sm text-slate-400 leading-relaxed max-w-sm">
                {siteConfig.description}
              </p>
              <div className="pt-2">
                <a
                  href={`mailto:${siteConfig.author.email}`}
                  className="font-mono text-xs text-slate-200 hover:text-[var(--accent)] underline underline-offset-4 decoration-slate-700 hover:decoration-[var(--accent)] transition-colors"
                >
                  {siteConfig.author.email}
                </a>
              </div>
            </div>

            {/* Navigation */}
            <div className="md:col-span-4">
              <span className="font-mono text-[11px] text-slate-500 tracking-widest uppercase block mb-4">
                NAVIGATION
              </span>
              <nav className="grid grid-cols-2 gap-y-2.5 gap-x-6 text-xs font-mono tracking-widest">
                {navLinks.map((link) => (
                  <Link
                    key={link.name}
                    href={link.href}
                    className="text-slate-300 hover:text-[var(--accent)] transition-colors duration-200 w-fit"
                  >
                    {link.name}
                  </Link>
                ))}
              </nav>
            </div>

            {/* Connect & Selected Work */}
            <div className="md:col-span-3 flex flex-col justify-between gap-6">
              <div>
                <span className="font-mono text-[11px] text-slate-500 tracking-widest uppercase block mb-4">
                  CONNECT
                </span>
                <div className="flex flex-col space-y-2.5 text-xs font-mono tracking-widest">
                  <a
                    href={siteConfig.author.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-slate-300 hover:text-[var(--accent)] transition-colors duration-200 w-fit"
                  >
                    GITHUB
                  </a>
                  <a
                    href={siteConfig.author.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-slate-300 hover:text-[var(--accent)] transition-colors duration-200 w-fit"
                  >
                    LINKEDIN
                  </a>
                  {featuredProjects.slice(0, 2).map((project) =>
                    project.demoUrl ? (
                      <a
                        key={project.id}
                        href={project.demoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-slate-300 hover:text-[var(--accent)] transition-colors duration-200 w-fit uppercase"
                      >
                        {project.title}
                      </a>
                    ) : null
                  )}
                </div>
              </div>

              <button
                type="button"
                onClick={scrollToTop}
                className="w-fit font-mono text-[11px] tracking-widest uppercase text-slate-400 hover:text-[var(--accent)] border-b border-slate-700 hover:border-[var(--accent)] pb-0.5 transition-colors cursor-pointer"
              >
                BACK TO TOP
              </button>
            </div>
          </div>

          {/* Bottom Legal & Stack Bar */}
          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] font-mono text-slate-500 tracking-wider">
            <span>© 2026 {siteConfig.name.toUpperCase()}. ALL RIGHTS RESERVED.</span>
            <span>NEXT.JS &amp; TAILWIND CSS</span>
          </div>
        </div>
      </div>

      {/* Bottom Staircase Closing: light steps slide in from both sides */}
      <div aria-hidden="true" className="w-full flex flex-col bg-[var(--dark-surface)]">
        <div className="relative h-5 sm:h-6 w-full">
          <motion.div
            style={{ width: shouldReduceMotion ? "14%" : bottomStep3 }}
            className="absolute left-0 top-0 bottom-0 bg-[var(--background)]"
          />
          <motion.div
            style={{ width: shouldReduceMotion ? "14%" : bottomStep3 }}
            className="absolute right-0 top-0 bottom-0 bg-[var(--background)]"
          />
        </div>
        <div className="relative h-5 sm:h-6 w-full">
          <motion.div
            style={{ width: shouldReduceMotion ? "28%" : bottomStep2 }}
            className="absolute left-0 top-0 bottom-0 bg-[var(--background)]"
          />
          <motion.div
            style={{ width: shouldReduceMotion ? "28%" : bottomStep2 }}
            className="absolute right-0 top-0 bottom-0 bg-[var(--background)]"
          />
        </div>
        <div className="relative h-5 sm:h-6 w-full">
          <motion.div
            style={{ width: shouldReduceMotion ? "50%" : bottomStep1 }}
            className="absolute left-0 top-0 bottom-0 bg-[var(--background)]"
          />
          <motion.div
            style={{ width: shouldReduceMotion ? "50%" : bottomStep1 }}
            className="absolute right-0 top-0 bottom-0 bg-[var(--background)]"
          />
        </div>
      </div>
    </footer>
  );
}
