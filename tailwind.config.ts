import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./data/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        surface: "#FAFAFA",
        ink: "#101828",
        muted: "#667085",
        line: "rgba(15, 23, 42, 0.1)",
        glass: "rgba(255, 255, 255, 0.72)",
        indigo: {
          accent: "#4F46E5",
        },
      },
      boxShadow: {
        glass: "0 20px 60px rgba(15, 23, 42, 0.10)",
        lift: "0 24px 80px rgba(79, 70, 229, 0.16)",
        soft: "0 12px 40px rgba(15, 23, 42, 0.08)",
      },
      keyframes: {
        mesh: {
          "0%, 100%": { transform: "translate3d(0, 0, 0) scale(1)" },
          "50%": { transform: "translate3d(-2%, 1%, 0) scale(1.03)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-14px)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "0% 50%" },
          "100%": { backgroundPosition: "200% 50%" },
        },
        particle: {
          "0%, 100%": { opacity: "0.25", transform: "translateY(0)" },
          "50%": { opacity: "0.55", transform: "translateY(-18px)" },
        },
      },
      animation: {
        mesh: "mesh 16s ease-in-out infinite",
        float: "float 7s ease-in-out infinite",
        shimmer: "shimmer 5s linear infinite",
        particle: "particle 8s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;
