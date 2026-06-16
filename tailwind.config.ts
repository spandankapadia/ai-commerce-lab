import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        ink: "#111214",
        ivory: "#f7f3ea",
        moss: "#556b4f",
        brass: "#b58d4e",
        clay: "#b9654a",
        ocean: "#255b6a"
      },
      boxShadow: {
        soft: "0 24px 80px rgba(17, 18, 20, 0.12)"
      }
    }
  },
  plugins: []
};

export default config;
