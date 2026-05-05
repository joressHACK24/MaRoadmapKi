/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: [
          "DM Sans",
          "system-ui",
          "-apple-system",
          "Segoe UI",
          "sans-serif",
        ],
      },
      colors: {
        ink: {
          950: "#020617",
          900: "#0f172a",
          800: "#1e293b",
        },
        accent: {
          DEFAULT: "#38bdf8",
          dim: "#0284c7",
        },
      },
    },
  },
  plugins: [],
};
