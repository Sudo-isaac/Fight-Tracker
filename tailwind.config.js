/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        bg: "#0A0B0D",
        surface: "#15171B",
        surface2: "#1D2025",
        line: "#2A2D33",
        red: "#E8342A",
        gold: "#E8A93B",
        ink: "#F2F1ED",
        muted: "#8B8F98",
      },
      fontFamily: {
        display: ["Oswald", "sans-serif"],
        body: ["Inter", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};
