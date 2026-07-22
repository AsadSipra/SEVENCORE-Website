"use client";

import { motion } from "framer-motion";
import {
  BookOpen, GitBranch, FlaskConical, FileText, Award, Code2,
  Briefcase, GitMerge, MessageSquareCode, Bug, Users, MonitorCheck,
} from "lucide-react";

const EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

const comparisons = [
  {
    studentIcon: BookOpen,
    studentLabel: "Academic knowledge",
    industryIcon: Briefcase,
    industryLabel: "Real project experience",
  },
  {
    studentIcon: Award,
    studentLabel: "Course certificates",
    industryIcon: GitBranch,
    industryLabel: "Git & GitHub proficiency",
  },
  {
    studentIcon: FlaskConical,
    studentLabel: "Theoretical understanding",
    industryIcon: MessageSquareCode,
    industryLabel: "Code review experience",
  },
  {
    studentIcon: FileText,
    studentLabel: "Lecture notes",
    industryIcon: Bug,
    industryLabel: "Debugging in production",
  },
  {
    studentIcon: Code2,
    studentLabel: "Textbook examples",
    industryIcon: Users,
    industryLabel: "Collaboration skills",
  },
  {
    studentIcon: GitMerge,
    studentLabel: "Exam results",
    industryIcon: MonitorCheck,
    industryLabel: "Technical interview confidence",
  },
];

export default function TheProblemSection() {
  return (
    <section id="the-gap" className="relative w-full py-16 lg:py-28 bg-base">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1/2 h-px bg-linear-to-r from-transparent via-primary/40 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl mb-16"
        >
          <span className="inline-block text-primary-light text-sm font-semibold tracking-widest uppercase mb-4">
            The Gap
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-text-main leading-tight tracking-tight mb-5">
            University teaches concepts.{" "}
            <span className="text-text-muted">The industry expects execution.</span>
          </h2>
          <p className="text-text-muted text-lg leading-relaxed">
            Most students graduate with academic knowledge but limited practical
            experience. They understand theory but have rarely worked with real
            codebases, Git workflows, code reviews, or production systems.
            TechnerLab exists to close that gap.
          </p>
        </motion.div>

        {/* Comparison grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {comparisons.map((row, i) => (
            <motion.div
              key={row.studentLabel}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.07, ease: EASE }}
              className="grid grid-cols-[1fr_auto_1fr] items-center gap-3 bg-surface border border-border rounded-2xl p-5"
            >
              {/* Student side */}
              <div className="flex flex-col items-center gap-2 text-center">
                <div className="w-10 h-10 rounded-xl bg-surface-2 border border-border flex items-center justify-center text-text-faint">
                  <row.studentIcon size={18} strokeWidth={1.5} />
                </div>
                <span className="text-xs text-text-muted leading-snug">{row.studentLabel}</span>
              </div>

              {/* Arrow */}
              <div className="flex flex-col items-center gap-1">
                <div className="text-text-faint text-lg">→</div>
              </div>

              {/* Industry side */}
              <div className="flex flex-col items-center gap-2 text-center">
                <div className="w-10 h-10 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center text-primary-light">
                  <row.industryIcon size={18} strokeWidth={1.5} />
                </div>
                <span className="text-xs text-text-secondary leading-snug font-medium">{row.industryLabel}</span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Column headers */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-4">
          <div className="sm:col-span-1 lg:col-span-1 hidden sm:flex justify-center">
            <span className="text-xs text-text-faint uppercase tracking-widest">What students have</span>
          </div>
          <div className="hidden lg:block" />
          <div className="hidden sm:flex justify-center">
            <span className="text-xs text-primary-light uppercase tracking-widest">What industry expects</span>
          </div>
        </div>
      </div>
    </section>
  );
}
