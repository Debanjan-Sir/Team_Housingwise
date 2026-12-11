// tailwind.config.cjs
/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
    "./index.html",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#172033",
        secondary: "#64748B",
        accent: "#1E40AF", // deep navy / professional blue
      },
    },
  },
  plugins: [],
};

