import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-inter)", "Inter", "sans-serif"],
        display: ["var(--font-jakarta)", "Plus Jakarta Sans", "sans-serif"]
      },
      colors: {
        charcoal: "#101010",
        ink: "#171717",
        mist: "#f4f5f7",
        gold: "#c5a05a",
        blue: "#7da6bf"
      },
      boxShadow: {
        premium: "0 28px 90px rgba(16,16,16,.18)",
        glow: "0 0 70px rgba(197,160,90,.24)"
      }
    }
  },
  plugins: []
};

export default config;
