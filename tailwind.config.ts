import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "#f8fafc",
        foreground: "#0f172a",
        card: "#ffffff",
        accent: "#0f766e",
        accentSoft: "#ccfbf1",
        border: "#dbe4ea",
        muted: "#64748b",
      },
      boxShadow: {
        soft: "0 18px 45px -24px rgba(15, 23, 42, 0.28)",
      },
      backgroundImage: {
        glow: "radial-gradient(circle at top, rgba(20, 184, 166, 0.16), transparent 34%), linear-gradient(180deg, #f8fafc 0%, #eef6f4 100%)",
      },
      borderRadius: {
        xl2: "1.5rem",
      },
    },
  },
  plugins: [],
};

export default config;
