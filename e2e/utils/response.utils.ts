import { Page } from '@playwright/test';

const waitForResponseAt = (page: Page, at: string, status: string) => page.waitForResponse(response =>
  response.url().includes(at) && response.request().method() === status,
);

export const waitForGetResponseAt = (page: Page, at: string) => waitForResponseAt(page, at, 'GET');
export const waitForPostResponseAt = (page: Page, at: string) => waitForResponseAt(page, at, 'POST');
