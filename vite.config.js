
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";
import { visualizer } from "rollup-plugin-visualizer";

export default defineConfig({
  plugins: [
    react(),
    visualizer({
      open: true,
      filename: "stats.html",
      gzipSize: true,
    }),
  ],

  build: {
    rolldownOptions: {
      output: {
        codeSplitting: {
          groups: [
            {
              name: "vendor",
              test: /node_modules/,
            },
          ],
        },
      },
    },
  },

  server: {
    proxy: {
      "/api": {
        target: "https://24x7.medicalglobalacademy.com",
        changeOrigin: true,
        secure: true,
      },

      "/wp-json": {
        target: "https://medicalglobalacademy.com",
        changeOrigin: true,
        secure: true,
      },
    },
  },
});
