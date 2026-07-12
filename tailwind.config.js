/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        cream: "#F6F1E6",
        parchment: "#EFE7D6",
        pine: {
          DEFAULT: "#16342B",
          light: "#22503F",
          dark: "#0E241D",
        },
        terracotta: {
          DEFAULT: "#C1603C",
          light: "#DE8862",
          dark: "#9B4A2C",
        },
        gold: {
          DEFAULT: "#C89B4A",
          light: "#E0C077",
        },
        ink: "#1C2620",
      },
      fontFamily: {
        display: ["Fraunces", "serif"],
        body: ["Inter", "sans-serif"],
        mono: ["JetBrains Mono", "monospace"],
      },
      keyframes: {
        "ink-rise": {
          "0%": { opacity: "0", transform: "translateY(16px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "blob-float": {
          "0%, 100%": { transform: "translate(0, 0) scale(1)" },
          "33%": { transform: "translate(30px, -40px) scale(1.08)" },
          "66%": { transform: "translate(-20px, 25px) scale(0.95)" },
        },
        "seal-stamp": {
          "0%": { opacity: "0", transform: "scale(2.2) rotate(-18deg)" },
          "60%": { opacity: "1", transform: "scale(0.92) rotate(-8deg)" },
          "100%": { opacity: "1", transform: "scale(1) rotate(-8deg)" },
        },
        "pulse-glow": {
          "0%, 100%": { opacity: "1", boxShadow: "0 0 0 0 rgba(200,155,74,0.55)" },
          "50%": { opacity: "0.7", boxShadow: "0 0 0 6px rgba(200,155,74,0)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
        "fade-in": {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        "toast-in": {
          "0%": { opacity: "0", transform: "translateY(-12px) translateX(-50%)" },
          "100%": { opacity: "1", transform: "translateY(0) translateX(-50%)" },
        },
      },
      animation: {
        "ink-rise": "ink-rise 0.7s cubic-bezier(0.16,1,0.3,1) both",
        "blob-float": "blob-float 16s ease-in-out infinite",
        "blob-float-slow": "blob-float 22s ease-in-out infinite",
        "seal-stamp": "seal-stamp 0.5s cubic-bezier(0.34,1.56,0.64,1) both",
        "pulse-glow": "pulse-glow 2.2s ease-in-out infinite",
        shimmer: "shimmer 2.4s linear infinite",
        "fade-in": "fade-in 0.4s ease both",
        "toast-in": "toast-in 0.35s cubic-bezier(0.16,1,0.3,1) both",
      },
      backgroundImage: {
        "shimmer-gradient":
          "linear-gradient(110deg, transparent 40%, rgba(255,255,255,0.35) 50%, transparent 60%)",
      },
    },
  },
  plugins: [],
};
