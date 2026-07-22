"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

const EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

const journeySteps = [
  { label: "Apply",                  accent: "bg-cat-b/10 border-cat-b/30 text-cat-b" },
  { label: "Matched to Track",       accent: "bg-primary/10 border-primary/30 text-primary-light" },
  { label: "Start Internship",       accent: "bg-highlight/10 border-highlight/30 text-highlight" },
  { label: "Build Projects",         accent: "bg-cat-c/10 border-cat-c/30 text-cat-c" },
  { label: "Get Feedback",           accent: "bg-primary/10 border-primary/30 text-primary-light" },
  { label: "Learn Real Workflows",   accent: "bg-cat-b/10 border-cat-b/30 text-cat-b" },
  { label: "Prepare for Interviews", accent: "bg-highlight/10 border-highlight/30 text-highlight" },
  { label: "Complete Internship",    accent: "bg-cat-c/10 border-cat-c/30 text-cat-c" },
  { label: "Receive Letter",         accent: "bg-cat-a/10 border-cat-a/30 text-cat-a" },
];

export default function TheSolutionSection() {
  return (
    <section id="solution" className="relative w-full py-16 lg:py-28 bg-surface-3">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1/2 h-px bg-linear-to-r from-transparent via-highlight/40 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <span className="inline-block text-highlight text-sm font-semibold tracking-widest uppercase mb-4">
            The Solution
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-text-main leading-tight tracking-tight mb-5">
            Industry-led internships.{" "}
            <span className="text-transparent bg-clip-text bg-linear-to-r from-primary to-highlight">
              Real mentorship. Real projects.
            </span>
          </h2>
          <p className="text-text-muted text-lg leading-relaxed">
            TechnerLab pairs students with software engineers actively working in
            the industry. Interns do not only watch videos or complete exercises.
            They work through practical projects, receive structured feedback,
            learn real engineering workflows, and build the kind of practical
            experience the industry actually values.
          </p>
        </motion.div>

        {/* Journey flow */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.1, ease: EASE }}
          className="relative"
        >
          {/* Desktop: horizontal scroll */}
          <div className="hidden md:flex items-center gap-2 overflow-x-auto pb-4 scrollbar-none">
            {journeySteps.map((step, i) => (
              <div key={step.label} className="flex items-center gap-2 shrink-0">
                <div
                  className={`border rounded-xl px-4 py-3 text-sm font-medium whitespace-nowrap ${step.accent}`}
                >
                  {step.label}
                </div>
                {i < journeySteps.length - 1 && (
                  <ArrowRight size={14} className="text-text-faint shrink-0" />
                )}
              </div>
            ))}
          </div>

          {/* Mobile: vertical list */}
          <div className="md:hidden flex flex-col gap-3">
            {journeySteps.map((step, i) => (
              <div key={step.label} className="flex items-center gap-3">
                <div className="flex flex-col items-center gap-1 shrink-0">
                  <div className="w-7 h-7 rounded-full bg-surface border border-border flex items-center justify-center text-xs text-text-faint font-mono font-bold">
                    {i + 1}
                  </div>
                  {i < journeySteps.length - 1 && (
                    <div className="w-px h-5 bg-border" />
                  )}
                </div>
                <div
                  className={`border rounded-xl px-4 py-3 text-sm font-medium flex-1 ${step.accent}`}
                >
                  {step.label}
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
