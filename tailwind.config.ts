import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Backgrounds
        base:        "#0A0E1A",
        surface:     "#111827",
        "surface-2": "#1A2235",
        "surface-3": "#0D1117",
        // Borders
        border:         "#1E293B",
        "border-strong":"#2C3344",
        // Brand accent (violet — preserved)
        primary:          "#7C3AED",
        "primary-hover":  "#6D28D9",
        "primary-light":  "#A855F7",
        // Secondary accent (cyan — preserved)
        highlight:        "#06B6D4",
        "highlight-light":"#22D3EE",
        // Category accents
        "cat-a":  "#F59E0B",
        "cat-b":  "#6366F1",
        "cat-c":  "#10B981",
        // Track accents
        "track-fullstack": "#6366F1",
        "track-devops":    "#06B6D4",
        // Text
        "text-main":      "#F8FAFC",
        "text-secondary": "#CBD5E1",
        "text-muted":     "#94A3B8",
        "text-faint":     "#64748B",
        // Semantic
        success: "#10B981",
        error:   "#F87171",
        warning: "#F59E0B",
      },
      fontFamily: {
        sans: ["var(--font-inter)"],
        mono: ["var(--font-jetbrains)"],
      },
    },
  },
  plugins: [],
};

export default config;
