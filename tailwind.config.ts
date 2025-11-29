import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{js,ts,jsx,tsx}", "./components/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        midnight: {
          900: "#020307",
          700: "#0b1120",
          500: "#1d2939"
        },
        accent: "#4f46e5"
      },
      backgroundImage: {
        "gradient-radial":
          "radial-gradient(circle at 20% 20%, rgba(79,70,229,0.2), transparent 60%)"
      }
    }
  },
  plugins: []
};

export default config;
