import { defineConfig } from "@playwright/test";

// Uses the Edge that comes with Windows. On another system, change "channel".
export default defineConfig({
  testDir: "tests",
  fullyParallel: true,
  reporter: [["list"]],
  snapshotPathTemplate: "test-results/mock/{arg}{ext}",
  use: { baseURL: "http://localhost:3000", channel: "msedge" },
  webServer: {
    command: "npm run dev",
    url: "http://localhost:3000",
    reuseExistingServer: true,
    timeout: 120_000,
  },
});
