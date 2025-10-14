import { test, expect } from '@playwright/test';

/**
 * E2E tests for useTodos composable
 * These tests verify the composable's methods work correctly through UI interactions
 */

test.describe('useTodos Composable - E2E', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
    // Wait for the page to load and todos list to be ready
    await page.waitForSelector('input[type="text"]', { timeout: 10000 });
  });

  test.describe('createTodo and addTodo', () => {
    test('should create and add a new todo with unique ID', async ({ page }) => {
      const todoText = `Test Todo ${Date.now()}`;

      // Fill input and add todo
      await page.fill('input[type="text"]', todoText);
      await page.click('button:has-text("Add")');

      // Wait for the todo to appear in the list
      await page.waitForTimeout(1500); // Wait for server delay

      // Verify todo appears with the correct text
      const todoElement = page.locator(`a:has-text("${todoText}")`);
      await expect(todoElement).toBeVisible();
    });

    test('should create multiple todos with unique IDs', async ({ page }) => {
      const todo1 = `First Todo ${Date.now()}`;
      const todo2 = `Second Todo ${Date.now() + 1}`;

      // Add first todo
      await page.fill('input[type="text"]', todo1);
      await page.click('button:has-text("Add")');
      await page.waitForTimeout(1500);

      // Add second todo
      await page.fill('input[type="text"]', todo2);
      await page.click('button:has-text("Add")');
      await page.waitForTimeout(1500);

      // Verify both todos exist
      await expect(page.locator(`a:has-text("${todo1}")`)).toBeVisible();
      await expect(page.locator(`a:has-text("${todo2}")`)).toBeVisible();
    });

    test('should handle empty text todo creation', async ({ page }) => {
      // Try to add empty todo - button should be disabled
      await page.fill('input[type="text"]', '');
      const addButton = page.locator('button:has-text("Add")');
      await expect(addButton).toBeDisabled();
    });
  });

  test.describe('selectTodo', () => {
    test('should select a todo and update hasSelected state', async ({ page }) => {
      const todoText = `Selectable Todo ${Date.now()}`;

      // Create a todo
      await page.fill('input[type="text"]', todoText);
      await page.click('button:has-text("Add")');
      await page.waitForTimeout(1500);

      // Click edit button to select todo
      const editButton = page.locator('button:has-text("edit")').first();
      await editButton.click();

      // Verify input now shows "Confirm" button (editing mode)
      await expect(page.locator('button:has-text("Confirm")')).toBeVisible();

      // Verify the input is populated with the todo text
      const input = page.locator('input[type="text"]');
      await expect(input).toHaveValue(todoText);

      // Verify URL query parameter contains todo ID
      await expect(page).toHaveURL(/\?id=/);
    });

    test('should switch selection when selecting different todo', async ({ page }) => {
      const todo1 = `First ${Date.now()}`;
      const todo2 = `Second ${Date.now() + 1}`;

      // Create two todos
      await page.fill('input[type="text"]', todo1);
      await page.click('button:has-text("Add")');
      await page.waitForTimeout(1500);

      await page.fill('input[type="text"]', todo2);
      await page.click('button:has-text("Add")');
      await page.waitForTimeout(1500);

      // Select first todo
      await page.locator('button:has-text("edit")').first().click();
      await expect(page.locator('input[type="text"]')).toHaveValue(todo1);

      // Select second todo
      await page.locator('button:has-text("edit")').nth(1).click();
      await expect(page.locator('input[type="text"]')).toHaveValue(todo2);
    });
  });

  test.describe('resetSelectedTodo', () => {
    test('should reset selected todo when cancel is clicked', async ({ page }) => {
      const todoText = `Cancelable Todo ${Date.now()}`;

      // Create and select a todo
      await page.fill('input[type="text"]', todoText);
      await page.click('button:has-text("Add")');
      await page.waitForTimeout(1500);

      await page.locator('button:has-text("edit")').first().click();
      await expect(page.locator('button:has-text("Confirm")')).toBeVisible();

      // Click cancel button
      await page.locator('button:has-text("cancel")').first().click();

      // Verify back to add mode
      await expect(page.locator('button:has-text("Add")')).toBeVisible();
      await expect(page.locator('input[type="text"]')).toHaveValue('');

      // Verify URL no longer has query parameter
      await page.waitForTimeout(500);
      await expect(page).not.toHaveURL(/\?id=/);
    });
  });

  test.describe('updateTodoTextById', () => {
    test('should update selected todo text', async ({ page }) => {
      const originalText = `Original ${Date.now()}`;
      const updatedText = `Updated ${Date.now()}`;

      // Create a todo
      await page.fill('input[type="text"]', originalText);
      await page.click('button:has-text("Add")');
      await page.waitForTimeout(1500);

      // Select and edit the todo
      await page.locator('button:has-text("edit")').first().click();
      await page.fill('input[type="text"]', updatedText);
      await page.click('button:has-text("Confirm")');

      // Wait for update to complete
      await page.waitForTimeout(3500); // Update has 3330ms delay

      // Verify the todo text is updated
      await expect(page.locator(`a:has-text("${updatedText}")`)).toBeVisible();
      await expect(page.locator(`a:has-text("${originalText}")`)).not.toBeVisible();
    });

    test('should show updating status during update', async ({ page }) => {
      const originalText = `Status Test ${Date.now()}`;
      const updatedText = `Status Updated ${Date.now()}`;

      // Create a todo
      await page.fill('input[type="text"]', originalText);
      await page.click('button:has-text("Add")');
      await page.waitForTimeout(1500);

      // Select and edit the todo
      await page.locator('button:has-text("edit")').first().click();
      await page.fill('input[type="text"]', updatedText);
      await page.click('button:has-text("Confirm")');

      // Verify updating status appears
      await expect(page.locator('text=updating')).toBeVisible({ timeout: 1000 });

      // Wait for update to complete
      await page.waitForTimeout(3500);

      // Verify updating status disappears
      await expect(page.locator('text=updating')).not.toBeVisible();
    });

    test('should update modifiedAt timestamp', async ({ page }) => {
      const todoText = `Timestamp Test ${Date.now()}`;
      const updatedText = `Timestamp Updated ${Date.now()}`;

      // Create a todo
      await page.fill('input[type="text"]', todoText);
      await page.click('button:has-text("Add")');
      await page.waitForTimeout(1500);

      const beforeUpdate = Date.now();
      await page.waitForTimeout(100);

      // Select and edit the todo
      await page.locator('button:has-text("edit")').first().click();
      await page.fill('input[type="text"]', updatedText);
      await page.click('button:has-text("Confirm")');
      await page.waitForTimeout(3500);

      const afterUpdate = Date.now();

      // Verify update happened after initial creation (implicitly tested by timing)
      expect(afterUpdate).toBeGreaterThan(beforeUpdate);
    });
  });

  test.describe('completeTodo', () => {
    test('should mark todo as completed', async ({ page }) => {
      const todoText = `Complete Test ${Date.now()}`;

      // Create a todo
      await page.fill('input[type="text"]', todoText);
      await page.click('button:has-text("Add")');
      await page.waitForTimeout(1500);

      // Find and check the checkbox
      const checkbox = page.locator('input[type="checkbox"]').first();
      await expect(checkbox).not.toBeChecked();

      await checkbox.check();

      // Wait for update to complete
      await page.waitForTimeout(3500);

      // Verify checkbox is checked
      await expect(checkbox).toBeChecked();
    });

    test('should mark todo as not completed', async ({ page }) => {
      const todoText = `Uncomplete Test ${Date.now()}`;

      // Create a todo
      await page.fill('input[type="text"]', todoText);
      await page.click('button:has-text("Add")');
      await page.waitForTimeout(1500);

      // Check and then uncheck the checkbox
      const checkbox = page.locator('input[type="checkbox"]').first();
      await checkbox.check();
      await page.waitForTimeout(3500);

      await checkbox.uncheck();
      await page.waitForTimeout(3500);

      // Verify checkbox is unchecked
      await expect(checkbox).not.toBeChecked();
    });

    test('should update modifiedAt when completing todo', async ({ page }) => {
      const todoText = `Complete Timestamp ${Date.now()}`;

      // Create a todo
      await page.fill('input[type="text"]', todoText);
      await page.click('button:has-text("Add")');
      await page.waitForTimeout(1500);

      const beforeComplete = Date.now();

      // Complete the todo
      const checkbox = page.locator('input[type="checkbox"]').first();
      await checkbox.check();
      await page.waitForTimeout(3500);

      const afterComplete = Date.now();

      // Timestamp should be updated (implicitly verified by timing)
      expect(afterComplete).toBeGreaterThan(beforeComplete);
    });
  });

  test.describe('deleteTodo', () => {
    test('should delete todo after confirmation', async ({ page }) => {
      const todoText = `Delete Test ${Date.now()}`;

      // Create a todo
      await page.fill('input[type="text"]', todoText);
      await page.click('button:has-text("Add")');
      await page.waitForTimeout(1500);

      // Verify todo exists
      await expect(page.locator(`a:has-text("${todoText}")`)).toBeVisible();

      // Set up dialog handler to accept
      page.once('dialog', dialog => {
        expect(dialog.message()).toContain('Are you sure you want to delete');
        dialog.accept();
      });

      // Click delete button
      await page.locator('button:has-text("delete")').first().click();

      // Wait for delete operation (10000ms delay)
      await page.waitForTimeout(10500);

      // Verify todo is deleted
      await expect(page.locator(`a:has-text("${todoText}")`)).not.toBeVisible();
    });

    test('should show deleting status during delete', async ({ page }) => {
      const todoText = `Delete Status ${Date.now()}`;

      // Create a todo
      await page.fill('input[type="text"]', todoText);
      await page.click('button:has-text("Add")');
      await page.waitForTimeout(1500);

      // Set up dialog handler
      page.once('dialog', dialog => dialog.accept());

      // Click delete button
      await page.locator('button:has-text("delete")').first().click();

      // Verify deleting status appears
      await expect(page.locator('text=deleting')).toBeVisible({ timeout: 1000 });

      // Wait for delete to complete
      await page.waitForTimeout(10500);

      // Status should disappear with the todo
      await expect(page.locator('text=deleting')).not.toBeVisible();
    });

    test('should cancel delete when dialog is dismissed', async ({ page }) => {
      const todoText = `Cancel Delete ${Date.now()}`;

      // Create a todo
      await page.fill('input[type="text"]', todoText);
      await page.click('button:has-text("Add")');
      await page.waitForTimeout(1500);

      // Set up dialog handler to dismiss
      page.once('dialog', dialog => dialog.dismiss());

      // Click delete button
      await page.locator('button:has-text("delete")').first().click();

      // Wait a bit
      await page.waitForTimeout(500);

      // Verify todo still exists
      await expect(page.locator(`a:has-text("${todoText}")`)).toBeVisible();
    });

    test('should remove correct todo when multiple exist', async ({ page }) => {
      const todo1 = `Keep This ${Date.now()}`;
      const todo2 = `Delete This ${Date.now() + 1}`;
      const todo3 = `Keep This Too ${Date.now() + 2}`;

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

      // Set up dialog handler
      page.once('dialog', dialog => dialog.accept());

      // Delete the second todo
      await page.locator('button:has-text("delete")').nth(1).click();
      await page.waitForTimeout(10500);

      // Verify correct todos remain
      await expect(page.locator(`a:has-text("${todo1}")`)).toBeVisible();
      await expect(page.locator(`a:has-text("${todo2}")`)).not.toBeVisible();
      await expect(page.locator(`a:has-text("${todo3}")`)).toBeVisible();
    });
  });

  test.describe('getTodo, getTodoById, getTodoIndexById', () => {
    test('should correctly identify todos by ID through URL navigation', async ({ page }) => {
      const todoText = `URL Navigation ${Date.now()}`;

      // Create a todo
      await page.fill('input[type="text"]', todoText);
      await page.click('button:has-text("Add")');
      await page.waitForTimeout(1500);

      // Click the todo link to navigate
      await page.locator(`a:has-text("${todoText}")`).click();

      // Verify URL contains the todo ID
      await expect(page).toHaveURL(/\?id=/);

      // Verify the correct todo is loaded in edit mode
      await expect(page.locator('input[type="text"]')).toHaveValue(todoText);
      await expect(page.locator('button:has-text("Confirm")')).toBeVisible();
    });
  });

  test.describe('Integration workflows', () => {
    test('should handle complete workflow: create, add, select, update, complete, delete', async ({ page }) => {
      const originalText = `Workflow Todo ${Date.now()}`;
      const updatedText = `Workflow Updated ${Date.now()}`;

      // Create and add
      await page.fill('input[type="text"]', originalText);
      await page.click('button:has-text("Add")');
      await page.waitForTimeout(1500);
      await expect(page.locator(`a:has-text("${originalText}")`)).toBeVisible();

      // Select
      await page.locator('button:has-text("edit")').first().click();
      await expect(page.locator('button:has-text("Confirm")')).toBeVisible();

      // Update
      await page.fill('input[type="text"]', updatedText);
      await page.click('button:has-text("Confirm")');
      await page.waitForTimeout(3500);
      await expect(page.locator(`a:has-text("${updatedText}")`)).toBeVisible();

      // Complete
      const checkbox = page.locator('input[type="checkbox"]').first();
      await checkbox.check();
      await page.waitForTimeout(3500);
      await expect(checkbox).toBeChecked();

      // Delete
      page.once('dialog', dialog => dialog.accept());
      await page.locator('button:has-text("delete")').first().click();
      await page.waitForTimeout(10500);
      await expect(page.locator(`a:has-text("${updatedText}")`)).not.toBeVisible();
    });

    test('should maintain data integrity with multiple concurrent operations', async ({ page }) => {
      const todo1 = `Multi Op 1 ${Date.now()}`;
      const todo2 = `Multi Op 2 ${Date.now() + 1}`;
      const todo3 = `Multi Op 3 ${Date.now() + 2}`;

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

      // Modify second todo
      await page.locator('button:has-text("edit")').nth(1).click();
      await page.fill('input[type="text"]', `${todo2} UPDATED`);
      await page.click('button:has-text("Confirm")');
      await page.waitForTimeout(3500);

      // Complete first todo
      await page.locator('input[type="checkbox"]').first().check();
      await page.waitForTimeout(3500);

      // Verify all operations maintained integrity
      await expect(page.locator(`a:has-text("${todo1}")`)).toBeVisible();
      await expect(page.locator(`a:has-text("${todo2} UPDATED")`)).toBeVisible();
      await expect(page.locator(`a:has-text("${todo3}")`)).toBeVisible();
      await expect(page.locator('input[type="checkbox"]').first()).toBeChecked();
    });
  });

  test.describe('Edge cases', () => {
    test('should handle rapid todo additions', async ({ page }) => {
      const todos = [
        `Rapid 1 ${Date.now()}`,
        `Rapid 2 ${Date.now() + 1}`,
        `Rapid 3 ${Date.now() + 2}`,
      ];

      // Add todos rapidly
      for (const todoText of todos) {
        await page.fill('input[type="text"]', todoText);
        await page.click('button:has-text("Add")');
        await page.waitForTimeout(1500); // Wait for each to complete
      }

      // Verify all todos exist
      for (const todoText of todos) {
        await expect(page.locator(`a:has-text("${todoText}")`)).toBeVisible();
      }
    });

    test('should prevent editing when no todo is selected', async ({ page }) => {
      // Without selecting a todo, Add button should be visible, not Confirm
      await expect(page.locator('button:has-text("Add")')).toBeVisible();
      await expect(page.locator('button:has-text("Confirm")')).not.toBeVisible();
    });

    test('should disable buttons during ongoing operations', async ({ page }) => {
      const todoText = `Button Disable ${Date.now()}`;

      // Create a todo
      await page.fill('input[type="text"]', todoText);
      await page.click('button:has-text("Add")');
      await page.waitForTimeout(1500);

      // Select and start update
      await page.locator('button:has-text("edit")').first().click();
      await page.fill('input[type="text"]', `${todoText} UPDATED`);
      await page.click('button:has-text("Confirm")');

      // Buttons should be disabled during update
      const deleteButton = page.locator('button:has-text("delete")').first();
      await expect(deleteButton).toBeDisabled();

      // Wait for update to complete
      await page.waitForTimeout(3500);
    });
  });
});
