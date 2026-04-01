import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        serif: ["Playfair Display", "serif"],
        display: ["Bebas Neue", "sans-serif"],
        sans: ["IBM Plex Mono", "monospace"],
      },
      colors: {
        bg: "#F2ECD9",
        paper: "#EDE4CC",
        ink: "#1C1410",
        brown: "#5C3D1E",
        rust: "#B5451B",
        gold: "#C9993A",
        muted: "#8C7355",
        border: "#C4AD88",
      },
    },
  },
  plugins: [],
};

export default config;
