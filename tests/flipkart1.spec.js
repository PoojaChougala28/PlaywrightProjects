import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://www.flipkart.com/');
  await page.locator('div').filter({ hasText: '✕LoginGet access to your' }).first().click();
  await page.getByRole('button', { name: '✕' }).click();
  await page.locator('div').filter({ hasText: /^Location not setSelect delivery location$/ }).nth(1).click();
  await page.getByRole('link', { name: 'Fashion' }).click();
  await page.getByRole('link', { name: 'Shirts,tees' }).click();
  const page1Promise = page.waitForEvent('popup');
  await page.getByRole('link').filter({ hasText: /^$/ }).nth(1).click();
  const page1 = await page1Promise;
  await page1.getByRole('link', { name: 'L', exact: true }).click();
});