
#!/usr/bin/env node
import { Runner } from './runner/Runner';
import { createBrowser } from './drivers/dummy/DummyBrowser';
import path from 'node:path';
import fs from 'node:fs';

// Very small test file finder (no deps)
function isSpecFile(p: string) {
  return p.endsWith('.spec.ts') || p.endsWith('.test.ts');
}

function findSpecs(dir: string, acc: string[] = []): string[] {
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  for (const e of entries) {
    const full = path.join(dir, e.name);
    if (e.isDirectory()) findSpecs(full, acc);
    else if (isSpecFile(e.name)) acc.push(full);
  }
  return acc;
}

// Load tests by importing the files so they register via the test API.
async function loadSpecs(specFiles: string[]) {
  for (const f of specFiles) {
    const full = path.resolve(f);
    await import(pathToFileURLSafe(full));
  }
}

function pathToFileURLSafe(p: string) {
  // handle Windows backslashes
  const normalized = p.replace(/\\/g, '/').replace(/\/g, '/');
  return 'file://' + normalized;
}

async function main() {
  const cwd = process.cwd();
  const testsDir = path.join(cwd, 'tests');
  if (!fs.existsSync(testsDir)) {
    console.error('No tests/ directory found. Create tests/example.spec.ts to get started.');
    process.exit(1);
  }
  const files = findSpecs(testsDir);
  if (files.length === 0) {
    console.error('No *.spec.ts files found under tests/');
    process.exit(1);
  }
  await loadSpecs(files);

  const runner = new Runner({ createBrowser });
  const code = await runner.run();
  process.exit(code);
}

main().catch(e => {
  console.error(e);
  process.exit(1);
});
