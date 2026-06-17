import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";

export default defineConfig({
  server: {
    host: "::",
    port: 8080,
    hmr: { overlay: false },
  },
  plugins: [react()],
  resolve: {
    alias: { "@": path.resolve(__dirname, "./src") },
  },
  build: {
    minify: "terser",
    sourcemap: false,
    chunkSizeWarningLimit: 600,
    terserOptions: {
      compress: { drop_console: true, drop_debugger: true },
      output: { comments: false },
    },
    rollupOptions: {
      output: {
        manualChunks: {
          // React e roteamento — carregados sempre
          "vendor-react": ["react", "react-dom", "react-router-dom"],

          // UI Radix — componentes headless
          "vendor-radix": [
            "@radix-ui/react-dialog",
            "@radix-ui/react-select",
            "@radix-ui/react-tabs",
            "@radix-ui/react-tooltip",
            "@radix-ui/react-popover",
            "@radix-ui/react-dropdown-menu",
            "@radix-ui/react-alert-dialog",
            "@radix-ui/react-avatar",
            "@radix-ui/react-checkbox",
            "@radix-ui/react-label",
            "@radix-ui/react-slot",
            "@radix-ui/react-switch",
            "@radix-ui/react-accordion",
            "@radix-ui/react-toggle",
            "@radix-ui/react-toggle-group",
            "@radix-ui/react-navigation-menu",
          ],

          // Charts — pesado, apenas em Dashboard e PatientDetail
          "vendor-charts": ["recharts"],

          // Datas — agenda
          "vendor-dates": ["date-fns"],

          // Supabase SDK
          "vendor-supabase": ["@supabase/supabase-js"],

          // React Query
          "vendor-query": ["@tanstack/react-query"],

          // Forms
          "vendor-forms": ["react-hook-form", "@hookform/resolvers", "zod"],
        },
      },
    },
  },
});
