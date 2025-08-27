
import { _getState, type TestCase } from './testApi';
import type { Browser, Page } from '../core/interfaces';
import { ConsoleReporter, type TestResult } from '../reporter/ConsoleReporter';

export interface RunnerOptions {
  createBrowser: () => Browser;
}

export class Runner {
  private reporter = new ConsoleReporter();
  private createBrowser: () => Browser;

  constructor(opts: RunnerOptions) {
    this.createBrowser = opts.createBrowser;
  }

  async run(): Promise<number> {
    const s = _getState();
    const total = s.tests.length;
    this.reporter.onBegin(total);
    const startAll = Date.now();

    for (const hook of s.beforeAll) await hook();

    let passed = 0, failed = 0;

    for (const t of s.tests) {
      const result: TestResult = { name: t.name, status: 'passed', durationMs: 0 };
      const tStart = Date.now();
      const browser = this.createBrowser();
      let page: Page | null = null;

      try {
        page = await browser.newPage();

        for (const hook of s.beforeEach) await hook();

        await Promise.resolve(t.fn({ page }));

        for (const hook of s.afterEach) await hook();
        await browser.close();
      } catch (e: any) {
        result.status = 'failed';
        result.error = e instanceof Error ? e : new Error(String(e));
        try { if (page) await page.close(); } catch {}
        try { await browser.close(); } catch {}
      } finally {
        result.durationMs = Date.now() - tStart;
        this.reporter.onTestEnd(result);
        if (result.status === 'passed') passed++; else failed++;
      }
    }

    for (const hook of s.afterAll) await hook();

    const totalDur = Date.now() - startAll;
    this.reporter.onEnd(passed, failed, totalDur);
    return failed === 0 ? 0 : 1;
  }
}
