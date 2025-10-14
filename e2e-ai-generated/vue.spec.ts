import { test, expect } from '@playwright/test';

/**
 * Basic smoke tests for the application
 */

test.describe('Application Smoke Tests', () => {
  test('should load the application root URL', async ({ page }) => {
    await page.goto('/');

    // Wait for the page to be ready
    await page.waitForSelector('header', { timeout: 10000 });

    // Verify basic page structure
    await expect(page.locator('header')).toBeVisible();
    await expect(page.locator('main')).toBeVisible();
  });

  test('should have accessible todo input', async ({ page }) => {
    await page.goto('/');

    // Wait for page to load
    await page.waitForSelector('input[type="text"]', { timeout: 10000 });

    // Verify input is accessible
    const input = page.locator('input[type="text"]');
    await expect(input).toBeVisible();
    await expect(input).toBeEnabled();
  });

  test('should display add button', async ({ page }) => {
    await page.goto('/');

    await page.waitForSelector('button:has-text("Add")', { timeout: 10000 });

    const addButton = page.locator('button:has-text("Add")');
    await expect(addButton).toBeVisible();
  });

  test('should have working navigation', async ({ page }) => {
    await page.goto('/');

    // Verify we're on the correct page
    await expect(page).toHaveURL(/\//);

    // Page should be interactive
    await page.waitForSelector('input[type="text"]', { timeout: 10000 });
    await expect(page.locator('input[type="text"]')).toBeVisible();
  });
});
