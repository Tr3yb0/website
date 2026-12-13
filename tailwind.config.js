import typography from "@tailwindcss/typography";
import plugin from "tailwindcss/plugin";

export default {
  theme: {
    extend: {
      colors: {
        forest: {
          100: "#DEE8E1",
          300: "#ABC6B7",
          400: "#83A994",
          600: "#1C4D3B",
          700: "#143B2E",
          800: "#20362C",
          900: "#122019",
          950: "#080F0C",
        },
      },
      fontFamily: {
        display: ['"Fraunces"', "Georgia", "serif"],
        sans: ['"Plus Jakarta Sans"', "system-ui", "sans-serif"],
        mono: ['"IBM Plex Mono"', "ui-monospace", "monospace"],
      },
    },
  },
  plugins: [
    typography,
    plugin(function ({ addBase, theme }) {
      addBase({
        b: { fontWeight: theme("fontWeight.semibold") },
      });
    }),
  ],
};
