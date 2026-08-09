/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        base: {
          DEFAULT: "#181B32",
          soft: "#20244A",
        },
        panel: {
          DEFAULT: "#242A54",
          light: "#2E3563",
        },
        line: "#3A4180",
        ink: "#F4F2EC",
        muted: "#9BA0C9",
        amber: {
          DEFAULT: "#F5A623",
          soft: "#FFD08A",
        },
        sage: "#7FB77E",
        rust: "#E0725F",
      },
      fontFamily: {
        display: ["'Space Grotesk'", "sans-serif"],
        body: ["'Inter'", "sans-serif"],
        mono: ["'IBM Plex Mono'", "monospace"],
      },
    },
  },
  plugins: [],
}
