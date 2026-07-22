"use client";

import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { siteConfig } from "@/config/site";

const navLinks = [
  { label: "Home",            href: "#home" },
  { label: "Internships",     href: "#internship-categories" },
  { label: "How It Works",    href: "#how-it-works" },
  { label: "Why TechnerLab", href: "#why-technerlab" },
  { label: "Contact",         href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled]     = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();
  const router   = useRouter();
  const isHome   = pathname === "/";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleNavClick = (href: string) => {
    setMobileOpen(false);

    if (isHome) {
      // Already on homepage — scroll directly
      if (href === "#home") {
        window.scrollTo({ top: 0, behavior: "smooth" });
      } else {
        const el = document.querySelector(href);
        if (el) el.scrollIntoView({ behavior: "smooth" });
      }
    } else {
      // On another page — navigate to homepage with the hash
      router.push(`/${href}`);
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-surface/90 backdrop-blur-md border-b border-border shadow-lg shadow-black/20"
          : "bg-transparent"
      }`}
    >
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 lg:h-28 flex items-center justify-between">
        {/* Logo */}
        <button
          onClick={() => handleNavClick("#home")}
          className="flex items-center shrink-0"
          aria-label="Go to homepage"
        >
          <img
            src="/new-logo.png"
            alt={`${siteConfig.name} Logo`}
            className="h-10 sm:h-14 lg:h-28 w-auto object-contain"
          />
        </button>

        {/* Desktop nav links */}
        <ul className="hidden md:flex items-center gap-7" role="list">
          {navLinks.map((link) => (
            <li key={link.href}>
              <button
                onClick={() => handleNavClick(link.href)}
                className="text-text-muted hover:text-text-main text-sm font-medium transition-colors duration-200 hover:text-primary-light"
              >
                {link.label}
              </button>
            </li>
          ))}
        </ul>

        {/* Desktop CTA */}
        <div className="hidden md:flex items-center">
          <Link
            href="/apply"
            className="bg-primary hover:bg-primary-hover text-white text-sm font-semibold px-5 py-2.5 rounded-lg transition-all duration-200 hover:shadow-lg hover:shadow-primary/30 active:scale-95"
          >
            Apply for an Internship
          </Link>
        </div>

        {/* Mobile hamburger */}
        <button
          className="md:hidden text-text-muted hover:text-text-main transition-colors p-2.5 min-w-11 min-h-11 flex items-center justify-center"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label="Toggle menu"
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {/* Mobile drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            key="drawer"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18 }}
            className="md:hidden bg-surface border-b border-border"
          >
            <ul className="flex flex-col px-4 py-4 gap-1" role="list">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <button
                    onClick={() => handleNavClick(link.href)}
                    className="w-full text-left text-text-muted hover:text-text-main hover:bg-surface-2 px-4 py-3 rounded-lg text-sm font-medium transition-colors duration-200"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
              <li className="mt-2">
                <Link
                  href="/apply"
                  onClick={() => setMobileOpen(false)}
                  className="block text-center w-full bg-primary hover:bg-primary-hover text-white text-sm font-semibold px-4 py-3 rounded-lg transition-all duration-200"
                >
                  Apply for an Internship
                </Link>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
