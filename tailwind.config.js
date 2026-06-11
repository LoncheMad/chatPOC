/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
        background: "rgb(var(--background) / <alpha-value>)",
        card: "rgb(var(--card) / <alpha-value>)",
        foreground: "rgb(var(--foreground) / <alpha-value>)",
        muted: {
          DEFAULT: "rgb(var(--muted) / <alpha-value>)",
          foreground: "rgb(var(--muted-foreground) / <alpha-value>)",
        },
        border: "rgb(var(--border) / <alpha-value>)",
        primary: {
          DEFAULT: "rgb(var(--primary) / <alpha-value>)",
          foreground: "rgb(var(--primary-foreground) / <alpha-value>)",
        },
        secondary: {
          DEFAULT: "rgb(var(--secondary) / <alpha-value>)",
          foreground: "rgb(var(--secondary-foreground) / <alpha-value>)",
        },
        accent: {
          DEFAULT: "rgb(var(--accent) / <alpha-value>)",
          foreground: "rgb(var(--accent-foreground) / <alpha-value>)",
        },
        destructive: {
          DEFAULT: "rgb(var(--destructive) / <alpha-value>)",
          foreground: "rgb(var(--destructive-foreground) / <alpha-value>)",
        },
        success: {
          DEFAULT: "rgb(var(--success) / <alpha-value>)",
          muted: "rgb(var(--success-muted) / <alpha-value>)",
        },
        // Raw brand palette from takiregnskap.no for one-off needs
        taki: {
          black: "#160e02",
          brown: "#625848",
          orange: "#ffc675",
          white: "#fffcfc",
          "off-white": "#fcfaf8",
          "beige-pure": "#f5e3cc",
          "beige-bright": "#f0e6e0",
          "beige-mid": "#e4d5c8",
          "bg-grey": "#f6f1ee",
          "card-grey": "#f9f7f6",
          "dark-grey": "#847b74",
          "mid-grey": "#d9d9d9",
          "dirt-blue": "#aac8ce",
          "bright-blue": "#bfdde3",
          "sprout-green": "#cae7a6",
          yellow: "#eae472",
          red: "#b84040",
        },
      },
    },
  },
  plugins: [],
};
