import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  base: "/UOP_Smart_Campus_Map/",
  plugins: [
    react(),
    tailwindcss(),
  ],
});
