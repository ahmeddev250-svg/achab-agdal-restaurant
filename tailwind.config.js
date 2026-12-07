/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          red: "var(--brand-red)",
          "red-hover": "var(--brand-red-hover)",
          burgundy: "var(--brand-burgundy)",
          "burgundy-dark": "var(--brand-burgundy-dark)",
          yellow: "var(--brand-yellow)",
        },
        surface: {
          main: "var(--bg-main)",
          subtle: "var(--bg-subtle)",
          dark: "var(--bg-dark)",
        },
        ink: {
          main: "var(--text-main)",
          muted: "var(--text-muted)",
        },
      },
      fontFamily: {
        display: ["Oswald", "Cairo", "sans-serif"],
        sans: ["DM Sans", "Cairo", "sans-serif"],
      },
    },
  },
  plugins: [],
};
