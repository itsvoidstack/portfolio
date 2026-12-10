"use client";

import { useRef } from "react";
import { Project } from "@/data/projects";
import BrowserMockup from "@/components/ui/BrowserMockup";
import { CheckCircle2, Award } from "lucide-react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";

interface FeaturedProjectProps {
  project: Project;
  imagePosition?: "left" | "right";
  priority?: boolean;
}

export default function FeaturedProject({
  project,
  imagePosition = "left",
  priority = false,
}: FeaturedProjectProps) {
  const isImageLeft = imagePosition === "left";
  const shouldReduceMotion = useReducedMotion();
  const containerRef = useRef<HTMLDivElement>(null);

  // Parallax displacement linked to viewport scroll
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  // Image moves at slightly different velocity than text
  const imageY = useTransform(scrollYProgress, [0, 1], [30, -30]);
  const textY = useTransform(scrollYProgress, [0, 1], [-15, 15]);

  return (
    <div
      ref={containerRef}
      className="w-full py-8 md:py-16 border-b border-[var(--border)] last:border-b-0"
    >
      <div
        className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center"
      >
        {/* Visual / Screenshot Area with Grounded Shadow */}
        <motion.div
          style={{ y: shouldReduceMotion ? 0 : imageY }}
          className={`lg:col-span-7 w-full cursor-pointer shadow-[var(--shadow-elevated)] transition-shadow duration-300 ${
            isImageLeft ? "order-1 lg:order-1" : "order-1 lg:order-2"
          }`}
        >
          {project.image ? (
            <BrowserMockup
              imageSrc={project.image}
              altText={`${project.title} live interface preview`}
              addressBarUrl={project.addressBarUrl || project.demoUrl}
              liveUrl={project.demoUrl}
              priority={priority}
            />
          ) : (
            <div className="w-full aspect-[16/10] bg-[var(--surface-alt)] border border-[var(--border)] rounded-lg flex items-center justify-center font-mono text-xs text-[var(--muted)]">
              [PREVIEW UNAVAILABLE]
            </div>
          )}
        </motion.div>

        {/* Project Information */}
        <motion.div
          style={{ y: shouldReduceMotion ? 0 : textY }}
          className={`lg:col-span-5 flex flex-col justify-between ${
            isImageLeft ? "order-2 lg:order-2" : "order-2 lg:order-1"
          }`}
        >
          <div>
            {/* Project Category */}
            {project.category && (
              <div className="mb-3">
                <span className="font-mono text-[11px] text-[var(--accent)] uppercase tracking-widest font-semibold">
                  {project.category}
                </span>
              </div>
            )}

            {/* Project Title */}
            <h3 className="font-display text-[length:var(--text-heading)] font-black text-[var(--foreground)] uppercase tracking-tight leading-[1.08] mb-4">
              {project.title}
            </h3>

            {/* Subtitle / Tagline */}
            {project.subtitle && (
              <p className="font-mono text-xs text-[var(--accent)] uppercase tracking-widest font-semibold mb-4">
                {project.subtitle}
              </p>
            )}

            {/* Project Description */}
            <p className="font-sans text-[length:var(--text-body)] text-[var(--foreground)]/80 leading-relaxed mb-6">
              {project.description}
            </p>

            {/* Bullet Highlights if present */}
            {project.bullets && project.bullets.length > 0 && (
              <ul className="space-y-2 mb-6 border-t border-[var(--border-subtle)] pt-4 text-xs font-sans text-[var(--muted)]">
                {project.bullets.map((bullet, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <CheckCircle2 size={14} className="text-[var(--accent)] shrink-0 mt-0.5" />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            )}

            {/* Highlight Badge */}
            {project.highlightBadge && (
              <div className="mb-6 inline-flex items-center gap-2 px-3 py-1.5 bg-[var(--accent)]/10 border border-[var(--accent)]/20 font-mono text-xs text-[var(--accent)] font-medium rounded-xs">
                <Award size={13} className="shrink-0" />
                <span>{project.highlightBadge}</span>
              </div>
            )}

            {/* Metadata Grid */}
            <div className="border-t border-b border-[var(--border-subtle)] py-4 mb-6 space-y-3 font-mono text-xs">
              <div className="flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-4">
                <span className="text-[var(--muted)] w-24 shrink-0 uppercase tracking-wider text-[11px]">
                  TYPE
                </span>
                <span className="text-[var(--foreground)] font-medium">
                  {project.category}
                </span>
              </div>

              <div className="flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-4">
                <span className="text-[var(--muted)] w-24 shrink-0 uppercase tracking-wider text-[11px]">
                  TECH STACK
                </span>
                <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
                  {project.stack.map((tech, idx) => (
                    <span key={tech} className="text-[var(--foreground)] font-sans">
                      {tech}{idx < project.stack.length - 1 ? "," : ""}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Action Links */}
          <div className="flex flex-wrap items-center gap-4 pt-2">
            {project.demoUrl && (
              <a
                href={project.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center px-5 py-2.5 bg-[var(--foreground)] text-[var(--background)] hover:bg-[var(--accent)] hover:text-white transition-colors duration-200 font-mono text-xs font-semibold uppercase tracking-wider shadow-[var(--shadow-grounded)]"
              >
                VIEW WEBSITE
              </a>
            )}

            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center px-5 py-2.5 border border-[var(--border)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors duration-200 font-mono text-xs font-semibold uppercase tracking-wider"
              >
                GITHUB
              </a>
            )}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
