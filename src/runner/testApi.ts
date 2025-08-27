
export type TestFn = (fixtures: any) => Promise<void> | void;

type Hook = () => Promise<void> | void;

interface TestCase {
  name: string;
  fn: TestFn;
}

const state = {
  tests: [] as TestCase[],
  beforeAll: [] as Hook[],
  afterAll: [] as Hook[],
  beforeEach: [] as Hook[],
  afterEach: [] as Hook[]
};

export function test(name: string, fn: TestFn) {
  state.tests.push({ name, fn });
}

export function describe(name: string, fn: () => void) {
  // grouping only (no nesting logic here yet)
  fn();
}

export function beforeAll(h: Hook) { state.beforeAll.push(h); }
export function afterAll(h: Hook) { state.afterAll.push(h); }
export function beforeEach(h: Hook) { state.beforeEach.push(h); }
export function afterEach(h: Hook) { state.afterEach.push(h); }

export function _getState() { return state; }
export type { TestCase };
