/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: "#FFD700", // dark yellow
        dark: "#0d0d0d", // black shade  all for styling
        light: "#1a1a1a", // dark gray for contrast
      },
    },
  },
  plugins: [],
};
