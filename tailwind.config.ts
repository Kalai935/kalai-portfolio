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
        background: "#070708",
        surface: "#0e0e11",
        elevated: "#15151a",
        foreground: "#f2efe9",
        muted: "#8b8b93",
        primary: {
          DEFAULT: "#e2b96f", // champagne gold
          soft: "#d4a85c",
          dim: "rgba(226, 185, 111, 0.14)",
          glow: "rgba(226, 185, 111, 0.35)",
        },
        glass: {
          DEFAULT: "rgba(255, 255, 255, 0.04)",
          border: "rgba(255, 255, 255, 0.08)",
        },
      },
      fontFamily: {
        sans: ["var(--font-grotesk)"],
        display: ["var(--font-serif)"],
        mono: ["var(--font-mono)"],
      },
      transitionTimingFunction: {
        luxe: "cubic-bezier(0.16, 1, 0.3, 1)",
      },
      animation: {
        marquee: "marquee 40s linear infinite",
        "marquee-reverse": "marqueeReverse 40s linear infinite",
        "spin-slow": "spin 14s linear infinite",
        float: "float 7s ease-in-out infinite",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-16px)" },
        },
      },
    },
  },
  plugins: [],
};
export default config;
