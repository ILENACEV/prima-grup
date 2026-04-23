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
        primary: {
          50: "#f0f9f0",
          100: "#dcf0dc",
          200: "#bae3ba",
          300: "#8ed28e",
          400: "#5ab85a",
          500: "#34a034",
          600: "#298229",
          700: "#1f631f",
          800: "#164a16",
          900: "#0f380f",
          950: "#082a08",
        },
        earth: {
          50: "#fdf8f3",
          100: "#faefe0",
          200: "#f4ddbf",
          300: "#ecc691",
          400: "#e3a655",
          500: "#d98a22",
          600: "#c4731a",
          700: "#a25a15",
          800: "#834713",
          900: "#6b3a10",
          950: "#4d2a0b",
        },
      },
      fontFamily: {
        display: ["var(--font-display)", "serif"],
        body: ["var(--font-body)", "sans-serif"],
      },
      animation: {
        "fade-up": "fadeUp 0.6s ease-out forwards",
        "fade-in": "fadeIn 0.4s ease-out forwards",
        "slide-right": "slideRight 0.5s ease-out forwards",
        "shake": "shake 0.5s cubic-bezier(.36,.07,.19,.97) both",
        "float": "float 6s ease-in-out infinite",
      },
      boxShadow: {
        premium: "0 20px 50px -12px rgba(0, 0, 0, 0.15)",
        card: "0 4px 20px -4px rgba(0, 0, 0, 0.08)",
        "card-hover": "0 20px 40px -12px rgba(0, 0, 0, 0.15)",
      },
      keyframes: {
        shake: {
          "10%, 90%": { transform: "translate3d(-1px, 0, 0)" },
          "20%, 80%": { transform: "translate3d(2px, 0, 0)" },
          "30%, 50%, 70%": { transform: "translate3d(-4px, 0, 0)" },
          "40%, 60%": { transform: "translate3d(4px, 0, 0)" },
        },
        fadeUp: {
          "0%": { opacity: "0", transform: "translateY(24px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        slideRight: {
          "0%": { opacity: "0", transform: "translateX(-20px)" },
          "100%": { opacity: "1", transform: "translateX(0)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-10px)" },
        },
      },
    },
  },
  plugins: [],
};
export default config;
