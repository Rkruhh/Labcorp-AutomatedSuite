# Labcorp Patient Portal – Automated Test Suite

End-to-end test suite for the [Labcorp Patient Portal](https://patient.labcorp.com) built with **Playwright** and **axe-core**.

The suite runs as a single continuous browser session — one Chrome window opens, navigates through the entire portal flow, and closes when done.

## Test Coverage

| # | Section | What it verifies |
|---|---------|-----------------|
| 1a | Landing Page | Accessibility (Axe scan), alt text, input labels, landmarks, keyboard navigation |
| 1b | Landing Page | Visual alignment — header/logo, hero banner, headings, footer |
| 1c | Landing Page | Navigation links and CTA buttons (Sign-In, Make an Appointment, OnDemand) |
| 2a | Create Account | Registration page loads, "Begin" button visible, language selector present |
| 3a | Sign-In | Page layout — sign-in card, email input, Next button, branding |
| 3b | Sign-In → Dashboard | Full login flow (email → password → verify), dashboard checks |
| 4a | Appointments | Make Appointment → select Pediatric → Find a Lab |
| 4b | Appointments | Make Appointment → select Pediatric → Cancel |
| 4c | Appointments | Find-a-Lab results page — lab cards, filters, alignment |
| 5a | Lab Orders | Page load, orders list, navigation, accessibility scan |

## Prerequisites

- **Node.js** 18+
- **npm** 8+

## Setup

```bash
# Install dependencies
npm install

# Install Playwright browsers (first time only)
npx playwright install chromium
```

## Running Tests

```bash
# Run the full suite (opens a visible Chrome window)
npm test

# Equivalent to:
npx playwright test
```

### Other run modes

```bash
# Debug mode (step through with Playwright Inspector)
npm run test:debug

# View the HTML report after a run
npm run report
```

## Configuration

| Setting | Value | Notes |
|---------|-------|-------|
| Browser | Chrome (Desktop) | Launched with password-manager popups disabled |
| Viewport | 1440 × 900 | |
| Headless | No | Visible browser for demo purposes |
| Slow motion | 500 ms | Makes actions visible during demo |
| Test timeout | 120 s | Per-test hard cap |
| Expect timeout | 12 s | Assertion wait limit |
| Workers | 1 | Sequential, single session |
| Retries | 0 | Single-pass (shared session can't retry mid-flow) |

## Project Structure

```
├── tests/
│   └── labcorp.spec.js      # All test cases (single file, serial flow)
├── screenshots/              # Auto-captured at key checkpoints
├── playwright.config.js      # Playwright configuration
├── package.json
└── README.md
```

## How It Works

1. A single Chromium browser launches in `test.beforeAll`.
2. All tests share one page instance and run serially.
3. The flow navigates: Landing → Registration → Sign-In → Dashboard → Appointments → Orders.
4. If the page closes unexpectedly (e.g., external navigation), it is automatically recreated.
5. **Soft assertions** (`softCheck`) log warnings without stopping the suite — hard failures only occur on infrastructure errors.
6. Screenshots are saved to `screenshots/` at key checkpoints.

## Dependencies

| Package | Purpose |
|---------|---------|
| `@playwright/test` | Test runner and browser automation |
| `@axe-core/playwright` | Accessibility scanning (WCAG 2.0 A/AA) |
