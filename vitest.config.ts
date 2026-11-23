import { defineConfig } from "vitest/config";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  test: {
    globals: true,             // describe/test/expect utan att importera dom
    environment: "jsdom",      // ger oss window och document
    setupFiles: "./src/setupTests.ts",
  },
});