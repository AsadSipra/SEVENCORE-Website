"use client";

import { motion } from "framer-motion";
import { Mail, Phone } from "lucide-react";
import { LinkedInIcon, InstagramIcon, FacebookIcon } from "@/components/ui/SocialIcons";
import { siteConfig } from "@/config/site";

const EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

const socialIcons = [
  { icon: LinkedInIcon,  key: "linkedin" as const,  label: "LinkedIn" },
  { icon: InstagramIcon, key: "instagram" as const, label: "Instagram" },
  { icon: FacebookIcon,  key: "facebook" as const,  label: "Facebook" },
];

export default function ContactSection() {
  const activeSocials = socialIcons.filter(
    (s) => siteConfig.social[s.key] !== ""
  );

  return (
    <section id="contact" className="relative w-full py-16 lg:py-28 bg-base">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1/2 h-px bg-linear-to-r from-transparent via-primary/40 to-transparent" />

      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-12"
        >
          <span className="inline-block text-primary-light text-sm font-semibold tracking-widest uppercase mb-4">
            Get in Touch
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-text-main tracking-tight mb-4">
            Have questions about the internship?
          </h2>
          <p className="text-text-muted text-lg">
            Talk to our team.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1, ease: EASE }}
          className="bg-surface border border-border rounded-2xl p-8 lg:p-10"
        >
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6 mb-8">
            <a
              href={`mailto:${siteConfig.contact.email}`}
              className="flex items-center gap-3 group"
            >
              <div className="w-10 h-10 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center text-primary-light group-hover:bg-primary/20 transition-colors">
                <Mail size={18} />
              </div>
              <span className="text-text-secondary group-hover:text-text-main transition-colors font-medium">
                {siteConfig.contact.email}
              </span>
            </a>

            <div className="hidden sm:block w-px h-8 bg-border" />

            <a
              href={`tel:${siteConfig.contact.phone.replace(/\s/g, "")}`}
              className="flex items-center gap-3 group"
            >
              <div className="w-10 h-10 rounded-xl bg-highlight/10 border border-highlight/20 flex items-center justify-center text-highlight group-hover:bg-highlight/20 transition-colors">
                <Phone size={18} />
              </div>
              <span className="text-text-secondary group-hover:text-text-main transition-colors font-medium">
                {siteConfig.contact.phone}
              </span>
            </a>
          </div>

          {/* Social icons — only rendered if URL is set */}
          {activeSocials.length > 0 && (
            <div className="flex items-center justify-center gap-3 pt-6 border-t border-border">
              {activeSocials.map((s) => (
                <a
                  key={s.key}
                  href={siteConfig.social[s.key]}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="w-10 h-10 rounded-xl bg-surface-2 border border-border flex items-center justify-center text-text-muted hover:text-text-main hover:border-primary/40 transition-all duration-200"
                >
                  <s.icon size={17} />
                </a>
              ))}
            </div>
          )}
        </motion.div>
      </div>
    </section>
  );
}
