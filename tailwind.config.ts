import type { Config } from "tailwindcss";
const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: { extend: {
    fontFamily: { sans: ["var(--font-body)"], display: ["var(--font-display)"] },
    colors: { ink: "#101310", paper: "#f5f5ef", lime: "#c5f467", muted: "#858b83" },
    boxShadow: { soft: "0 24px 80px rgba(0,0,0,.12)" }
  }},
  plugins: []
};
export default config;