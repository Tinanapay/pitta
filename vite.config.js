import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { VitePWA } from "vite-plugin-pwa";

export default defineConfig({
  plugins: [
    react(),

    VitePWA({
      registerType: "autoUpdate",

      manifest: {
        name: "PTracker",
        short_name: "Pitta",

        description: "MY cycle tracking app",

        theme_color: "#d7eca2",

        background_color: "#5d0b2c",

        display: "standalone",

        icons: [
          {
            src: "pittta.png",
            sizes: "192x192",
            type: "image/png",
          },
          {
            src: "pittta.png",
            sizes: "512x512",
            type: "image/png",
          },
        ],
      },
    }),
  ],
});