import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./sections/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        obsidian: "#07080D",
        electric: "#5865FF",
        neon: "#A855F7",
        cyan: "#00E5FF",
        softgrey: "#A1A1AA",
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        display: ["var(--font-space)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "monospace"],
      },
      backgroundImage: {
        "cyber-grid":
          "linear-gradient(to right, rgba(88, 101, 255, 0.07) 1px, transparent 1px), linear-gradient(to bottom, rgba(88, 101, 255, 0.07) 1px, transparent 1px)",
      },
    },
  },
  plugins: [],
};

export default config;

