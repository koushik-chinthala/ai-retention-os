import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: {
          DEFAULT: "#0B1220",
          soft: "#121A2B",
          line: "#1E2A41",
        },
        paper: "#F7F8FB",
        signal: {
          DEFAULT: "#3454FF",
          soft: "#5F79FF",
          dim: "#1C2B70",
        },
        risk: {
          DEFAULT: "#FF6B4A",
          soft: "#FF8F73",
          dim: "#5A2A1F",
        },
        safe: {
          DEFAULT: "#22C58B",
          dim: "#123A2C",
        },
        slate: {
          50: "#F5F6F8",
          100: "#E8EBF0",
          200: "#CBD1DC",
          300: "#9AA3B5",
          400: "#717D93",
          500: "#525D73",
          600: "#3C4658",
          700: "#2A3242",
          800: "#1B2131",
          900: "#0F1420",
        },
      },
      fontFamily: {
        display: ["var(--font-display)", "system-ui", "sans-serif"],
        body: ["var(--font-body)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "monospace"],
      },
      borderRadius: {
        xl: "1rem",
        "2xl": "1.25rem",
        "3xl": "1.75rem",
      },
      boxShadow: {
        card: "0 1px 2px rgba(11,18,32,0.06), 0 8px 24px -12px rgba(11,18,32,0.18)",
        "card-hover": "0 4px 10px rgba(11,18,32,0.08), 0 16px 40px -12px rgba(11,18,32,0.24)",
      },
      backgroundImage: {
        "ink-gradient": "radial-gradient(120% 120% at 100% 0%, #17233B 0%, #0B1220 60%)",
        "signal-gradient": "linear-gradient(135deg, #3454FF 0%, #7C5CFF 100%)",
      },
      keyframes: {
        "pulse-slow": {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0.5" },
        },
        rise: {
          "0%": { opacity: "0", transform: "translateY(8px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
      animation: {
        "pulse-slow": "pulse-slow 2.4s ease-in-out infinite",
        rise: "rise 0.5s ease-out both",
      },
    },
  },
  plugins: [],
};

export default config;
