import { test, expect } from '@playwright/test';

test('has title', async ({ page}) =>{

  await page.goto('https://playwright.dev/');

  await page.getByRole('button', {name: 'Submit'}).click();
})