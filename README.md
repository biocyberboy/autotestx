
# autotestx

A tiny, educational **autotest library skeleton** that feels a bit like Playwright.
The goal is to give an AI agent (or you) a clean place to **finish the hard parts**.

> Out of the box, this **does not drive a real browser**. It ships with a `DummyBrowser`
> that logs actions so you can see the runner, DSL, and assertions working. Swap in a
> real driver (Playwright/Puppeteer) later.

## Quick start

```bash
# 1) Install deps
npm i

# 2) Run the example tests (using the TypeScript runner via tsx)
npm run example
```

You should see logs from the dummy driver and a test summary.

## Structure

```
src/
  assertions/expect.ts     Expect-style assertions
  core/interfaces.ts       Browser/Page/Locator interfaces
  drivers/dummy/*          Dummy driver (logs only)
  reporter/ConsoleReporter.ts
  runner/Runner.ts         Hooks + execution pipeline
  runner/testApi.ts        test/describe/beforeEach/... registry
  cli.ts                   Simple CLI that finds and runs tests
  index.ts                 Public API surface

tests/
  example.spec.ts          Example tests using the DSL
```

## Roadmap / TODO (for AI agent)

See **CODEX_TASKS.md** for a prioritized backlog, including:
- Real browser driver (Playwright/Puppeteer)
- Query engine (getByRole/Text/TestId)
- Auto-waiting & timeouts
- Parallelism & sharding
- Rich reporters (HTML/JUnit)
- Config system & CLI flags

---

MIT © You
