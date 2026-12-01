
import { test, expect } from '@playwright/test';

import data from "../tests/testdata/Login.json";

test('OrangeHRM Login Test', async ({ page }) => {

  // Set test timeout to 60 seconds
  test.setTimeout(60000);

  // Set navigation timeout
  page.setDefaultNavigationTimeout(60000);

  // Open OrangeHRM login page
  await page.goto(
    'https://opensource-demo.orangehrmlive.com/web/index.php/auth/login',
    { waitUntil: 'domcontentloaded' }
  );

  // Enter username
  await page.getByRole('textbox', { name: 'Username' })
    .fill(data.username);

  // Enter password
  await page.getByRole('textbox', { name: 'Password' })
    .fill(data.password);

  // Click Login
  await page.getByRole('button', { name: 'Login' }).click();

  // Verify Dashboard
  await expect(
    page.getByRole('heading', { name: 'Dashboard' })
  ).toBeVisible({ timeout: 60000 });

});
