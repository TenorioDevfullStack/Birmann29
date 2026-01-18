/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        display: ["var(--font-display)"],
        body: ["var(--font-body)"]
      },
      colors: {
        ink: "#0b1218",
        panel: "#111a24",
        panelStrong: "#152232",
        muted: "#9fb0c2",
        accent: "#f59f0b",
        accentSoft: "#fbd38d",
        teal: "#2dd4bf"
      },
      boxShadow: {
        glow: "0 0 40px rgba(45, 212, 191, 0.15)",
        deep: "0 20px 60px rgba(0, 0, 0, 0.45)"
      }
    }
  },
  plugins: []
};
