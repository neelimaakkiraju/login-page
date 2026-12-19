/** @type {import('tailwindcss').Config} */
module.exports = {
  // The theme toggle adds/removes a `dark` class on <html>. Without this, Tailwind follows
  // only the OS setting and the toggle has no effect.
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: { extend: {} },
  plugins: [],
};
