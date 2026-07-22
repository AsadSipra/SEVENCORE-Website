"use client";

import { motion } from "framer-motion";
import { FolderGit2, UserCheck, MessageSquareCode, GitPullRequest, Bot, BriefcaseBusiness } from "lucide-react";

const EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

const features = [
  {
    icon: FolderGit2,
    title: "Real Projects, Not Exercises",
    desc: "Build actual project work rather than isolated textbook exercises. Work through problems that require real problem-solving.",
    accent: "text-primary-light",
    bg: "bg-primary/10",
    border: "border-primary/20",
  },
  {
    icon: UserCheck,
    title: "Mentorship from Working Engineers",
    desc: "Learn from engineers who are actively employed in the software industry — not just educators.",
    accent: "text-highlight",
    bg: "bg-highlight/10",
    border: "border-highlight/20",
  },
  {
    icon: MessageSquareCode,
    title: "Code Reviews and Feedback",
    desc: "Submit your code for review. Receive structured feedback. Understand what professional code quality actually means.",
    accent: "text-cat-b",
    bg: "bg-cat-b/10",
    border: "border-cat-b/20",
  },
  {
    icon: GitPullRequest,
    title: "Real Engineering Workflows",
    desc: "Work with Git, GitHub, branching, pull requests, and collaboration patterns used in real software teams.",
    accent: "text-cat-c",
    bg: "bg-cat-c/10",
    border: "border-cat-c/20",
  },
  {
    icon: Bot,
    title: "AI-Assisted Development",
    desc: "Learn how to use modern AI tools responsibly — to learn faster, explore codebases, debug, and generate starting points — while developing independent technical judgment.",
    accent: "text-cat-a",
    bg: "bg-cat-a/10",
    border: "border-cat-a/20",
  },
  {
    icon: BriefcaseBusiness,
    title: "Technical Interview Preparation",
    desc: "Build the kind of practical experience and confidence that makes technical interviews more approachable.",
    accent: "text-primary-light",
    bg: "bg-primary/10",
    border: "border-primary/20",
  },
];

export default function WhatInternsExperienceSection() {
  return (
    <section id="intern-experience" className="relative w-full py-16 lg:py-28 bg-surface-3">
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
            The Experience
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-text-main tracking-tight">
            What your internship actually looks like
          </h2>
        </motion.div>

        {/* Feature blocks */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {features.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08, ease: EASE }}
              className={`group bg-surface border ${f.border} rounded-2xl p-6 flex flex-col gap-4 hover:-translate-y-1 transition-transform duration-300`}
            >
              <div className={`w-11 h-11 rounded-xl ${f.bg} border ${f.border} flex items-center justify-center ${f.accent}`}>
                <f.icon size={20} strokeWidth={1.5} />
              </div>
              <div>
                <h3 className="text-text-main font-semibold text-base mb-2">
                  {f.title}
                </h3>
                <p className="text-text-muted text-sm leading-relaxed">
                  {f.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
