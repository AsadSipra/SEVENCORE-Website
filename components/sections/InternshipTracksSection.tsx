"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Link from "next/link";

const EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

const fullStackTech = [
  "JavaScript", "TypeScript", "React", "Next.js", "Node.js", "Express.js",
  "NestJS", "REST APIs", "PostgreSQL", "MongoDB", "Git", "GitHub",
  "Authentication", "Testing", "Debugging", "Code Reviews",
  "AI APIs", "LLM Applications", "Prompt Engineering",
  "Embeddings", "RAG", "Vector Databases",
  "Docker", "Deployment", "CI/CD",
];

const devOpsTech = [
  "Linux", "Networking", "DNS", "HTTP/HTTPS",
  "Docker", "Docker Compose", "CI/CD", "GitHub Actions",
  "Cloud Infrastructure", "Virtual Machines",
  "Managed Databases", "Object Storage",
  "Secrets Management", "Monitoring", "Logging",
  "Infrastructure as Code", "Terraform",
  "Kubernetes", "Security", "Reliability",
  "AI-Assisted DevOps",
];

interface Track {
  id: string;
  title: string;
  subtitle: string;
  positioning: string;
  accent: string;
  accentBg: string;
  accentBorder: string;
  accentText: string;
  shadowHover: string;
  tech: string[];
  applyParam: string;
}

const tracks: Track[] = [
  {
    id: "fullstack",
    title: "Full Stack AI Development",
    subtitle: "Build · Ship · Enhance with AI",
    positioning:
      "Learn how modern full-stack applications are built, shipped, and enhanced with AI.",
    accent: "#6366F1",
    accentBg: "bg-track-fullstack/10",
    accentBorder: "border-track-fullstack/30",
    accentText: "text-track-fullstack",
    shadowHover: "hover:shadow-[0_4px_24px_rgba(99,102,241,0.15)]",
    tech: fullStackTech,
    applyParam: "full-stack-ai",
  },
  {
    id: "devops",
    title: "DevOps & Cloud Engineering",
    subtitle: "Deploy · Automate · Operate",
    positioning:
      "Learn how modern applications are deployed, automated, monitored, and operated.",
    accent: "#06B6D4",
    accentBg: "bg-track-devops/10",
    accentBorder: "border-track-devops/30",
    accentText: "text-track-devops",
    shadowHover: "hover:shadow-[0_4px_24px_rgba(6,182,212,0.15)]",
    tech: devOpsTech,
    applyParam: "devops-cloud",
  },
];

export default function InternshipTracksSection() {
  return (
    <section id="internship-tracks" className="relative w-full py-16 lg:py-28 bg-base">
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
            Internship Tracks
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-text-main tracking-tight mb-4">
            Choose your engineering path
          </h2>
          <p className="text-text-muted text-lg leading-relaxed">
            Both tracks are available across all three internship categories.
            Choose the path that matches your goals.
          </p>
        </motion.div>

        {/* Track cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {tracks.map((track, i) => (
            <motion.div
              key={track.id}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.12, ease: EASE }}
              className={`flex flex-col bg-surface border border-border ${track.accentBorder} rounded-2xl p-7 transition-all duration-300 hover:-translate-y-1 ${track.shadowHover}`}
            >
              {/* Badge */}
              <div className="flex items-start justify-between mb-6">
                <div>
                  <span className={`inline-block text-xs font-bold tracking-widest px-3 py-1.5 rounded-lg ${track.accentBg} ${track.accentBorder} border ${track.accentText} mb-3`}>
                    TRACK
                  </span>
                  <h3 className={`text-2xl font-bold ${track.accentText}`}>
                    {track.title}
                  </h3>
                  <p className="text-text-faint text-xs font-semibold tracking-wider uppercase mt-1">
                    {track.subtitle}
                  </p>
                </div>
              </div>

              {/* Positioning */}
              <p className="text-text-muted text-base leading-relaxed mb-7">
                {track.positioning}
              </p>

              {/* Tech tags */}
              <div className="flex flex-wrap gap-2 mb-8 flex-1">
                {track.tech.map((tech) => (
                  <span
                    key={tech}
                    className={`text-xs font-medium px-3 py-1.5 rounded-lg border ${track.accentBg} ${track.accentBorder} ${track.accentText}`}
                  >
                    {tech}
                  </span>
                ))}
              </div>

              {/* Available across all categories */}
              <div className="flex items-center gap-2 mb-6 text-xs text-text-faint">
                <div className="flex gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-cat-a" />
                  <span className="w-2 h-2 rounded-full bg-cat-b" />
                  <span className="w-2 h-2 rounded-full bg-cat-c" />
                </div>
                Available in Category A, B & C
              </div>

              {/* CTA */}
              <Link
                href={`/apply?track=${track.applyParam}`}
                className={`group/btn flex items-center justify-center gap-2 w-full border ${track.accentBorder} ${track.accentText} text-sm font-semibold py-3 rounded-xl transition-all duration-200 ${track.accentBg} hover:opacity-80`}
              >
                Apply for This Track
                <ArrowRight size={14} className="group-hover/btn:translate-x-1 transition-transform" />
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
