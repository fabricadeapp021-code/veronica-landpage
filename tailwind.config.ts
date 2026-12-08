import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./components/**/*.{ts,tsx}", "./app/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: { DEFAULT: "#101c36", soft: "#4a566e" },
        paper: "#f3f6fa",
        line: "#d5dde8",
        // Cor da marca: azul da flor verônica, sempre sólido (sem degradê).
        brand: { 50: "#e9effd", 600: "#2148c0", 700: "#18379a" },
        sun: "#ffd54a",
        // Verde só para o que é WhatsApp.
        wa: { bubble: "#d9fdd3", bg: "#efeae2", dark: "#0b6b53" },
      },
      fontFamily: { sans: ["var(--font-sans)", "system-ui", "sans-serif"] },
    },
  },
  plugins: [],
};

export default config;
