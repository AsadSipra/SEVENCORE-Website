"use client";

import { motion, type Variants } from "framer-motion";
import { ArrowRight, ChevronDown } from "lucide-react";
import Link from "next/link";
import { siteConfig } from "@/config/site";

const EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

const fadeUp: Variants = {
  hidden:  { opacity: 0, y: 28 },
  visible: (delay: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay, ease: EASE },
  }),
};

const progressSteps = [
  { label: "University", icon: "🎓" },
  { label: "Mentor",     icon: "👨‍💻" },
  { label: "Projects",   icon: "⚙️" },
  { label: "Industry",   icon: "🏢" },
];

const stats = [
  { value: siteConfig.stats.studentsMentored, label: "Students Mentored" },
  { value: siteConfig.stats.yearsExperience,  label: "Years of Mentorship" },
  { value: siteConfig.stats.departments,      label: "Technical Departments" },
];

const headline = ["FROM CLASSROOM", "TO INDUSTRY."];

export default function HeroSection() {
  const scrollTo = (href: string) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="home"
      className="relative w-full min-h-[100svh] flex items-center justify-center overflow-hidden bg-base"
    >
      {/* Subtle grid background */}
      <div
        className="absolute inset-0 opacity-[0.12] pointer-events-none"
        style={{
          backgroundImage: `linear-gradient(#1E293B 1px, transparent 1px), linear-gradient(90deg, #1E293B 1px, transparent 1px)`,
          backgroundSize: "60px 60px",
        }}
      />

      {/* Glow orbs */}
      <div className="absolute top-1/4 left-1/3 w-[480px] h-[480px] bg-primary/15 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-[340px] h-[340px] bg-highlight/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-16 lg:pt-36 lg:pb-20">
        <div className="grid lg:grid-cols-2 gap-16 items-center">

          {/* Left — Text */}
          <div>
            {/* Eyebrow */}
            <motion.div
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              custom={0}
              className="flex flex-wrap items-center gap-2 bg-primary/10 border border-primary/30 rounded-xl px-4 py-1.5 text-xs sm:text-sm text-primary-light font-medium mb-7 max-w-full"
            >
              <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
              INDUSTRY-LED INTERNSHIPS FOR THE NEXT GENERATION OF BUILDERS
            </motion.div>

            {/* Headline */}
            <div className="mb-5">
              {headline.map((line, li) => (
                <motion.h1
                  key={line}
                  variants={fadeUp}
                  initial="hidden"
                  animate="visible"
                  custom={0.1 + li * 0.08}
                  className="text-5xl sm:text-6xl lg:text-7xl font-bold text-text-main leading-tight tracking-tight"
                >
                  {line.split(" ").map((word, wi) => (
                    <motion.span
                      key={wi}
                      variants={fadeUp}
                      initial="hidden"
                      animate="visible"
                      custom={0.12 + li * 0.08 + wi * 0.05}
                      className={`inline-block mr-[0.25em] ${
                        line === "TO INDUSTRY."
                          ? "text-transparent bg-clip-text bg-linear-to-r from-primary to-highlight"
                          : ""
                      }`}
                    >
                      {word}
                    </motion.span>
                  ))}
                </motion.h1>
              ))}
            </div>

            {/* Subtext */}
            <motion.p
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              custom={0.28}
              className="text-text-muted text-lg leading-relaxed mb-9 max-w-lg"
            >
              TechnerLab helps students turn academic knowledge into practical
              industry experience through mentor-led internships, real-world
              projects, modern engineering workflows, and guidance from software
              engineers actively working in the industry.
            </motion.p>

            {/* CTAs */}
            <motion.div
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              custom={0.36}
              className="flex flex-col sm:flex-row gap-4 mb-12"
            >
              <Link
                href="/apply"
                className="group flex items-center justify-center gap-2 bg-primary hover:bg-primary-hover text-white font-semibold px-7 py-3.5 rounded-lg transition-all duration-200 hover:shadow-xl hover:shadow-primary/30 active:scale-95"
              >
                APPLY FOR AN INTERNSHIP
                <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
              </Link>
              <button
                onClick={() => scrollTo("#internship-tracks")}
                className="flex items-center justify-center gap-2 border border-border hover:border-primary/50 text-text-muted hover:text-text-main font-semibold px-7 py-3.5 rounded-lg transition-all duration-200 bg-white/[0.03] hover:bg-primary/10"
              >
                Explore Internship Tracks
              </button>
            </motion.div>

            {/* Stats row */}
            <motion.div
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              custom={0.44}
              className="flex flex-wrap gap-6 sm:gap-8 pt-8 border-t border-border"
            >
              {stats.map((stat) => (
                <div key={stat.label}>
                  <div className="text-2xl font-bold text-text-main">{stat.value}</div>
                  <div className="text-xs text-text-muted mt-0.5 leading-snug max-w-[80px]">{stat.label}</div>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right — progression visual */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3, ease: EASE }}
            className="hidden lg:flex flex-col items-center gap-6"
          >
            {/* Journey cards */}
            <div className="w-full bg-surface border border-border rounded-2xl p-8 shadow-2xl shadow-black/40">
              <p className="text-text-faint text-xs font-semibold tracking-widest uppercase mb-6">
                Your internship journey
              </p>
              <div className="flex items-center justify-between gap-2">
                {progressSteps.map((step, i) => (
                  <div key={step.label} className="flex items-center gap-2">
                    <div className="flex flex-col items-center gap-2">
                      <div className="w-14 h-14 rounded-2xl bg-surface-2 border border-border flex items-center justify-center text-2xl">
                        {step.icon}
                      </div>
                      <span className="text-xs text-text-muted font-medium text-center">{step.label}</span>
                    </div>
                    {i < progressSteps.length - 1 && (
                      <div className="flex-1 h-px bg-linear-to-r from-primary/40 to-highlight/40 mb-5 mx-1" />
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Track pills */}
            <div className="w-full grid grid-cols-2 gap-3">
              <div className="bg-surface border border-track-fullstack/30 rounded-xl p-4">
                <div className="w-2 h-2 rounded-full bg-track-fullstack mb-2" />
                <div className="text-text-main text-sm font-semibold">Full Stack AI</div>
                <div className="text-text-faint text-xs mt-0.5">Development</div>
              </div>
              <div className="bg-surface border border-track-devops/30 rounded-xl p-4">
                <div className="w-2 h-2 rounded-full bg-track-devops mb-2" />
                <div className="text-text-main text-sm font-semibold">DevOps & Cloud</div>
                <div className="text-text-faint text-xs mt-0.5">Engineering</div>
              </div>
              <div className="col-span-2 bg-surface border border-border rounded-xl p-4 flex items-center justify-between">
                <div>
                  <div className="text-text-main text-sm font-semibold">3 Categories</div>
                  <div className="text-text-faint text-xs mt-0.5">2, 3, or 4-month tracks</div>
                </div>
                <div className="flex gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-cat-a" />
                  <span className="w-2.5 h-2.5 rounded-full bg-cat-b" />
                  <span className="w-2.5 h-2.5 rounded-full bg-cat-c" />
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.button
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4 }}
        onClick={() => scrollTo("#the-gap")}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 text-text-faint hover:text-text-muted transition-colors"
        aria-label="Scroll down"
      >
        <div className="w-px h-7 bg-gradient-to-b from-transparent to-primary animate-pulse" />
        <ChevronDown size={14} />
      </motion.button>
    </section>
  );
}
