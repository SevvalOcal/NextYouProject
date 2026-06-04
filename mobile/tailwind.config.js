/** @type {import('tailwindcss').Config} */
module.exports = {
  // Scans app and components directories for Tailwind styles
  content: ["./app/**/*.{js,jsx,ts,tsx}", "./components/**/*.{js,jsx,ts,tsx}"],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
        bgApp: "#07080d",
        primary: "#6366f1",
        primaryHover: "#4f46e5",
        secondary: "#06b6d4",
        accent: "#ec4899",
        success: "#10b981",
        warning: "#f59e0b",
        danger: "#f43f5e",
        textPrimary: "#f8fafc",
        textSecondary: "#94a3b8",
        panelBg: "rgba(15, 17, 28, 0.65)",
        panelBorder: "rgba(255, 255, 255, 0.08)"
      }
    },
  },
  plugins: [],
}
