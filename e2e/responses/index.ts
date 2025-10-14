import { expect, Page } from '@playwright/test';
import { waitForGetResponseAt, waitForPostResponseAt } from '../utils/response.utils.js';

export const expectGetAllTodosSuccess = async(page: Page) => {
  const response = await waitForGetResponseAt(page, '/todos');
  expect(response.ok()).toBe(true);
  const data = await response.json();
  expect(data).toBeDefined();
  return data;
};

export const expectPostTodoSuccess = async(page: Page) => {
  const response = await waitForPostResponseAt(page, '/todos');
  expect(response.ok()).toBe(true);
  const data = await response.json();
  expect(data).toBeDefined();
  return data;
};
