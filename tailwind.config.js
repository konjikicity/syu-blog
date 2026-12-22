/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./components/**/*.tsx", "./pages/**/*.tsx"],
  theme: {
    extend: {
      colors: {
        bg: { DEFAULT: "#DDE7F3", subtle: "#EEF3FA", muted: "#CBD9EA" },
        fg: { DEFAULT: "#1C2B45", muted: "#52627D", inverse: "#FFFFFF" },
        border: { DEFAULT: "#CBD7E8", strong: "#A9BCD6" },
        brand: { DEFAULT: "#35588F", hover: "#27447A" },
        select: "#FFF3C4",
        kind: { tech: "#35588F", diary: "#2F7A4D", external: "#A8501A" },
      },
      fontFamily: {
        sans: ["var(--font-ui)", "sans-serif"],
      },
    },
  },
  plugins: [],
};
