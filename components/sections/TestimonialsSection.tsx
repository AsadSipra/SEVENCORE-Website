"use client";

import { motion } from "framer-motion";
import { testimonials } from "@/config/testimonials";
import { Quote } from "lucide-react";

const EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

export default function TestimonialsSection() {
  const activeTestimonials = testimonials.filter((t) => !t.placeholder);

  return (
    <section id="testimonials" className="relative w-full py-16 lg:py-28 bg-surface-3">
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
            Testimonials
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-text-main tracking-tight">
            What interns say
          </h2>
        </motion.div>

        {activeTestimonials.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {activeTestimonials.map((t, i) => (
              <motion.div
                key={t.name}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.09, ease: EASE }}
                className="bg-surface border border-border rounded-2xl p-6 flex flex-col gap-4"
              >
                <Quote size={20} className="text-primary/40" />
                <p className="text-text-secondary text-sm leading-relaxed flex-1">
                  {t.quote}
                </p>
                <div className="border-t border-border pt-4">
                  <div className="font-semibold text-text-main text-sm">{t.name}</div>
                  {t.university && (
                    <div className="text-text-faint text-xs mt-0.5">{t.university}</div>
                  )}
                  <div className="flex flex-wrap gap-2 mt-2">
                    <span className="text-xs text-primary-light bg-primary/10 border border-primary/20 px-2 py-0.5 rounded-md">
                      {t.track}
                    </span>
                    <span className="text-xs text-text-faint bg-surface-2 border border-border px-2 py-0.5 rounded-md">
                      {t.category}
                    </span>
                  </div>
                  {t.outcome && (
                    <p className="text-cat-c text-xs mt-2 font-medium">{t.outcome}</p>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        ) : (
          /* Coming soon state — never render fake testimonials */
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="max-w-lg mx-auto text-center bg-surface border border-border rounded-2xl px-8 py-14"
          >
            <div className="w-14 h-14 rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center mx-auto mb-5">
              <Quote size={24} className="text-primary-light" />
            </div>
            <h3 className="text-text-main font-semibold text-lg mb-2">
              Testimonials coming soon
            </h3>
            <p className="text-text-muted text-sm leading-relaxed">
              We are collecting feedback from our first cohort of interns.
              Check back soon to read their stories.
            </p>
          </motion.div>
        )}
      </div>
    </section>
  );
}
