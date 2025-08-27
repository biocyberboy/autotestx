
import type { Locator } from '../core/interfaces';

type MaybePromise<T> = T | Promise<T>;

function isLocator(x: unknown): x is Locator {
  return !!x && typeof x === 'object' && typeof (x as any).click === 'function';
}

export function expect<T = unknown>(actual: MaybePromise<T>) {
  return {
    async toBe(expected: any) {
      const a = await actual as any;
      if (a !== expected) {
        throw new Error(`Expect.toBe failed: ${JSON.stringify(a)} !== ${JSON.stringify(expected)}`);
      }
    },
    async toBeTruthy() {
      const a = await actual as any;
      if (!a) throw new Error(`Expect.toBeTruthy failed`);
    },
    async toContainText(expected: string) {
      if (isLocator(actual)) {
        const text = await (actual as Locator).textContent();
        if (!text.includes(expected)) {
          throw new Error(`Expect.toContainText failed: "${text}" does not include "${expected}"`);
        }
      } else {
        const a = String(await actual as any);
        if (!a.includes(expected)) {
          throw new Error(`Expect.toContainText failed: "${a}" does not include "${expected}"`);
        }
      }
    },
    async toHaveValue(expected: string) {
      if (!isLocator(actual)) {
        throw new Error(`Expect.toHaveValue requires a Locator`);
      }
      const val = await (actual as Locator).value();
      if (val !== expected) {
        throw new Error(`Expect.toHaveValue failed: "${val}" !== "${expected}"`);
      }
    }
  };
}
