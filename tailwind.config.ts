import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      /* ================= COLORS ================= */
      colors: {
        background: "rgb(var(--background))",
        foreground: "rgb(var(--foreground))",

        primary: "rgb(var(--primary))",
        accent: "rgb(var(--accent))",

        muted: "rgb(var(--muted))",
        "muted-foreground": "rgb(var(--muted-foreground))",

        destructive: "rgb(var(--destructive))",

        input: "rgb(var(--input))",
        border: "rgb(var(--border))",
      },

      /* ================= RADIUS ================= */
      borderRadius: {
        card: "0.625rem", // 10px
      },

      /* ================= TYPOGRAPHY ================= */
      fontFamily: {
        sans: [
          "Inter",
          "system-ui",
          "-apple-system",
          "sans-serif",
        ],
      },
    },
  },
  plugins: [],
};

export default config;
