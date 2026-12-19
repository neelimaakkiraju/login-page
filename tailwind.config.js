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
          50: "#EFFAFB", 100: "#D7F2F4", 200: "#AFE4E8", 300: "#7FD1D7", 400: "#4DBAC3",
          500: "#2AA3AE", 600: "#1F8A95", 700: "#1A6F78", 800: "#195A62", 900: "#174A51", 950: "#0B2A2F",
        },
        accent: {
          50: "#F2F5FE", 100: "#E2E9FC", 200: "#C8D5F9", 300: "#A1B8F3", 400: "#7A97EA",
          500: "#5D7BDE", 600: "#4B62CF", 700: "#3F50B3",
        },
        ink: { DEFAULT: "#0F1E24", 900: "#0A1519", 800: "#13232A", 700: "#1C333B" },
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
