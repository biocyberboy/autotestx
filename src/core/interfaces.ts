
export type LocatorOptions = Record<string, unknown>;

export interface Locator {
  click(): Promise<void>;
  fill(value: string): Promise<void>;
  textContent(): Promise<string>;
  value(): Promise<string | undefined>;
}

export interface Page {
  goto(url: string): Promise<void>;
  getByRole(role: string, opts?: LocatorOptions): Locator;
  getByText(text: string, opts?: LocatorOptions): Locator;
  getByTestId(id: string): Locator;
  locator(selector: string): Locator;
  close(): Promise<void>;
}

export interface Browser {
  newPage(): Promise<Page>;
  close(): Promise<void>;
}
