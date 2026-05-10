# Regression Checklist Tracker
**Playwright + GitHub Copilot (AI Agent) — virexforce.com/v1/**

An automated regression suite that checks the UI and order-placing flow of an order site.  
Built for the Vibe Coding Take-Home Challenge.

---

## Project structure

```
regression-checklist-tracker/
│
├── tests/                     ← what you run
│   ├── homepage.spec.js        TC-001 to TC-008  (page load, nav, footer)
│   ├── ui.spec.js              TC-101 to TC-108  (images, buttons, layout, scroll)
│   ├── order.spec.js           TC-201 to TC-210  (products, form, submit, confirm)
│   ├── navigation.spec.js      TC-301 to TC-304  (links, 404s, back button)
│   └── api.spec.js             TC-401 to TC-404  (status, content-type, load time)
│
├── pages/                     ← where elements live (Page Object Model)
│   ├── BasePage.js             shared helpers: goto, click, fill, screenshot
│   ├── HomePage.js             logo, nav, hero, footer, CTA button
│   └── OrderPage.js            products, form fields, submit, confirmation
│
├── fixtures/
│   └── fixtures.js             glue: wires page objects into every test
│
├── utils/
│   └── testHelpers.js          randomName(), randomEmail(), VALID_ORDER constant
│
├── .idea/
│   └── runConfigurations.xml   IntelliJ run configs (All Tests, Order, UI, Smoke, Debug)
│
├── .github/workflows/
│   └── regression.yml          CI pipeline: Chromium + Firefox + Safari
│
├── playwright.config.js        base URL, timeouts, reporters, browser list
├── .mcp.json                   Playwright MCP server for GitHub Copilot AI agent
├── .env.example                environment variable template
└── .gitignore
```

---

## Regression checklist

### Homepage
| ID | What it checks |
|----|----------------|
| TC-001 | Page loads (HTTP 200) |
| TC-002 | Page title is not empty |
| TC-003 | Navigation bar is visible |
| TC-004 | Site logo is present |
| TC-005 | Hero heading (h1) has text |
| TC-006 | Footer is rendered |
| TC-007 | No critical JS console errors |
| TC-008 | Renders on mobile (375px) |

### UI checks
| ID | What it checks |
|----|----------------|
| TC-101 | No broken images |
| TC-102 | All images have alt attributes |
| TC-103 | Exactly one h1 on the page |
| TC-104 | All buttons have accessible labels |
| TC-105 | No "click here" generic links |
| TC-106 | Custom font is applied |
| TC-107 | No horizontal overflow / sideways scroll |
| TC-108 | Header stays visible after scrolling |

### Order flow
| ID | What it checks |
|----|----------------|
| TC-201 | Products are displayed |
| TC-202 | Each product shows name and price |
| TC-203 | Clicking a product opens details or form |
| TC-204 | Order form has input fields |
| TC-205 | Submit button is present and enabled |
| TC-206 | Empty form submission shows validation |
| TC-207 | Valid details fill without error |
| TC-208 | Valid order submission shows confirmation |
| TC-209 | Confirmation has thank-you / reference text |
| TC-210 | URL or title changes after order |

### Navigation
| ID | What it checks |
|----|----------------|
| TC-301 | Nav links have valid href |
| TC-302 | No 404 on internal links |
| TC-303 | Browser back button works |
| TC-304 | URL contains correct domain |

### API & performance
| ID | What it checks |
|----|----------------|
| TC-401 | Site is reachable (non-5xx) |
| TC-402 | Response has Content-Type header |
| TC-403 | Page load under 5 seconds |
| TC-404 | API response under 3 seconds |

---

## Quick start

```bash
# 1. Install dependencies
npm install

# 2. Install browsers
npx playwright install --with-deps

# 3. Run all tests
npm test

# Run with browser open (good for demos)
npm run test:headed

# Run only the order tests
npm run test:order

# Open the interactive Playwright UI
npm run test:ui

# View the HTML report after a run
npm run test:report
```

---

## IntelliJ setup

1. Open the project folder in IntelliJ IDEA
2. Go to **Run → Edit Configurations** — the five pre-built configs are already there:
   - **All Tests** — full regression run
   - **Order Flow Tests** — just TC-201 to TC-210, headed
   - **UI Checks** — just TC-101 to TC-108, headed
   - **Smoke Tests** — only `@smoke` tagged tests
   - **Debug Current Test** — opens Playwright Inspector
3. Install the **Playwright** plugin from IntelliJ Marketplace for green/red test results inline

---

## AI agent setup (GitHub Copilot + MCP)

The `.mcp.json` file at the project root configures the **Playwright MCP server**.  
This lets GitHub Copilot Chat control a real browser so it can browse the site and suggest locators.

Enable it in Copilot Chat (if supported by your IntelliJ Copilot plugin), then ask:
> "Open virexforce.com/v1/ and tell me what the order form fields are named"

The AI reads the real page and gives you the exact selectors to use in `OrderPage.js`.

---

## How to update selectors

The site is inaccessible during development (403), so locators in `OrderPage.js` and  
`HomePage.js` use generic patterns. Once you can access the site:

1. Open the page in a browser
2. Right-click an element → Inspect
3. Copy the `id`, `name`, or `data-*` attribute
4. Update the locator in the relevant page object — one change fixes all tests

---

## What AI got right vs what I fixed (fill in for submission)

**GitHub Copilot helped with:**
- Boilerplate page object structure
- Playwright locator suggestions
- Config and CI setup

**What needed manual fixing:**
- Selectors specific to virexforce.com
- Skip logic for pages that respond with 403 in CI
- Order flow logic (only I know the site's actual fields)
