import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  // BASE_PATH is set when deploying to a sub-path such as GitHub Pages
  base: process.env.BASE_PATH || "/",
  plugins: [react()],
  server: { port: 3000 },
});
