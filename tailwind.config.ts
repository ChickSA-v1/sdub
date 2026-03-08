import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Design tokens extracted from screenshot
        primary: {
          DEFAULT: "#6B2D2E",
          dark: "#5C1A1B",
          light: "#8B4A4B",
        },
        cream: {
          DEFAULT: "#FAF7F2",
          dark: "#F0EBE3",
        },
        surface: {
          DEFAULT: "#FFFFFF",
          muted: "#F5F1EB",
        },
      },
      fontFamily: {
        zain: ["Zain", "sans-serif"],
      },
      fontSize: {
        "hero-title": ["3rem", { lineHeight: "1.3", fontWeight: "800" }],
        "hero-title-md": ["2.25rem", { lineHeight: "1.3", fontWeight: "800" }],
        "section-title": ["2rem", { lineHeight: "1.4", fontWeight: "700" }],
        "section-title-md": ["1.5rem", { lineHeight: "1.4", fontWeight: "700" }],
      },
      borderRadius: {
        card: "1.25rem",
        btn: "0.625rem",
      },
      boxShadow: {
        card: "0 8px 32px rgba(0, 0, 0, 0.12)",
        "card-hover": "0 12px 40px rgba(0, 0, 0, 0.18)",
        nav: "0 2px 12px rgba(0, 0, 0, 0.06)",
      },
      spacing: {
        "18": "4.5rem",
        "22": "5.5rem",
      },
    },
  },
  plugins: [],
};

export default config;
