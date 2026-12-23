import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          "react-vendor": ["react", "react-dom", "react-router-dom"],
          "state-vendor": ["@reduxjs/toolkit", "react-redux", "axios"],
          "charts-vendor": ["recharts"],
          "motion-vendor": ["framer-motion"],
          "icons-vendor": ["react-icons"],
        },
      },
    },
  },
});
