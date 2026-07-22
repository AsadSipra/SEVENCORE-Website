"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Link from "next/link";

export default function ApplyCTASection() {
  const scrollTo = (href: string) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative w-full py-16 lg:py-28 bg-surface-3 overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1/2 h-px bg-linear-to-r from-transparent via-primary/40 to-transparent" />

      {/* Glow */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[300px] bg-primary/10 rounded-full blur-[120px]" />
      </div>

      <div className="relative z-10 max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <span className="inline-block text-primary-light text-sm font-semibold tracking-widest uppercase mb-5">
            Ready to Start?
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-6xl font-bold text-text-main tracking-tight mb-5 leading-tight">
            Ready to start your journey?
          </h2>
          <p className="text-text-muted text-lg leading-relaxed mb-10">
            Applications are reviewed on a rolling basis.
            Start your internship path today.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/apply"
              className="group flex items-center justify-center gap-2 bg-primary hover:bg-primary-hover text-white font-semibold px-8 py-4 rounded-lg transition-all duration-200 hover:shadow-xl hover:shadow-primary/30 active:scale-95 text-base"
            >
              APPLY FOR AN INTERNSHIP
              <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </Link>
            <button
              onClick={() => scrollTo("#contact")}
              className="text-text-muted hover:text-text-main text-sm font-medium transition-colors duration-200 underline underline-offset-4 decoration-border hover:decoration-text-muted"
            >
              Have questions? Contact our team
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
