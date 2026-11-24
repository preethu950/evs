import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        charcoal: {
          DEFAULT: "#15191D",
          50: "#F3F5F7",
          100: "#E3E7EB",
          200: "#C6CED6",
          300: "#9BA8B5",
          400: "#6B7C8E",
          500: "#4D5B6A",
          600: "#38434F",
          700: "#272F38",
          800: "#1C2228",
          900: "#15191D",
          950: "#0F1215",
        },
        offwhite: {
          DEFAULT: "#F7F8F7",
          50: "#FFFFFF",
          100: "#F7F8F7",
          200: "#EFF1F0",
          300: "#E5E9E7",
        },
        electric: {
          DEFAULT: "#16A36A",
          hover: "#138959",
          active: "#0F7049",
          subtle: "#E8F5EF",
          subtleDark: "rgba(22, 163, 106, 0.15)",
        },
        softgrey: {
          DEFAULT: "#E8ECEA",
          border: "#E8ECEA",
          borderDark: "#262E37",
          subtle: "#F2F5F3",
        },
        status: {
          available: "#16A36A",
          pending: "#D97706",
          booked: "#DC2626",
        },
      },
      borderRadius: {
        card: "12px",
        pill: "9999px",
        btn: "8px",
      },
      boxShadow: {
        soft: "0 2px 8px -2px rgba(21, 25, 29, 0.05), 0 4px 16px -4px rgba(21, 25, 29, 0.07)",
        softDark: "0 4px 16px -2px rgba(0, 0, 0, 0.45)",
        floating: "0 12px 32px -8px rgba(21, 25, 29, 0.12)",
        floatingDark: "0 16px 40px -8px rgba(0, 0, 0, 0.65)",
      },
      maxWidth: {
        proseMax: "65ch",
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "-apple-system", "sans-serif"],
        display: ["var(--font-display)", "var(--font-inter)", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};
export default config;
