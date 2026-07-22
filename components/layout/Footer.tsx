"use client";

import Link from "next/link";
import { Mail, Phone } from "lucide-react";
import { LinkedInIcon, InstagramIcon, FacebookIcon } from "@/components/ui/SocialIcons";
import { siteConfig } from "@/config/site";

const navColumns = [
  {
    heading: "Platform",
    links: [
      { label: "Home",                  href: "#home" },
      { label: "Internship Categories", href: "#internship-categories" },
      { label: "Internship Tracks",     href: "#internship-tracks" },
      { label: "How It Works",          href: "#how-it-works" },
      { label: "Why TechnerLab",        href: "#why-technerlab" },
      { label: "Apply",                 href: "/apply" },
      { label: "Contact",               href: "#contact" },
    ],
  },
];

const socialIcons = [
  { icon: LinkedInIcon,  key: "linkedin" as const,  label: "LinkedIn" },
  { icon: InstagramIcon, key: "instagram" as const, label: "Instagram" },
  { icon: FacebookIcon,  key: "facebook" as const,  label: "Facebook" },
];

export default function Footer() {
  const scrollTo = (href: string) => {
    if (!href.startsWith("#")) return;
    if (href === "#home") {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  const activeSocials = socialIcons.filter(
    (s) => siteConfig.social[s.key] !== ""
  );

  return (
    <footer className="relative w-full bg-surface-3 border-t border-border">
      {/* Top glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1/3 h-px bg-linear-to-r from-transparent via-primary/40 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="py-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">

          {/* Brand column */}
          <div className="lg:col-span-2 flex flex-col gap-5">
            <button
              onClick={() => scrollTo("#home")}
              className="w-fit"
              aria-label="Back to top"
            >
              <img
                src="/new-logo.png"
                alt={`${siteConfig.name} Logo`}
                className="h-10 sm:h-14 lg:h-28 w-auto object-contain"
              />
            </button>

            <p className="text-text-muted text-sm leading-relaxed max-w-xs">
              An industry-led internship and mentorship platform helping students
              bridge the gap between university education and the software
              industry.
            </p>

            {/* Contact */}
            <div className="flex flex-col gap-2">
              <a
                href={`mailto:${siteConfig.contact.email}`}
                className="flex items-center gap-2 text-text-muted hover:text-text-main text-sm transition-colors duration-200 w-fit"
              >
                <Mail size={14} className="shrink-0" />
                {siteConfig.contact.email}
              </a>
              <a
                href={`tel:${siteConfig.contact.phone.replace(/\s/g, "")}`}
                className="flex items-center gap-2 text-text-muted hover:text-text-main text-sm transition-colors duration-200 w-fit"
              >
                <Phone size={14} className="shrink-0" />
                {siteConfig.contact.phone}
              </a>
            </div>

            {/* Social icons — only rendered if URL is set */}
            {activeSocials.length > 0 && (
              <div className="flex gap-3">
                {activeSocials.map((s) => (
                  <a
                    key={s.key}
                    href={siteConfig.social[s.key]}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={s.label}
                    className="w-9 h-9 rounded-lg bg-surface border border-border flex items-center justify-center text-text-muted hover:text-text-main hover:border-primary/40 transition-all duration-200"
                  >
                    <s.icon size={15} />
                  </a>
                ))}
              </div>
            )}
          </div>

          {/* Nav column */}
          {navColumns.map((col) => (
            <div key={col.heading}>
              <h4 className="text-text-main font-semibold text-sm mb-4">
                {col.heading}
              </h4>
              <ul className="flex flex-col gap-2.5" role="list">
                {col.links.map((link) => (
                  <li key={link.label}>
                    {link.href.startsWith("#") ? (
                      <button
                        onClick={() => scrollTo(link.href)}
                        className="text-text-muted hover:text-text-main text-sm transition-colors duration-200 text-left"
                      >
                        {link.label}
                      </button>
                    ) : (
                      <Link
                        href={link.href}
                        className="text-text-muted hover:text-text-main text-sm transition-colors duration-200"
                      >
                        {link.label}
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Legal column */}
          <div>
            <h4 className="text-text-main font-semibold text-sm mb-4">Legal</h4>
            <ul className="flex flex-col gap-2.5" role="list">
              <li>
                <Link href="/privacy-policy" className="text-text-muted hover:text-text-main text-sm transition-colors duration-200">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms" className="text-text-muted hover:text-text-main text-sm transition-colors duration-200">
                  Terms and Conditions
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-border py-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-text-faint text-xs">
            © {new Date().getFullYear()} {siteConfig.name}. All rights reserved.
          </p>
          <div className="flex gap-6">
            <Link href="/privacy-policy" className="text-text-faint hover:text-text-muted text-xs transition-colors duration-200">
              Privacy Policy
            </Link>
            <Link href="/terms" className="text-text-faint hover:text-text-muted text-xs transition-colors duration-200">
              Terms and Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
