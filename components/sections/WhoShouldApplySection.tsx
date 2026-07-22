"use client";

import { motion } from "framer-motion";
import { CheckCircle2, XCircle, AlertTriangle } from "lucide-react";

const EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

const forYou = [
  "You are a university student studying computer science, software engineering, or a related field",
  "You need practical industry exposure beyond what your degree provides",
  "You have learned concepts but lack real project or workflow experience",
  "You want to work on practical projects under professional guidance",
  "You want mentorship from engineers actually working in the industry",
  "You want to understand how real software engineering teams operate",
  "You want to prepare for technical interviews",
  "You want to improve your technical confidence",
];

const notForYou = [
  "You only want a letter without doing the work",
  "You are unwilling to commit the time the internship requires",
  "You expect mentors to complete the work for you",
  "You are unwilling to receive and act on technical feedback",
];

export default function WhoShouldApplySection() {
  return (
    <section id="who-should-apply" className="relative w-full py-16 lg:py-28 bg-base">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1/2 h-px bg-linear-to-r from-transparent via-primary/40 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-2xl mx-auto mb-14"
        >
          <span className="inline-block text-primary-light text-sm font-semibold tracking-widest uppercase mb-4">
            Is This For You?
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-text-main tracking-tight">
            Is this internship for you?
          </h2>
        </motion.div>

        {/* Two columns */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-10">
          {/* For you */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.05, ease: EASE }}
            className="bg-surface border border-cat-c/30 rounded-2xl p-7"
          >
            <h3 className="text-cat-c font-semibold text-base mb-5 flex items-center gap-2">
              <CheckCircle2 size={18} />
              This may be for you if…
            </h3>
            <ul className="flex flex-col gap-3">
              {forYou.map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm text-text-muted">
                  <CheckCircle2 size={14} className="text-cat-c shrink-0 mt-0.5" />
                  {item}
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Not for you */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.12, ease: EASE }}
            className="bg-surface border border-error/20 rounded-2xl p-7"
          >
            <h3 className="text-error font-semibold text-base mb-5 flex items-center gap-2">
              <XCircle size={18} />
              This may not be for you if…
            </h3>
            <ul className="flex flex-col gap-3">
              {notForYou.map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm text-text-muted">
                  <XCircle size={14} className="text-error/60 shrink-0 mt-0.5" />
                  {item}
                </li>
              ))}
            </ul>
          </motion.div>
        </div>

        {/* University disclaimer */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="bg-surface border border-border rounded-2xl p-6 lg:p-8"
        >
          <div className="flex items-start gap-3 mb-4">
            <AlertTriangle size={18} className="text-cat-a shrink-0 mt-0.5" />
            <h4 className="text-text-main font-semibold text-sm">
              Important for university students
            </h4>
          </div>
          <div className="space-y-3 text-text-muted text-sm leading-relaxed pl-7">
            <p>
              Industry-focused internships are designed to provide practical
              experience aligned with the learning objectives emphasized in
              undergraduate computing education.
            </p>
            <p>
              Many university students need structured practical industry
              experience as part of their academic and professional journey.
              TechnerLab helps students gain that experience through mentor-led,
              project-based internships.
            </p>
            <p className="text-text-faint text-xs">
              <strong className="text-text-muted">Disclaimer:</strong> Students
              should confirm internship duration, credit requirements,
              documentation requirements, and acceptance criteria with their
              respective university. TechnerLab does not guarantee HEC approval,
              university credit, or degree requirement fulfillment.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
