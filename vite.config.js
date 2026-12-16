import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  plugins: [{ name: 'learnify-api', async configureServer(server) { server.middlewares.use((await import('./backend/local.js')).api); } }, react(), tailwindcss()],
});
