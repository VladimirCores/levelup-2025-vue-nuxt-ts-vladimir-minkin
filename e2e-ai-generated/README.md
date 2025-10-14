# E2E Tests Documentation

This directory contains comprehensive end-to-end tests for the Todo application using Playwright.

## Test Structure

The E2E tests are organized into separate files based on their focus areas:

### 1. `vue.spec.ts` - Smoke Tests
Basic smoke tests to verify the application loads correctly and core elements are accessible.

**Tests:**
- Application loads at root URL
- Basic page structure (header, main content)
- Input field and Add button accessibility
- Navigation functionality

### 2. `todos-composable.spec.ts` - Composable Methods Tests
Tests for the `useTodos` composable methods through UI interactions.

**Coverage:**
- **createTodo & addTodo**: Creating and adding new todos with unique IDs
- **selectTodo**: Selecting todos and updating `hasSelected` state
- **resetSelectedTodo**: Resetting selection via cancel button
- **updateTodoTextById**: Updating todo text and modifiedAt timestamps
- **completeTodo**: Marking todos as completed/uncompleted
- **deleteTodo**: Deleting todos with confirmation dialogs
- **getTodo, getTodoById, getTodoIndexById**: Retrieving todos by index or ID
- **Integration workflows**: Complete CRUD operations
- **Edge cases**: Rapid additions, disabled states, validation

### 3. `todos-ui-elements.spec.ts` - Visual Elements Tests
Tests for UI components, layout, and visual interactions.

**Coverage:**
- **Page Layout**: Header, main content, input section
- **Input Field**: Placeholder text, keyboard events (Enter key), clearing behavior
- **Add Button**: Text changes (Add/Confirm), enabled/disabled states
- **Todo List Items**: Structure, ordering, clickable links
- **Checkboxes**: Initial state, toggling, disabled states
- **Action Buttons**: Edit, Delete, Cancel buttons with proper styling
- **Status Indicators**: "updating" and "deleting" badges
- **Reload Button**: Functionality and disabled states
- **URL Query Parameters**: Selection state in URL
- **Responsive Behavior**: Different viewport sizes
- **Accessibility**: Form elements, clickable buttons
- **Visual Feedback**: Loading indicators, disabled states

### 4. `todos-async-state.spec.ts` - Async State Management Tests
Tests for server request processing, loading states, and state transitions.

**Coverage:**
- **Initial Loading (LOADING state)**: 3330ms delay on initial data fetch
- **Create/Add (SENDING state)**: 1000ms delay on todo creation
- **Update (UPDATING state)**: 3330ms delay on todo updates
- **Delete (DELETING state)**: 10000ms delay on todo deletion
- **Reload/Refresh (LOADING state)**: Reloading todo list
- **Error Handling**: Network errors, failed requests
- **State Transitions**: Complete lifecycle (LOADING → SENDING → UPDATING → DELETING)
- **Concurrent Operations**: Multiple simultaneous state changes
- **Loading Performance**: Timing and performance metrics
- **State Persistence**: Data persistence across page reloads

## Server Delays

The application uses intentional delays to simulate real-world network conditions:

| Operation | Delay | State |
|-----------|-------|-------|
| Initial Load (getAll) | 3330ms | LOADING |
| Create Todo (save) | 1000ms | SENDING |
| Update Todo (update) | 3330ms | UPDATING |
| Delete Todo (deleteById) | 10000ms | DELETING |

## Running the Tests

### Run all E2E tests:
```bash
bun run test:e2e
```

### Run specific test file:
```bash
bunx playwright test e2e/todos-composable.spec.ts
bunx playwright test e2e/todos-ui-elements.spec.ts
bunx playwright test e2e/todos-async-state.spec.ts
```

### Run tests in headed mode (visible browser):
```bash
bunx playwright test --headed
```

### Run tests with UI mode:
```bash
bunx playwright test --ui
```

### Debug specific test:
```bash
bunx playwright test --debug e2e/todos-composable.spec.ts
```

## Test Configuration

Configuration is defined in `playwright.config.ts`:
- **Base URL**: `http://localhost:5173` (dev) / `http://localhost:4173` (CI)
- **Timeout**: 30 seconds per test
- **Expect Timeout**: 5 seconds
- **Browser**: Chromium (Desktop Chrome)
- **Headless**: Only on CI systems
- **Web Servers**: Automatically starts json-server (port 8989) and Vite dev server

## Writing New Tests

### Best Practices

1. **Use Descriptive Test Names**: Clearly state what is being tested
   ```typescript
   test('should update selected todo text', async ({ page }) => {
     // test implementation
   });
   ```

2. **Wait for Operations**: Account for server delays
   ```typescript
   await page.waitForTimeout(1500); // After 1000ms save operation
   await page.waitForTimeout(4000); // After 3330ms update operation
   await page.waitForTimeout(11000); // After 10000ms delete operation
   ```

3. **Use Unique Identifiers**: Prevent test interference
   ```typescript
   const todoText = `Test Todo ${Date.now()}`;
   ```

4. **Handle Dialogs**: Set up handlers before triggering
   ```typescript
   page.once('dialog', dialog => dialog.accept());
   await page.click('button:has-text("delete")');
   ```

5. **Check Multiple States**: Verify state transitions
   ```typescript
   // Before operation
   await expect(element).toBeVisible();

   // During operation (if timing allows)
   await expect(loadingIndicator).toBeVisible();

   // After operation
   await expect(element).toHaveText('Updated');
   ```

### Common Patterns

#### Creating a Todo:
```typescript
await page.fill('input[type="text"]', 'My Todo');
await page.click('button:has-text("Add")');
await page.waitForTimeout(1500); // Wait for server
await expect(page.locator('a:has-text("My Todo")')).toBeVisible();
```

#### Updating a Todo:
```typescript
await page.locator('button:has-text("edit")').first().click();
await page.fill('input[type="text"]', 'Updated Text');
await page.click('button:has-text("Confirm")');
await page.waitForTimeout(4000); // Wait for server
```

#### Deleting a Todo:
```typescript
page.once('dialog', dialog => dialog.accept());
await page.locator('button:has-text("delete")').first().click();
await page.waitForTimeout(11000); // Wait for server
```

## Troubleshooting

### Tests are Failing Intermittently
- Increase wait timeouts to account for slower systems
- Check if server delays need adjustment
- Verify the dev server is running properly

### "Element not found" Errors
- Ensure proper wait conditions before assertions
- Check if element selectors match the current DOM
- Verify the page has fully loaded

### Dialog Handling Issues
- Set up dialog handlers BEFORE triggering the action
- Use `page.once()` instead of `page.on()` for single-use handlers

### State Synchronization Issues
- Account for all server delays in tests
- Verify state transitions complete before next action
- Check for race conditions in concurrent operations

## Coverage Summary

- ✅ **Composable Methods**: All `useTodos` methods tested through UI
- ✅ **Visual Elements**: All UI components and interactions covered
- ✅ **Async Operations**: All server request states and transitions tested
- ✅ **State Management**: Complete state lifecycle verified
- ✅ **Error Handling**: Network errors and edge cases covered
- ✅ **Integration Flows**: Full CRUD workflows tested
- ✅ **Accessibility**: Basic accessibility checks included
- ✅ **Performance**: Loading times and rapid operations tested

## Total Test Count

- **Smoke Tests**: 4 tests
- **Composable Tests**: ~45 tests
- **UI Elements Tests**: ~50 tests
- **Async State Tests**: ~40 tests

**Total**: ~140 comprehensive E2E tests
