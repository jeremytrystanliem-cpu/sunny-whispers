import { defineConfig, devices } from "@playwright/test";
const baseURL = "http://127.0.0.1:4321";
const launchOptions = { executablePath: process.env.CHROMIUM_PATH };
export default defineConfig({
  testDir: "./tests",
  workers: 2,
  forbidOnly: true,
  use: { baseURL },
  webServer: {
    command: "npm run preview -- --ignore-lock --host 127.0.0.1",
    url: baseURL,
    reuseExistingServer: !process.env.CI,
  },
  projects: [
    { name: "chromium", use: { ...devices["Desktop Chrome"], launchOptions } },
    { name: "firefox", use: { ...devices["Desktop Firefox"] } },
    { name: "webkit", use: { ...devices["Desktop Safari"] } },
    {
      name: "mobile-chromium",
      use: {
        ...devices["Pixel 5"],
        viewport: { width: 375, height: 812 },
        launchOptions,
      },
    },
    { name: "mobile-webkit", use: { ...devices["iPhone 13"] } },
  ],
});
