
export interface TestResult {
  name: string;
  durationMs: number;
  status: 'passed' | 'failed';
  error?: Error;
}

export class ConsoleReporter {
  onBegin(total: number) {
    console.log(`\n=== autotestx: running ${total} test(s) ===`);
  }

  onTestEnd(r: TestResult) {
    const icon = r.status === 'passed' ? '✓' : '✗';
    const dur = r.durationMs.toString().padStart(4, ' ');
    console.log(`${icon} ${r.name} (${dur} ms)`);
    if (r.error) {
      console.log('    ' + String(r.error.stack || r.error.message));
    }
  }

  onEnd(passed: number, failed: number, durationMs: number) {
    console.log(`---\nPassed: ${passed}, Failed: ${failed}, Total: ${passed+failed}, Time: ${durationMs} ms\n`);
  }
}
