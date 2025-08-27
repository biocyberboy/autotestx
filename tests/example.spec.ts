
import { test, expect } from '../src';

test('dummy login flow', async ({ page }) => {
  await page.goto('https://example.com/login');

  const username = page.getByRole('textbox', { name: 'Username' });
  const password = page.getByRole('textbox', { name: 'Password' });
  const submit = page.getByRole('button', { name: 'Sign in' });

  await username.fill('alice');
  await password.fill('secret');
  await submit.click();

  await expect(username).toHaveValue('alice');
  await expect(username).toContainText('ali'); // reads back filled value in dummy driver
});
