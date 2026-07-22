"use client";

import { motion } from "framer-motion";

const EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

const steps = [
  {
    number: "01",
    title: "Apply",
    desc: "Submit your internship application with your background, experience level, and track preference.",
  },
  {
    number: "02",
    title: "Assessment",
    desc: "You may be required to complete a short technical assessment to determine your starting level.",
  },
  {
    number: "03",
    title: "Category Placement",
    desc: "Based on your background, you'll be placed in Category A, B, or C — the right fit for where you are.",
  },
  {
    number: "04",
    title: "Internship Begins",
    desc: "Start your structured internship under the guidance of an industry-working software engineer.",
  },
  {
    number: "05",
    title: "Build & Iterate",
    desc: "Work through real projects. Receive feedback. Debug. Improve. Repeat.",
  },
  {
    number: "06",
    title: "Complete",
    desc: "Successfully complete your internship requirements and demonstrate your growth.",
  },
  {
    number: "07",
    title: "Receive Your Letter",
    desc: "Receive your internship completion letter upon successful completion.",
  },
];

export default function HowItWorksSection() {
  return (
    <section id="how-it-works" className="relative w-full py-16 lg:py-28 bg-base">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1/2 h-px bg-linear-to-r from-transparent via-primary/40 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <span className="inline-block text-primary-light text-sm font-semibold tracking-widest uppercase mb-4">
            The Process
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-text-main tracking-tight">
            How your internship works
          </h2>
        </motion.div>

        {/* Steps — horizontal on desktop, vertical on mobile */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-7 gap-4 lg:gap-3 mb-12">
          {steps.map((step, i) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.07, ease: EASE }}
              className="relative flex lg:flex-col gap-4 lg:gap-3 bg-surface border border-border rounded-2xl p-5 lg:p-5 hover:border-primary/30 transition-colors duration-300"
            >
              {/* Number */}
              <div className="shrink-0 lg:shrink font-mono text-2xl font-bold text-primary/30 leading-none">
                {step.number}
              </div>

              <div>
                <h3 className="text-text-main font-semibold text-sm mb-1.5 leading-snug">
                  {step.title}
                </h3>
                <p className="text-text-faint text-xs leading-relaxed">
                  {step.desc}
                </p>
              </div>

              {/* Connector line (desktop only, not on last step) */}
              {i < steps.length - 1 && (
                <div className="hidden lg:block absolute -right-[7px] top-1/2 -translate-y-1/2 w-3.5 h-px bg-primary/20" />
              )}
            </motion.div>
          ))}
        </div>

        {/* Disclaimer */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="max-w-2xl mx-auto text-center"
        >
          <p className="text-text-faint text-sm leading-relaxed border border-border rounded-xl px-6 py-4 bg-surface">
            Submitting an application does not guarantee admission. Applicants
            may be required to complete a technical assessment before final
            selection.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
