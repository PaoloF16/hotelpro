/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          950: "#0A1020",
          900: "#0E162B",
          800: "#14203B",
          700: "#1D2C4F",
        },
        tealdeep: {
          950: "#0D1E26",
          900: "#122731",
          800: "#193542",
        },
        cream: "#FDFCF7",
        brand: {
          indigo: "#5856E8",
          indigoHover: "#4644D6",
          sky: "#7C8BFF",
        },
      },
      fontFamily: {
        display: ['"Bebas Neue"', "sans-serif"],
        sans: ['"Plus Jakarta Sans"', "system-ui", "sans-serif"],
        mono: ['"JetBrains Mono"', "monospace"],
      },
      keyframes: {
        fadeUp: {
          "0%": { opacity: "0", transform: "translateY(18px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        floatSlow: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-6px)" },
        },
      },
      animation: {
        fadeUp: "fadeUp 0.65s cubic-bezier(0.22, 1, 0.36, 1) forwards",
        fadeIn: "fadeIn 0.45s ease-out forwards",
        floatSlow: "floatSlow 5s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};
