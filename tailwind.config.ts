import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        forest: {
          DEFAULT: "#244536",
          deep: "#183025",
          soft: "#2d5442",
        },
        ivory: {
          DEFAULT: "#f5ebdd",
          dark: "#ede0ce",
          light: "#faf5ee",
        },
        gold: {
          DEFAULT: "#c49a53",
          light: "#d8b26e",
        },
        terra: {
          DEFAULT: "#b66c53",
          deep: "#9a5641",
        },
        ink: "#212724",
      },
      fontFamily: {
        display: ["var(--font-cormorant)", "Georgia", "serif"],
        heading: ["var(--font-lobster)", "Georgia", "serif"],
        body: ["var(--font-jakarta)", "system-ui", "sans-serif"],
        script: ["var(--font-pinyon)", "cursive"],
      },
    },
  },
  plugins: [],
};

export default config;
