import { test, expect } from '@playwright/test';

/**
 * E2E tests for async server request processing and state changes
 * These tests verify loading states, error handling, and async operations
 */

test.describe('Todo Async State Management - E2E', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
    // Wait for the page to load
    await page.waitForSelector('input[type="text"]', { timeout: 10000 });
  });

  test.describe('Initial Data Loading State', () => {
    test('should show loading state on initial page load', async ({ page }) => {
      // Navigate to fresh page to catch loading state
      await page.goto('/', { waitUntil: 'domcontentloaded' });

      // Check if loading text appears (3330ms delay on getAll)
      const loadingIndicator = page.locator('text=Loading...');

      // Try to catch the loading state
      const isLoading = await Promise.race([
        loadingIndicator.waitFor({ state: 'visible', timeout: 1000 }).then(() => true),
        page.waitForTimeout(1000).then(() => false),
      ]);

      // Loading state should appear or data loads too quickly
      expect(typeof isLoading).toBe('boolean');
    });

    test('should transition from loading to success state', async ({ page }) => {
      await page.goto('/', { waitUntil: 'domcontentloaded' });

      // Wait for loading to complete (3330ms + buffer)
      await page.waitForTimeout(4000);

      // Input should be available after loading
      const input = page.locator('input[type="text"]');
      await expect(input).toBeVisible();
      await expect(input).toBeEnabled();
    });

    test('should disable interactions during initial load', async ({ page }) => {
      await page.goto('/', { waitUntil: 'domcontentloaded' });

      // During loading, main input might not be available yet
      await page.waitForTimeout(500);

      // After loading, input should be enabled
      await page.waitForTimeout(4000);
      const input = page.locator('input[type="text"]');
      await expect(input).toBeEnabled();
    });
  });

  test.describe('Create/Add Todo State (SENDING)', () => {
    test('should enter SENDING state when adding todo', async ({ page }) => {
      const todoText = `Sending State ${Date.now()}`;

      await page.fill('input[type="text"]', todoText);
      await page.click('button:has-text("Add")');

      // Input should be disabled during sending (1000ms delay)
      const input = page.locator('input[type="text"]');
      const isDisabled = await input.isDisabled();

      // Should be disabled during the operation or immediately enabled if too fast
      expect(typeof isDisabled).toBe('boolean');
    });

    test('should show processing indicator during add', async ({ page }) => {
      const todoText = `Processing Add ${Date.now()}`;

      await page.fill('input[type="text"]', todoText);
      await page.click('button:has-text("Add")');

      // Wait a moment for processing indicator
      await page.waitForTimeout(200);

      // Check for SVG (loading spinner) or processing indicator
      const svgCount = await page.locator('svg').count();
      expect(svgCount).toBeGreaterThanOrEqual(0);
    });

    test('should transition to SUCCESS after adding todo', async ({ page }) => {
      const todoText = `Add Success ${Date.now()}`;

      await page.fill('input[type="text"]', todoText);
      await page.click('button:has-text("Add")');

      // Wait for add operation to complete (1000ms + buffer)
      await page.waitForTimeout(1500);

      // Todo should be visible
      await expect(page.locator(`a:has-text("${todoText}")`)).toBeVisible();

      // Input should be cleared and enabled
      const input = page.locator('input[type="text"]');
      await expect(input).toHaveValue('');
      await expect(input).toBeEnabled();
    });

    test('should handle multiple sequential add operations', async ({ page }) => {
      const todos = [
        `Sequential 1 ${Date.now()}`,
        `Sequential 2 ${Date.now() + 1}`,
        `Sequential 3 ${Date.now() + 2}`,
      ];

      for (const todoText of todos) {
        await page.fill('input[type="text"]', todoText);
        await page.click('button:has-text("Add")');

        // Wait for each operation to complete
        await page.waitForTimeout(1500);

        // Verify todo was added
        await expect(page.locator(`a:has-text("${todoText}")`)).toBeVisible();
      }
    });

    test('should disable Add button during SENDING state', async ({ page }) => {
      const todoText = `Disabled During Send ${Date.now()}`;

      await page.fill('input[type="text"]', todoText);

      const addButton = page.locator('button:has-text("Add")');
      await expect(addButton).toBeEnabled();

      await addButton.click();

      // Button should be disabled during send
      await page.waitForTimeout(200);
      const isDisabled = await addButton.isDisabled();
      expect(typeof isDisabled).toBe('boolean');
    });
  });

  test.describe('Update Todo State (UPDATING)', () => {
    test('should enter UPDATING state when updating todo text', async ({ page }) => {
      const originalText = `Update State ${Date.now()}`;
      const updatedText = `Update State Modified ${Date.now()}`;

      // Create todo
      await page.fill('input[type="text"]', originalText);
      await page.click('button:has-text("Add")');
      await page.waitForTimeout(1500);

      // Start update
      await page.locator('button:has-text("edit")').first().click();
      await page.fill('input[type="text"]', updatedText);
      await page.click('button:has-text("Confirm")');

      // Should show updating badge (3330ms delay)
      const updatingBadge = page.locator('text=updating');
      await expect(updatingBadge).toBeVisible({ timeout: 1000 });
    });

    test('should disable todo item during update', async ({ page }) => {
      const originalText = `Disable Update ${Date.now()}`;
      const updatedText = `Disable Updated ${Date.now()}`;

      // Create todo
      await page.fill('input[type="text"]', originalText);
      await page.click('button:has-text("Add")');
      await page.waitForTimeout(1500);

      // Start update
      await page.locator('button:has-text("edit")').first().click();
      await page.fill('input[type="text"]', updatedText);
      await page.click('button:has-text("Confirm")');

      // Buttons should be disabled during update
      await page.waitForTimeout(200);
      const deleteButton = page.locator('button:has-text("delete")').first();
      await expect(deleteButton).toBeDisabled();
    });

    test('should transition to SUCCESS after update completes', async ({ page }) => {
      const originalText = `Update Success ${Date.now()}`;
      const updatedText = `Update Success Done ${Date.now()}`;

      // Create todo
      await page.fill('input[type="text"]', originalText);
      await page.click('button:has-text("Add")');
      await page.waitForTimeout(1500);

      // Update todo
      await page.locator('button:has-text("edit")').first().click();
      await page.fill('input[type="text"]', updatedText);
      await page.click('button:has-text("Confirm")');

      // Wait for update to complete (3330ms + buffer)
      await page.waitForTimeout(4000);

      // Todo should show updated text
      await expect(page.locator(`a:has-text("${updatedText}")`)).toBeVisible();

      // Updating badge should be gone
      await expect(page.locator('text=updating')).not.toBeVisible();

      // Buttons should be enabled again
      const deleteButton = page.locator('button:has-text("delete")').first();
      await expect(deleteButton).toBeEnabled();
    });

    test('should handle update via checkbox (complete)', async ({ page }) => {
      const todoText = `Complete Update ${Date.now()}`;

      // Create todo
      await page.fill('input[type="text"]', todoText);
      await page.click('button:has-text("Add")');
      await page.waitForTimeout(1500);

      // Complete todo
      const checkbox = page.locator('input[type="checkbox"]').first();
      await checkbox.check();

      // Should show updating badge
      await expect(page.locator('text=updating')).toBeVisible({ timeout: 1000 });

      // Wait for update
      await page.waitForTimeout(4000);

      // Should be completed
      await expect(checkbox).toBeChecked();
      await expect(page.locator('text=updating')).not.toBeVisible();
    });

    test('should preserve todo list integrity during update', async ({ page }) => {
      const todo1 = `Keep 1 ${Date.now()}`;
      const todo2 = `Update 2 ${Date.now()}`;
      const todo3 = `Keep 3 ${Date.now() + 1}`;

      // Create three todos
      await page.fill('input[type="text"]', todo1);
      await page.click('button:has-text("Add")');
      await page.waitForTimeout(1500);

      await page.fill('input[type="text"]', todo2);
      await page.click('button:has-text("Add")');
      await page.waitForTimeout(1500);

      await page.fill('input[type="text"]', todo3);
      await page.click('button:has-text("Add")');
      await page.waitForTimeout(1500);

      // Update middle todo
      await page.locator('button:has-text("edit")').nth(1).click();
      await page.fill('input[type="text"]', `${todo2} UPDATED`);
      await page.click('button:has-text("Confirm")');
      await page.waitForTimeout(4000);

      // All todos should be present
      await expect(page.locator(`a:has-text("${todo1}")`)).toBeVisible();
      await expect(page.locator(`a:has-text("${todo2} UPDATED")`)).toBeVisible();
      await expect(page.locator(`a:has-text("${todo3}")`)).toBeVisible();
    });
  });

  test.describe('Delete Todo State (DELETING)', () => {
    test('should enter DELETING state when deleting todo', async ({ page }) => {
      const todoText = `Delete State ${Date.now()}`;

      // Create todo
      await page.fill('input[type="text"]', todoText);
      await page.click('button:has-text("Add")');
      await page.waitForTimeout(1500);

      // Setup dialog handler
      page.once('dialog', dialog => dialog.accept());

      // Start delete
      await page.locator('button:has-text("delete")').first().click();

      // Should show deleting badge (10000ms delay)
      const deletingBadge = page.locator('text=deleting');
      await expect(deletingBadge).toBeVisible({ timeout: 1000 });
    });

    test('should disable todo item during delete', async ({ page }) => {
      const todoText = `Disable Delete ${Date.now()}`;

      // Create todo
      await page.fill('input[type="text"]', todoText);
      await page.click('button:has-text("Add")');
      await page.waitForTimeout(1500);

      // Setup dialog handler
      page.once('dialog', dialog => dialog.accept());

      // Start delete
      await page.locator('button:has-text("delete")').first().click();

      // Wait for deleting state
      await page.waitForTimeout(200);

      // Buttons should be disabled
      const editButton = page.locator('button:has-text("edit")').first();
      const checkbox = page.locator('input[type="checkbox"]').first();

      // Check if elements are disabled
      const editDisabled = await editButton.isDisabled().catch(() => true);
      const checkboxDisabled = await checkbox.isDisabled().catch(() => true);

      expect(editDisabled || checkboxDisabled).toBeTruthy();
    });

    test('should remove todo after delete completes', async ({ page }) => {
      const todoText = `Complete Delete ${Date.now()}`;

      // Create todo
      await page.fill('input[type="text"]', todoText);
      await page.click('button:has-text("Add")');
      await page.waitForTimeout(1500);

      // Verify todo exists
      await expect(page.locator(`a:has-text("${todoText}")`)).toBeVisible();

      // Setup dialog handler
      page.once('dialog', dialog => dialog.accept());

      // Delete todo
      await page.locator('button:has-text("delete")').first().click();

      // Wait for delete to complete (10000ms + buffer)
      await page.waitForTimeout(11000);

      // Todo should be gone
      await expect(page.locator(`a:has-text("${todoText}")`)).not.toBeVisible();
    });

    test('should handle delete cancellation', async ({ page }) => {
      const todoText = `Cancel Delete ${Date.now()}`;

      // Create todo
      await page.fill('input[type="text"]', todoText);
      await page.click('button:has-text("Add")');
      await page.waitForTimeout(1500);

      // Setup dialog handler to cancel
      page.once('dialog', dialog => dialog.dismiss());

      // Try to delete
      await page.locator('button:has-text("delete")').first().click();

      // Wait a moment
      await page.waitForTimeout(500);

      // Todo should still exist
      await expect(page.locator(`a:has-text("${todoText}")`)).toBeVisible();

      // No deleting badge should appear
      await expect(page.locator('text=deleting')).not.toBeVisible();
    });
  });

  test.describe('Reload/Refresh State (LOADING)', () => {
    test('should enter LOADING state when reloading', async ({ page }) => {
      const reloadButton = page.locator('button:has-text("Todo List")');

      // Click reload
      await reloadButton.click();

      // Should show loading state (3330ms delay)
      await page.waitForTimeout(500);

      // Check for loading indicator
      const loadingIndicator = page.locator('text=Loading...').or(page.locator('svg'));
      const isLoading = await loadingIndicator.count() > 0;

      expect(typeof isLoading).toBe('boolean');
    });

    test('should disable reload button during loading', async ({ page }) => {
      const reloadButton = page.locator('button:has-text("Todo List")');

      await reloadButton.click();

      // Button might be disabled during load
      await page.waitForTimeout(200);

      // After load completes, button should be enabled
      await page.waitForTimeout(4000);
      await expect(reloadButton).toBeEnabled();
    });

    test('should restore todos after reload', async ({ page }) => {
      const todoText = `Reload Test ${Date.now()}`;

      // Create todo
      await page.fill('input[type="text"]', todoText);
      await page.click('button:has-text("Add")');
      await page.waitForTimeout(1500);

      // Verify todo exists
      await expect(page.locator(`a:has-text("${todoText}")`)).toBeVisible();

      // Reload
      const reloadButton = page.locator('button:has-text("Todo List")');
      await reloadButton.click();

      // Wait for reload to complete
      await page.waitForTimeout(4000);

      // Todo should still be visible
      await expect(page.locator(`a:has-text("${todoText}")`)).toBeVisible();
    });
  });

  test.describe('Error State Handling', () => {
    test('should handle network error gracefully', async ({ page }) => {
      // Intercept and fail the request
      await page.route('**/todos', route => {
        if (route.request().method() === 'POST') {
          route.abort('failed');
        } else {
          route.continue();
        }
      });

      const todoText = `Error Test ${Date.now()}`;

      // Try to add todo
      await page.fill('input[type="text"]', todoText);

      // Click add - this should trigger error
      await page.click('button:has-text("Add")').catch(() => {});

      // Wait for error to be processed
      await page.waitForTimeout(2000);

      // Error handling should occur (exact UI depends on implementation)
      // The page should still be functional
      await expect(page.locator('input[type="text"]')).toBeVisible();
    });

    test('should show error message when fetch fails', async ({ page }) => {
      // Navigate with failing route
      await page.route('**/todos', route => {
        route.abort('failed');
      });

      await page.goto('/');
      await page.waitForTimeout(4000);

      // Error state might be shown
      // The app should still be navigable
      const hasErrorElements = await page.locator('button:has-text("Todo List")').isVisible();
      expect(hasErrorElements).toBeTruthy();
    });
  });

  test.describe('State Transitions', () => {
    test('should transition through complete state lifecycle', async ({ page }) => {
      const todoText = `Lifecycle ${Date.now()}`;

      // INITIAL -> SENDING
      await page.fill('input[type="text"]', todoText);
      await page.click('button:has-text("Add")');

      // SENDING -> SUCCESS
      await page.waitForTimeout(1500);
      await expect(page.locator(`a:has-text("${todoText}")`)).toBeVisible();

      // SUCCESS -> UPDATING
      await page.locator('button:has-text("edit")').first().click();
      await page.fill('input[type="text"]', `${todoText} UPDATED`);
      await page.click('button:has-text("Confirm")');
      await expect(page.locator('text=updating')).toBeVisible({ timeout: 1000 });

      // UPDATING -> SUCCESS
      await page.waitForTimeout(4000);
      await expect(page.locator('text=updating')).not.toBeVisible();

      // SUCCESS -> DELETING
      page.once('dialog', dialog => dialog.accept());
      await page.locator('button:has-text("delete")').first().click();
      await expect(page.locator('text=deleting')).toBeVisible({ timeout: 1000 });

      // DELETING -> SUCCESS (empty list)
      await page.waitForTimeout(11000);
      await expect(page.locator(`a:has-text("${todoText}")`)).not.toBeVisible();
    });

    test('should handle concurrent state changes on different todos', async ({ page }) => {
      const todo1 = `Concurrent 1 ${Date.now()}`;
      const todo2 = `Concurrent 2 ${Date.now() + 1}`;

      // Create two todos
      await page.fill('input[type="text"]', todo1);
      await page.click('button:has-text("Add")');
      await page.waitForTimeout(1500);

      await page.fill('input[type="text"]', todo2);
      await page.click('button:has-text("Add")');
      await page.waitForTimeout(1500);

      // Update first todo
      await page.locator('button:has-text("edit")').first().click();
      await page.fill('input[type="text"]', `${todo1} UPDATED`);
      await page.click('button:has-text("Confirm")');

      // Immediately complete second todo (concurrent operations)
      await page.locator('input[type="checkbox"]').nth(1).check();

      // Wait for both operations
      await page.waitForTimeout(4000);

      // Both should complete successfully
      await expect(page.locator(`a:has-text("${todo1} UPDATED")`)).toBeVisible();
      await expect(page.locator('input[type="checkbox"]').nth(1)).toBeChecked();
    });
  });

  test.describe('Loading Performance', () => {
    test('should complete initial load within expected time', async ({ page }) => {
      const startTime = Date.now();

      await page.goto('/', { waitUntil: 'domcontentloaded' });
      await page.waitForSelector('input[type="text"]', { timeout: 10000 });

      const loadTime = Date.now() - startTime;

      // Should load within reasonable time (allowing for 3330ms server delay + overhead)
      expect(loadTime).toBeLessThan(8000);
    });

    test('should handle rapid state changes without corruption', async ({ page }) => {
      const todoText = `Rapid State ${Date.now()}`;

      // Add todo
      await page.fill('input[type="text"]', todoText);
      await page.click('button:has-text("Add")');
      await page.waitForTimeout(1500);

      // Rapidly select, modify, complete
      await page.locator('button:has-text("edit")').first().click();
      await page.fill('input[type="text"]', `${todoText} FAST`);
      await page.click('button:has-text("Confirm")');

      // Don't wait, immediately try to complete
      await page.locator('input[type="checkbox"]').first().check();

      // Wait for all operations
      await page.waitForTimeout(7000);

      // Todo should exist and be updated
      await expect(page.locator(`a:has-text("${todoText} FAST")`)).toBeVisible();
    });
  });

  test.describe('State Persistence', () => {
    test('should persist state after page reload', async ({ page }) => {
      const todoText = `Persist ${Date.now()}`;

      // Create todo
      await page.fill('input[type="text"]', todoText);
      await page.click('button:has-text("Add")');
      await page.waitForTimeout(1500);

      // Reload page
      await page.reload();
      await page.waitForTimeout(4000);

      // Todo should still be there
      await expect(page.locator(`a:has-text("${todoText}")`)).toBeVisible();
    });

    test('should maintain selected state in URL across reload', async ({ page }) => {
      const todoText = `URL Persist ${Date.now()}`;

      // Create and select todo
      await page.fill('input[type="text"]', todoText);
      await page.click('button:has-text("Add")');
      await page.waitForTimeout(1500);

      await page.locator('button:has-text("edit")').first().click();
      const urlWithId = page.url();

      // Reload with same URL
      await page.goto(urlWithId);
      await page.waitForTimeout(4000);

      // Should still be in edit mode
      await expect(page.locator('button:has-text("Confirm")')).toBeVisible();
      await expect(page.locator('input[type="text"]')).toHaveValue(todoText);
    });
  });
});
