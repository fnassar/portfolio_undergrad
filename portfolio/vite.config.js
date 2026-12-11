import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  // hydra-synth (and its raf-loop dependency) still reads Node's `global`.
  define: { global: "globalThis" },
});
