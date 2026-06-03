/**
 * tailwind.config.ts
 *
 * NOTE: This project uses Tailwind CSS v4, which configures themes via CSS
 * `@theme` blocks in globals.css rather than this JS config file.
 * This file is retained for tooling compatibility (IDE auto-complete, etc.).
 * All actual theme customisation lives in app/globals.css.
 */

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
        background: "#0A0A0A",
        secondary: "#111111",
        gold: {
          DEFAULT: "#D4AF37",
          light: "#E8CC6B",
          dark: "#B8962E",
        },
        muted: "#A1A1AA",
      },
      fontFamily: {
        playfair: ["Playfair Display", "Georgia", "serif"],
        inter: ["Inter", "system-ui", "sans-serif"],
      },
      animation: {
        shimmer: "shimmer 2.5s linear infinite",
        "fade-up": "fadeUp 0.6s ease-out forwards",
        "fade-in": "fadeIn 0.5s ease-out forwards",
        "slide-in-right": "slideInRight 0.5s ease-out forwards",
        "gold-pulse": "goldPulse 2s ease-in-out infinite",
      },
      keyframes: {
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
        fadeUp: {
          "0%": { opacity: "0", transform: "translateY(24px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        slideInRight: {
          "0%": { opacity: "0", transform: "translateX(24px)" },
          "100%": { opacity: "1", transform: "translateX(0)" },
        },
        goldPulse: {
          "0%, 100%": { boxShadow: "0 0 8px 2px rgba(212,175,55,0.3)" },
          "50%": { boxShadow: "0 0 20px 6px rgba(212,175,55,0.6)" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
