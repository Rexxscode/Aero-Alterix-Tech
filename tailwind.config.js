/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  darkMode: "class",
  theme: {
    extend: {
      keyframes: {
        fadeSlide: {
          "0%": { opacity: 0, transform: "translateY(5px)" },
          "100%": { opacity: 1, transform: "translateY(0)" },
        },
        fadeIn: {
          "0%": { opacity: 0 },
          "100%": { opacity: 1 },
        },
        slideDown: {
          "0%": { opacity: 0, maxHeight: "0" },
          "100%": { opacity: 1, maxHeight: "500px" },
        },
      },
      animation: {
        fadeSlide: "fadeSlide .25s ease-out",
        fadeIn: "fadeIn .25s ease-out",
        slideDown: "slideDown .3s ease-out forwards",
      },
    },
  },
  plugins: [],
};
