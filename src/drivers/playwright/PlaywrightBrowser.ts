import type { Browser as PWBrowser, Page as PWPage, Locator as PWLocator } from 'playwright';
import { chromium } from 'playwright';
import type { Browser, Page, Locator, LocatorOptions } from '../../core/interfaces';

class PlaywrightLocator implements Locator {
  private locator: PWLocator;

  constructor(locator: PWLocator) {
    this.locator = locator;
  }

  async click(): Promise<void> {
    await this.locator.click();
  }

  async fill(value: string): Promise<void> {
    await this.locator.fill(value);
  }

  async textContent(): Promise<string> {
    const text = await this.locator.textContent();
    return text ?? '';
  }

  async value(): Promise<string | undefined> {
    try {
      return await this.locator.inputValue();
    } catch {
      return undefined;
    }
  }
}

class PlaywrightPage implements Page {
  private page: PWPage;

  constructor(page: PWPage) {
    this.page = page;
  }

  async goto(url: string): Promise<void> {
    await this.page.goto(url);
  }

  locator(selector: string): Locator {
    return new PlaywrightLocator(this.page.locator(selector));
  }

  getByRole(role: string, opts: LocatorOptions = {}): Locator {
    return new PlaywrightLocator(this.page.getByRole(role as any, opts));
  }

  getByText(text: string, opts: LocatorOptions = {}): Locator {
    return new PlaywrightLocator(this.page.getByText(text, opts));
  }

  getByTestId(id: string): Locator {
    return new PlaywrightLocator(this.page.getByTestId(id));
  }

  async close(): Promise<void> {
    await this.page.close();
  }
}

class PlaywrightBrowser implements Browser {
  private browserPromise: Promise<PWBrowser>;

  constructor() {
    this.browserPromise = chromium.launch();
  }

  async newPage(): Promise<Page> {
    const browser = await this.browserPromise;
    const page = await browser.newPage();
    return new PlaywrightPage(page);
  }

  async close(): Promise<void> {
    const browser = await this.browserPromise;
    await browser.close();
  }
}

export function createBrowser(): Browser {
  return new PlaywrightBrowser();
}

