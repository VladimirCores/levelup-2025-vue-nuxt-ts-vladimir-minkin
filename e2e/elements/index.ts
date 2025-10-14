import { Page } from '@playwright/test';

export const getApplicationTestElements = (page: Page) => {
  return {
    headerTitle: page.getByTestId('header-title'),
  };
};

export const getIndexPageTestElements = (page: Page) => {
  return {
    loadingIndicator: page.getByTestId('loading-indicator'),
  };
};

export const getTodoInteractiveElements = (page: Page) => {
  return {
    todoInput: page.getByTestId('todo-input'),
    todoList: page.getByTestId('todo-list'),
    dataStateProcessingIcon: page.getByTestId('data-state-processing-icon'),
  };
};
