// playwright.config.js
const { defineConfig } = require("@playwright/test");

module.exports = defineConfig({
  testMatch: ["**/labcorp.spec.js"],

  fullyParallel: false,
  workers: 1,

  timeout: 120_000,
  expect: { timeout: 12_000 },

  retries: 0,

  reporter: [
    ["list"],
    ["html", { outputFolder: "playwright-report", open: "never" }],
  ],

  use: {
    screenshot: "only-on-failure",
    video: "retain-on-failure",
  },
});