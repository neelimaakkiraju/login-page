/** @type {import('tailwindcss').Config} */
module.exports = {
  // The theme toggle adds/removes a `dark` class on <html>. Without this, Tailwind follows
  // only the OS setting and the toggle has no effect.
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          50: "#F4F5FF", 100: "#E7E9FF", 200: "#CFD3FE", 300: "#AEB4FB", 400: "#8E94F4",
          500: "#7678E8", 600: "#6260D3", 700: "#514EB2", 800: "#43418F", 900: "#383772", 950: "#0B2A2F",
        },
        accent: {
          50: "#FDF4FB", 100: "#FAE6F6", 200: "#F4CEEC", 300: "#ECAADD", 400: "#E087CB",
          500: "#CF6BB6", 600: "#B5539B", 700: "#933F7E",
        },
        ink: { DEFAULT: "#161A22", 900: "#0F1218", 800: "#13232A", 700: "#1C333B" },
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
        display: ['"Plus Jakarta Sans"', "Inter", "system-ui", "sans-serif"],
      },
      keyframes: {
        "fade-up": { "0%": { opacity: 0, transform: "translateY(14px)" }, "100%": { opacity: 1, transform: "none" } },
        float: { "0%,100%": { transform: "translateY(0)" }, "50%": { transform: "translateY(-12px)" } },
        spin_slow: { "100%": { transform: "rotate(360deg)" } },
        drift: { "100%": { transform: "translate(40px, 30px) scale(1.12)" } },
      },
      animation: {
        "fade-up": "fade-up .6s cubic-bezier(.2,.7,.2,1) both",
        float: "float 6s ease-in-out infinite",
        "spin-slow": "spin_slow 40s linear infinite",
        drift: "drift 16s ease-in-out infinite alternate",
      },
    },
  },
  plugins: [],
};
