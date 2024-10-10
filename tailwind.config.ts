import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50: "#f0f5ff",
          100: "#e0ebff",
          200: "#b8d4fe",
          300: "#85b5fd",
          400: "#508efa",
          500: "#2563eb",
          600: "#1a4fd0",
          700: "#1640a9",
          800: "#17378a",
          900: "#183272",
        },
        accent: {
          50: "#fdf4f0",
          100: "#fce8de",
          200: "#f9cdbb",
          300: "#f5a98d",
          400: "#f07c54",
          500: "#ea580c",
          600: "#d44d08",
          700: "#af3f0a",
          800: "#8c3410",
          900: "#732d12",
        },
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};

export default config;
