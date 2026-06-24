import { test, expect } from '@playwright/test';

test('AI healing test', async ({ page }) => {

  await page.goto('https://www.google.com');

  await page.getByText('WRONG BUTTON TEXT').click();

});
