import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          DEFAULT: "#1B84C9",
          dark: "#164E7A",
          light: "#E8F4FD",
        },
        neutral: {
          50: "#F7F9FC",
          100: "#EEF2F7",
          200: "#D9E2EC",
          700: "#4A5568",
          800: "#2D3748",
          900: "#1A202C",
        },
      },
      fontFamily: {
        heading: ["var(--font-montserrat)", "sans-serif"],
        body: ["var(--font-inter)", "sans-serif"],
      },
    },
  },
  plugins: [],
};
export default config;
