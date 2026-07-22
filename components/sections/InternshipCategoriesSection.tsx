"use client";

import { motion } from "framer-motion";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import Link from "next/link";

const EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

interface Category {
  id: "A" | "B" | "C";
  badge: string;
  duration: string;
  title: string;
  for: string;
  accent: string;
  accentBg: string;
  accentBorder: string;
  accentText: string;
  shadowHover: string;
  mostPopular?: boolean;
  tagline?: string;
  focusAreas: string[];
}

const categories: Category[] = [
  {
    id: "A",
    badge: "CATEGORY A",
    duration: "2-Month Internship",
    title: "Advanced Industry Experience",
    for: "Candidates with previous internship or project experience.",
    accent: "#F59E0B",
    accentBg: "bg-cat-a/10",
    accentBorder: "border-cat-a/30",
    accentText: "text-cat-a",
    shadowHover: "hover:shadow-[0_4px_24px_rgba(245,158,11,0.15)]",
    focusAreas: [
      "Advanced practical project work",
      "Production engineering practices",
      "Code reviews and debugging",
      "Software architecture",
      "AI-assisted engineering",
      "Technical interview preparation",
    ],
  },
  {
    id: "B",
    badge: "CATEGORY B",
    duration: "3-Month Internship",
    title: "Practical Engineering Experience",
    for: "Candidates with basic programming knowledge ready for structured practical work.",
    accent: "#6366F1",
    accentBg: "bg-cat-b/10",
    accentBorder: "border-cat-b/30",
    accentText: "text-cat-b",
    shadowHover: "hover:shadow-[0_4px_24px_rgba(99,102,241,0.15)]",
    mostPopular: true,
    focusAreas: [
      "Modern frameworks and APIs",
      "Databases and data modeling",
      "Git, GitHub, and collaboration",
      "Real-world project delivery",
      "Deployment fundamentals",
      "Interview preparation",
    ],
  },
  {
    id: "C",
    badge: "CATEGORY C",
    duration: "4-Month Internship",
    title: "Foundation to Industry",
    for: "Candidates who want to build strong fundamentals and progress toward practical engineering.",
    accent: "#10B981",
    accentBg: "bg-cat-c/10",
    accentBorder: "border-cat-c/30",
    accentText: "text-cat-c",
    shadowHover: "hover:shadow-[0_4px_24px_rgba(16,185,129,0.15)]",
    tagline: "START WHERE YOU ARE. BUILD TOWARD WHERE YOU WANT TO GO.",
    focusAreas: [
      "Programming fundamentals",
      "Core technical concepts",
      "Git and GitHub",
      "Practical project work",
      "AI-assisted development",
      "Career preparation",
    ],
  },
];

const tracks = ["Full Stack AI Development", "DevOps & Cloud Engineering"] as const;

export default function InternshipCategoriesSection() {
  return (
    <section id="internship-categories" className="relative w-full py-16 lg:py-28 bg-surface-3">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1/2 h-px bg-linear-to-r from-transparent via-highlight/40 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-2xl mx-auto mb-14"
        >
          <span className="inline-block text-highlight text-sm font-semibold tracking-widest uppercase mb-4">
            Choose Your Internship Path
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-text-main tracking-tight mb-4">
            Internship Categories
          </h2>
          <p className="text-text-muted text-lg leading-relaxed">
            Select the internship duration that matches your current technical
            background. All tracks are available within each category.
          </p>
        </motion.div>

        {/* Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {categories.map((cat, i) => (
            <motion.div
              key={cat.id}
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1, ease: EASE }}
              className={`relative group flex flex-col bg-surface border border-border ${cat.accentBorder} rounded-2xl p-7 transition-all duration-300 hover:-translate-y-1 ${cat.shadowHover} hover:border-opacity-60`}
            >
              {/* Most popular badge */}
              {cat.mostPopular && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                  <span className="bg-cat-b text-white text-xs font-bold px-4 py-1 rounded-full tracking-wide">
                    MOST POPULAR
                  </span>
                </div>
              )}

              {/* Category badge + duration */}
              <div className="flex items-start justify-between mb-5">
                <span className={`text-xs font-bold tracking-widest px-3 py-1.5 rounded-lg ${cat.accentBg} ${cat.accentBorder} border ${cat.accentText}`}>
                  {cat.badge}
                </span>
                <span className="text-text-faint text-xs font-medium bg-surface-2 border border-border px-3 py-1.5 rounded-lg">
                  {cat.duration}
                </span>
              </div>

              {/* Title */}
              <h3 className={`text-xl font-bold mb-2 ${cat.accentText}`}>
                {cat.title}
              </h3>

              {/* Tagline (Category C only) */}
              {cat.tagline && (
                <p className="text-text-faint text-xs font-semibold tracking-wider uppercase mb-2">
                  {cat.tagline}
                </p>
              )}

              {/* For */}
              <p className="text-text-muted text-sm leading-relaxed mb-6">
                {cat.for}
              </p>

              {/* Focus areas */}
              <ul className="flex flex-col gap-2.5 mb-6 flex-1">
                {cat.focusAreas.map((area) => (
                  <li key={area} className="flex items-start gap-2.5 text-sm text-text-muted">
                    <CheckCircle2 size={14} className={`${cat.accentText} shrink-0 mt-0.5`} />
                    {area}
                  </li>
                ))}
              </ul>

              {/* Tracks */}
              <div className="mb-6">
                <p className="text-xs text-text-faint uppercase tracking-wider mb-2">Available tracks</p>
                <div className="flex flex-col gap-1.5">
                  {tracks.map((track) => (
                    <div key={track} className="flex items-center gap-2 text-xs text-text-muted">
                      <div className={`w-1.5 h-1.5 rounded-full ${track === "Full Stack AI Development" ? "bg-track-fullstack" : "bg-track-devops"}`} />
                      {track}
                    </div>
                  ))}
                </div>
              </div>

              {/* CTA */}
              <Link
                href={`/apply?category=${cat.id}`}
                className={`group/btn flex items-center justify-center gap-2 w-full border ${cat.accentBorder} ${cat.accentText} text-sm font-semibold py-3 rounded-xl transition-all duration-200 ${cat.accentBg} hover:opacity-80`}
              >
                Apply for Category {cat.id}
                <ArrowRight size={14} className="group-hover/btn:translate-x-1 transition-transform" />
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
