/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./pages/**/*.{js,jsx}",
    "./components/**/*.{js,jsx}",
    "./app/**/*.{js,jsx}",
    "./src/**/*.{js,jsx}",
  ],
  theme: {
    container: {
      center: true,
      padding: "2rem",
      screens: {
        "2xl": "1400px",
      },
    },
    extend: {
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', "sans-serif"],
        display: ['"Poppins"', "sans-serif"],
      },
      colors: {
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        // New Wonderkind Palette
        wk: {
          red: "#ff8f98",
          darkRed: "#DF7395",
          gold: "#DDF14A",
          orange: "#6ec858",
          lightOrange: "#962657",
          white: "#FFFEFE",
          textgelap: "#5C3A49",

          pink: "#DF7395",
          pinkDark: "#D86A8C",
          magenta: "#A84E6B",
          plum: "#7C4B5E",
          lime: "#DDF14A",
          limeHover: "#D3E838",
          timerYellow: "#F2EA55",
          sky: "#E6F0F8",
          cream: "#F6F5F0",
          lavender: "#EFEAF4",
          charcoal: "#4A4A4A",
          muted: "#666666",
        },
        primary: {
          DEFAULT: "#A32929", // Default to Red
          foreground: "#FFFEFE",
        },
        secondary: {
          DEFAULT: "#E4C02A", // Default to Gold
          foreground: "#5D1313",
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive))",
          foreground: "hsl(var(--destructive-foreground))",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        accent: {
          DEFAULT: "#FFCC90", // Light Orange
          foreground: "#5D1313",
        },
        popover: {
          DEFAULT: "hsl(var(--popover))",
          foreground: "hsl(var(--popover-foreground))",
        },
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
      keyframes: {
        "accordion-down": {
          from: { height: 0 },
          to: { height: "var(--radix-accordion-content-height)" },
        },
        "accordion-up": {
          from: { height: "var(--radix-accordion-content-height)" },
          to: { height: 0 },
        },
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
};
