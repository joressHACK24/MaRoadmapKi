import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { VitePWA } from "vite-plugin-pwa";

export default defineConfig({
  plugins: [
    react(),
    VitePWA({
      registerType: "autoUpdate",
      includeAssets: [],
      manifest: {
        name: "Roadmap AI/ML Engineer",
        short_name: "Roadmap AIML",
        description:
          "Suivi de la roadmap personnelle — synchro multi-appareils (Supabase)",
        theme_color: "#0f172a",
        background_color: "#020617",
        display: "standalone",
        lang: "fr",
        start_url: "/",
      },
    }),
  ],
});
