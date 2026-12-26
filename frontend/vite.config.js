import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";
// Tailwind v4 Vite plugin import kiya
import tailwindcss from "@tailwindcss/vite";

// https://vite.dev/config/
export default defineConfig({
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: { extend: {} },
  plugins: [],
  plugins: [react(), tailwindcss()],
});
