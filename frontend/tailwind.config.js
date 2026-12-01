/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        obsidian: "#020617",
        cyanGlow: "#22D3EE",
        violetAccent: "#A78BFA",
      },
    },
  },
  plugins: [],
};
