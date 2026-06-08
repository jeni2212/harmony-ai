/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Deep cosmic dark palette
        void: {
          950: "#02020a",
          900: "#06060f",
          800: "#0c0c1a",
          700: "#111125",
        },
        aurora: {
          50:  "#f0f9ff",
          100: "#e0f3ff",
          200: "#bae8ff",
          300: "#7dd8fd",
          400: "#38c0fa",
          500: "#0ea6e9",
          600: "#0286c7",
          700: "#036ba1",
          800: "#075b84",
          900: "#0c4c6e",
        },
        neon: {
          cyan:    "#00ffe1",
          purple:  "#a855f7",
          pink:    "#ec4899",
          gold:    "#f59e0b",
        },
      },
      fontFamily: {
        display: ["'Syne'", "sans-serif"],
        body:    ["'DM Sans'", "sans-serif"],
        mono:    ["'JetBrains Mono'", "monospace"],
      },
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
        "mesh-dark":
          "radial-gradient(at 27% 37%, hsla(215,98%,61%,0.08) 0px, transparent 50%), radial-gradient(at 97% 21%, hsla(280,98%,72%,0.08) 0px, transparent 50%), radial-gradient(at 52% 99%, hsla(168,98%,62%,0.06) 0px, transparent 50%)",
      },
      animation: {
        "pulse-slow":    "pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite",
        "spin-slow":     "spin 8s linear infinite",
        "float":         "float 6s ease-in-out infinite",
        "glow":          "glow 3s ease-in-out infinite alternate",
        "waveform":      "waveform 1.2s ease-in-out infinite",
        "slide-up":      "slideUp 0.5s ease-out",
        "fade-in":       "fadeIn 0.4s ease-out",
        "shimmer":       "shimmer 2s linear infinite",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%":       { transform: "translateY(-12px)" },
        },
        glow: {
          "0%":   { boxShadow: "0 0 20px rgba(0,255,225,0.2)" },
          "100%": { boxShadow: "0 0 40px rgba(0,255,225,0.5), 0 0 80px rgba(168,85,247,0.2)" },
        },
        waveform: {
          "0%, 100%": { transform: "scaleY(0.3)" },
          "50%":       { transform: "scaleY(1)" },
        },
        slideUp: {
          "0%":   { opacity: "0", transform: "translateY(20px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        fadeIn: {
          "0%":   { opacity: "0" },
          "100%": { opacity: "1" },
        },
        shimmer: {
          "0%":   { backgroundPosition: "-1000px 0" },
          "100%": { backgroundPosition: "1000px 0" },
        },
      },
      backdropBlur: {
        xs: "2px",
      },
    },
  },
  plugins: [],
};
