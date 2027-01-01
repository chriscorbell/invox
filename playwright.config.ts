import { defineConfig } from "@playwright/test";
const port = 4318;
const url = "http://127.0.0.1:" + port;

export default defineConfig({
  testDir: "./e2e",
  use: { baseURL: url, screenshot: "only-on-failure" },
  webServer: {
    command: "NODE_ENV=production tsx e2e/server.ts",
    env: { PORT: String(port) },
    url: url + "/api/clients",
    reuseExistingServer: false,
    gracefulShutdown: { signal: "SIGTERM", timeout: 2000 },
  },
});
