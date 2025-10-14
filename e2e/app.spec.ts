import { test, expect } from '@playwright/test';
import {
  getApplicationTestElements,
  getIndexPageTestElements,
  getTodoInteractiveElements,
} from './elements/index.js';
import { expectGetAllTodosSuccess, expectPostTodoSuccess } from './responses/index.js';

/**
 * Basic smoke tests for the application
 */
test.describe('Application Initial Tests', () => {
  test.beforeEach(async ({ page }) => {
    // Navigate to root and wait for successful /todos data request
    await page.goto('/');

    const { loadingIndicator } = getIndexPageTestElements(page);
    await expect(loadingIndicator).toBeVisible();
    await expectGetAllTodosSuccess(page);
  });

  test('should load the application initial list with todos', async ({ page }) => {
    await expect(page.locator('header')).toBeVisible();
    await expect(page.locator('main')).toBeVisible();

    const { loadingIndicator } = getIndexPageTestElements(page);
    const { headerTitle } = getApplicationTestElements(page);

    await expect(headerTitle).toHaveText('List');
    await expect(loadingIndicator).toBeHidden();
  });

  test('input todo text from input UI and expect it in the list', async ({ page }) => {
    // Test implementation here
    const {
      todoInput,
      todoList,
      dataStateProcessingIcon,
    } = getTodoInteractiveElements(page);

    const todoText = `New Todo ${Date.now()}`;

    await todoInput.fill(todoText);
    await todoInput.press('Enter');

    await expect(dataStateProcessingIcon).toBeVisible();
    await expect(todoInput).toBeDisabled();

    const createdTodo = await expectPostTodoSuccess(page);

    expect(createdTodo.text).toBe(todoText);

    await expect(todoInput).toBeEnabled();

    await expect(page.getByTestId('todo-item-text').last()).toHaveText(todoText);
    await expect(todoList.locator('li').last().getByTestId('todo-item-text')).toHaveText(todoText);
  });
});
