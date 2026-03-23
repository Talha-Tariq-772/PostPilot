/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: "class",
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        canvas: "rgb(var(--canvas) / <alpha-value>)",
        panel: "rgb(var(--panel) / <alpha-value>)",
        "panel-elevated": "rgb(var(--panel-elevated) / <alpha-value>)",
        ink: "rgb(var(--ink) / <alpha-value>)",
        muted: "rgb(var(--muted) / <alpha-value>)",
        stroke: "rgb(var(--stroke) / <alpha-value>)",
        accent: "rgb(var(--accent) / <alpha-value>)",
        "accent-soft": "rgb(var(--accent-soft) / <alpha-value>)",
        success: "rgb(var(--success) / <alpha-value>)",
        warning: "rgb(var(--warning) / <alpha-value>)",
        danger: "rgb(var(--danger) / <alpha-value>)",
      },
      fontFamily: {
        sans: ['"Manrope"', "ui-sans-serif", "sans-serif"],
        display: ['"Space Grotesk"', '"Manrope"', "ui-sans-serif", "sans-serif"],
      },
      boxShadow: {
        panel: "0 24px 80px -32px rgba(15, 23, 42, 0.35)",
        soft: "0 18px 45px -28px rgba(14, 165, 233, 0.25)",
      },
      transitionDuration: {
        theme: "220ms",
      },
      transitionTimingFunction: {
        theme: "cubic-bezier(0.22, 1, 0.36, 1)",
      },
      backgroundImage: {
        "dashboard-grid":
          "linear-gradient(to right, rgba(148, 163, 184, 0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(148, 163, 184, 0.08) 1px, transparent 1px)",
      },
    },
  },
  plugins: [],
};
