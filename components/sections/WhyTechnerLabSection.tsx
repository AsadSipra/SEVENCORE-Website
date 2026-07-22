"use client";

import { motion } from "framer-motion";
import CountUp from "@/components/ui/CountUp";
import { siteConfig } from "@/config/site";

const EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

const stats = [
  { value: 150,    suffix: "+",   label: "Students Mentored",      numeric: true },
  { value: 2,      suffix: "+",   label: "Years of Mentorship",     numeric: true },
  { value: 3,      suffix: "",    label: "Technical Departments",   numeric: true },
  { display: siteConfig.stats.positiveSuccessRate, label: "Positive Success Rate*",  numeric: false },
  { display: siteConfig.stats.jobSuccessRate,      label: "Job Success Rate**",       numeric: false },
];

export default function WhyTechnerLabSection() {
  return (
    <section id="why-technerlab" className="relative w-full py-16 lg:py-28 bg-base">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1/2 h-px bg-linear-to-r from-transparent via-primary/40 to-transparent" />

      {/* Background glow */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] bg-primary/8 rounded-full blur-[140px]" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl mb-10"
        >
          <span className="inline-block text-primary-light text-sm font-semibold tracking-widest uppercase mb-4">
            Why TechnerLab
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-text-main leading-tight tracking-tight mb-6">
            Learn from the industry.{" "}
            <span className="text-text-muted">Build with purpose.</span>{" "}
            Grow with feedback.
          </h2>
          <div className="space-y-4 text-text-muted text-lg leading-relaxed">
            <p>
              Learning software development is not only about watching tutorials.
              It is about building, struggling, debugging, receiving feedback,
              improving, and learning how real engineering teams actually work.
            </p>
            <p>
              TechnerLab gives students an environment to experience that journey.
            </p>
          </div>
        </motion.div>

        {/* Stats row */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.15, ease: EASE }}
          className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 mb-8"
        >
          {stats.map((stat, i) => (
            <div
              key={stat.label}
              className="bg-surface border border-border rounded-2xl p-6 text-center"
            >
              <div className="text-4xl font-bold text-text-main mb-1">
                {"numeric" in stat && stat.numeric ? (
                  <CountUp target={stat.value!} suffix={stat.suffix} />
                ) : (
                  <span>{stat.display}</span>
                )}
              </div>
              <div className="text-text-muted text-xs leading-snug">{stat.label}</div>
            </div>
          ))}
        </motion.div>

        {/* Footnotes */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="space-y-1"
        >
          <p className="text-text-faint text-xs leading-relaxed">
            *Positive success rate: percentage of interns who reported meaningful
            improvement in technical skills, confidence, or career readiness upon
            internship completion.
          </p>
          <p className="text-text-faint text-xs leading-relaxed">
            **Job success rate: percentage of former interns who secured a
            relevant job, internship, or professional opportunity within [X months]
            of completion. These metrics are tracked internally and updated
            periodically.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
