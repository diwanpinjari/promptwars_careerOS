import { defineConfig } from "vitest/config";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  test: {
    environment: "jsdom",
    globals: true,
    setupFiles: ["./src/test/setup.ts"],
    include: [
      "src/**/*.vitest.test.{ts,tsx}",
      "src/lib/**/*.test.{ts,tsx}",
      "src/features/**/*.test.{ts,tsx}",
    ],
    exclude: ["e2e/**", "node_modules/**", "dist/**"],
    coverage: {
      provider: "v8",
      reporter: ["text", "json-summary"],
      include: ["src/state/**/*.ts", "src/lib/**/*.ts"],
      exclude: ["**/*.test.{ts,tsx}"],
    },
  },
});
