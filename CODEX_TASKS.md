
# CodeX Agent Backlog

Welcome! Here’s a **prioritized** list of tasks to evolve this skeleton into a real E2E framework.

## 0) Design Guardrails
- [ ] Add unit tests for the runner and assertion behaviors.
- [ ] Keep public API backward compatible (src/index.ts exports).

## 1) Real Browser Driver
- [ ] Create `src/drivers/playwright/PlaywrightBrowser.ts` using `playwright` (chromium only to start).
- [ ] Implement: `newPage()`, `close()`, `Page.goto()`, `Locator.click()`, `Locator.fill()`, `Locator.textContent()`, `Locator.value()`.
- [ ] Map `getByRole/getByText/getByTestId` to Playwright queries.
- [ ] Make driver selection configurable (`AUTOTESTX_DRIVER=playwright|dummy` or via config file).

## 2) Query/Locator Engine
- [ ] Add `Page.getByRole`, `Page.getByText`, `Page.getByTestId` with sensible fallbacks.
- [ ] Add `Page.locator(selector: string)` basic CSS support.

## 3) Auto-waiting & Timeouts
- [ ] Implement `waitFor` utilities; wrap `click/fill` with retries & timeouts.
- [ ] Add `expect(locator).toContainText()` with polling.

## 4) Runner Features
- [ ] Parallel execution using worker threads.
- [ ] Test filtering: `-p`, `-g` (grep), `-t` (test name), `--retries`.
- [ ] Per-test fixtures and shared fixtures.

## 5) Reporters
- [ ] JUnit and HTML reporters (keep ConsoleReporter default).
- [ ] Screenshot/video hooks (driver-dependent).

## 6) Configuration
- [ ] Support `autotestx.config.ts`.
- [ ] Project/override configs (envs, retries, timeouts).

## 7) DX & CI
- [ ] Create GitHub Actions workflow for lint + tests.
- [ ] Publish to npm (optional).

> Tip: keep the Dummy driver intact for fast unit testing without a browser.
