
import type { Browser, Page, Locator } from '../../core/interfaces';

class DummyLocator implements Locator {
  private store: Map<string, string>;
  private key: string;

  constructor(store: Map<string, string>, key: string) {
    this.store = store;
    this.key = key;
  }
  async click(): Promise<void> {
    console.log(`[DummyLocator] click on %s`, this.key);
  }
  async fill(value: string): Promise<void> {
    console.log(`[DummyLocator] fill %s with "%s"`, this.key, value);
    this.store.set(this.key, value);
  }
  async textContent(): Promise<string> {
    const v = this.store.get(this.key) ?? '';
    console.log(`[DummyLocator] textContent(%s) -> "%s"`, this.key, v);
    return v;
  }
  async value(): Promise<string | undefined> {
    const v = this.store.get(this.key);
    console.log(`[DummyLocator] value(%s) -> "%s"`, this.key, v);
    return v;
  }
}

class DummyPage implements Page {
  private inputs = new Map<string, string>();
  private currentUrl: string | null = null;

  async goto(url: string): Promise<void> {
    this.currentUrl = url;
    console.log(`[DummyPage] goto ${url}`);
  }
  getByRole(role: string, opts: Record<string, unknown> = {}): Locator {
    const name = (opts && (opts as any).name) ? String((opts as any).name) : '';
    return new DummyLocator(this.inputs, `role=${role};name=${name}`);
  }
  getByText(text: string): Locator {
    return new DummyLocator(this.inputs, `text=${text}`);
  }
  getByTestId(id: string): Locator {
    return new DummyLocator(this.inputs, `testId=${id}`);
  }
  locator(selector: string): Locator {
    return new DummyLocator(this.inputs, `css=${selector}`);
  }
  async close(): Promise<void> {
    console.log(`[DummyPage] close (lastUrl=${this.currentUrl ?? 'n/a'})`);
  }
}

class DummyBrowser implements Browser {
  async newPage(): Promise<Page> {
    console.log(`[DummyBrowser] newPage()`);
    return new DummyPage();
  }
  async close(): Promise<void> {
    console.log(`[DummyBrowser] close()`);
  }
}

export function createBrowser(): Browser {
  return new DummyBrowser();
}
