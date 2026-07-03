import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          blue: "#0072E3",
          yellow: "#FFB200",
          orange: "#FF6102",
          green: "#02AA3C",
          purple: "#AB54F7",
          black: "#111111",
          cream: "#F8F4EA",
          white: "#FFFFFF",
        },
      },
      fontFamily: {
        display: ["Recoleta", "Cooper Black", "Georgia", "serif"],
        sans: ["Inter", "Aeonik", "Helvetica Neue", "Arial", "sans-serif"],
      },
      boxShadow: {
        unit: "0 18px 48px rgba(17, 17, 17, 0.16)",
      },
      borderRadius: {
        unit: "1.75rem",
      },
    },
  },
  plugins: [],
};

export default config;
