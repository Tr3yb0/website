import typography from "@tailwindcss/typography";
import plugin from "tailwindcss/plugin";

export default {
  theme: {
    extend: {
      colors: {
        forest: {
          100: "#D5EFDF",
          300: "#9CDBB2",
          400: "#6BC18C",
          600: "#237345",
          700: "#195B36",
          950: "#0C291B",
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
