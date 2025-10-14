# Example Test Execution Output

This document shows example outputs when running the E2E test suite.

## Running All Tests

```bash
$ bun run test:e2e
```

### Expected Output

```
Running 143 tests using 1 worker

  ✓  1 vue.spec.ts:7:5 › Application Smoke Tests › should load the application root URL (2.5s)
  ✓  2 vue.spec.ts:18:5 › Application Smoke Tests › should have accessible todo input (1.2s)
  ✓  3 vue.spec.ts:29:5 › Application Smoke Tests › should display add button (1.1s)
  ✓  4 vue.spec.ts:40:5 › Application Smoke Tests › should have working navigation (1.2s)

  ✓  5 todos-composable.spec.ts:15:7 › useTodos Composable - E2E › createTodo and addTodo › should create and add a new todo with unique ID (3.8s)
  ✓  6 todos-composable.spec.ts:31:7 › useTodos Composable - E2E › createTodo and addTodo › should create multiple todos with unique IDs (5.2s)
  ✓  7 todos-composable.spec.ts:48:7 › useTodos Composable - E2E › createTodo and addTodo › should handle empty text todo creation (0.8s)

  ✓  8 todos-composable.spec.ts:58:7 › useTodos Composable - E2E › selectTodo › should select a todo and update hasSelected state (3.9s)
  ✓  9 todos-composable.spec.ts:79:7 › useTodos Composable - E2E › selectTodo › should switch selection when selecting different todo (6.1s)

  ✓ 10 todos-composable.spec.ts:104:7 › useTodos Composable - E2E › resetSelectedTodo › should reset selected todo when cancel is clicked (3.5s)

  ... (143 tests total)

  143 passed (15m 42s)

To open last HTML report run:

  bunx playwright show-report
```

## Running Specific Test File

```bash
$ bunx playwright test e2e/todos-composable.spec.ts
```

### Expected Output

```
Running 45 tests using 1 worker

  ✓  1 todos-composable.spec.ts:15:7 › useTodos Composable - E2E › createTodo and addTodo › should create and add a new todo with unique ID (3.8s)
  ✓  2 todos-composable.spec.ts:31:7 › useTodos Composable - E2E › createTodo and addTodo › should create multiple todos with unique IDs (5.2s)
  ✓  3 todos-composable.spec.ts:48:7 › useTodos Composable - E2E › createTodo and addTodo › should handle empty text todo creation (0.8s)
  ✓  4 todos-composable.spec.ts:58:7 › useTodos Composable - E2E › selectTodo › should select a todo and update hasSelected state (3.9s)
  ✓  5 todos-composable.spec.ts:79:7 › useTodos Composable - E2E › selectTodo › should switch selection when selecting different todo (6.1s)
  ✓  6 todos-composable.spec.ts:104:7 › useTodos Composable - E2E › resetSelectedTodo › should reset selected todo when cancel is clicked (3.5s)
  ✓  7 todos-composable.spec.ts:129:7 › useTodos Composable - E2E › updateTodoTextById › should update selected todo text (9.2s)
  ✓  8 todos-composable.spec.ts:152:7 › useTodos Composable - E2E › updateTodoTextById › should show updating status during update (9.1s)
  ✓  9 todos-composable.spec.ts:176:7 › useTodos Composable - E2E › updateTodoTextById › should update modifiedAt timestamp (9.3s)
  ✓ 10 todos-composable.spec.ts:201:7 › useTodos Composable - E2E › completeTodo › should mark todo as completed (9.5s)

  ... (45 tests total)

  45 passed (6m 23s)
```

## Running with UI Mode

```bash
$ bunx playwright test --ui
```

### What to Expect

- Opens Playwright UI in browser at `http://localhost:...`
- Interactive test explorer showing all test files and suites
- Click any test to run it individually
- Watch mode automatically reruns tests on file changes
- Visual timeline showing each action
- Screenshots and trace viewer for debugging
- Console logs and network requests visible

### UI Features

- **Test Explorer**: Browse all tests in tree structure
- **Timeline**: See each step of test execution
- **Watch Mode**: Auto-run tests on code changes
- **Trace Viewer**: Step-by-step debugging
- **Screenshots**: Visual verification at each step
- **Network**: API calls and responses
- **Console**: Application console logs
- **Locator**: Interactive element picker

## Running in Headed Mode

```bash
$ bunx playwright test --headed
```

### What to Expect

- Browser window opens and becomes visible
- Watch the browser perform actions automatically
- See page load, inputs filled, buttons clicked
- Observe loading states and transitions
- Useful for understanding test flow
- Slower than headless but great for debugging

## Debugging a Specific Test

```bash
$ bunx playwright test --debug e2e/todos-composable.spec.ts:15
```

### What to Expect

- Opens Playwright Inspector
- Test runs step-by-step
- Can pause, resume, or step through
- Inspect page at any point
- Console available for queries
- Edit and re-run locators
- Perfect for troubleshooting failures

## Running Tests with Pattern

```bash
$ bunx playwright test -g "should create and add"
```

### Expected Output

```
Running 2 tests using 1 worker

  ✓  1 todos-composable.spec.ts:15:7 › useTodos Composable - E2E › createTodo and addTodo › should create and add a new todo with unique ID (3.8s)
  ✓  2 todos-async-state.spec.ts:85:7 › Todo Async State Management - E2E › Create/Add Todo State (SENDING) › should transition to SUCCESS after adding todo (3.2s)

  2 passed (12s)
```

## Parallel Execution (Multiple Workers)

```bash
$ bunx playwright test --workers=4
```

### Expected Output

```
Running 143 tests using 4 workers

  ✓  [chromium] › vue.spec.ts:7:5 › Application Smoke Tests › should load the application root URL
  ✓  [chromium] › vue.spec.ts:18:5 › Application Smoke Tests › should have accessible todo input
  ✓  [chromium] › vue.spec.ts:29:5 › Application Smoke Tests › should display add button
  ✓  [chromium] › todos-composable.spec.ts:15:7 › useTodos Composable - E2E › createTodo and addTodo › should create

  ... (143 tests run in parallel)

  143 passed (4m 28s)

Note: Faster execution time due to parallel workers
```

## Test Failure Example

When a test fails, you'll see:

```
  1) todos-composable.spec.ts:15:7 › useTodos Composable - E2E › createTodo and addTodo › should create and add

    Error: expect(received).toBeVisible()

    Expected: visible
    Received: hidden

    Call log:
      - expect.toBeVisible with timeout 5000ms
      - waiting for locator('a:has-text("Test Todo 1697123456789")')

      18 |       await page.waitForTimeout(1500);
      19 |
    > 20 |       await expect(page.locator(`a:has-text("${todoText}")`)).toBeVisible();
         |                                                                 ^
      21 |     });

    at e2e/todos-composable.spec.ts:20:63

  1 failed
    todos-composable.spec.ts:15:7 › useTodos Composable - E2E › createTodo and addTodo › should create and add
  142 passed (15m 12s)
```

## HTML Report

After test run completes:

```bash
$ bunx playwright show-report
```

### Report Features

- Opens in browser at `http://localhost:9323`
- Summary with pass/fail counts
- Detailed test results with timing
- Screenshots of failures
- Video recordings (if enabled)
- Trace files for debugging
- Test duration statistics
- Filterable and searchable

### Report Structure

```
Test Results
├── Summary: 143 passed, 0 failed, 0 skipped
├── Duration: 15m 42s
├── Test Files
│   ├── vue.spec.ts (4/4 passed)
│   ├── todos-composable.spec.ts (45/45 passed)
│   ├── todos-ui-elements.spec.ts (52/52 passed)
│   └── todos-async-state.spec.ts (42/42 passed)
└── Failed Tests (if any)
    └── Screenshots, traces, and error details
```

## Performance Metrics

### Average Test Duration by Type

- **Smoke Tests**: ~1-2 seconds each
- **Create/Add Tests**: ~3-4 seconds each
- **Update Tests**: ~8-10 seconds each (3330ms server delay)
- **Delete Tests**: ~12-13 seconds each (10000ms server delay)
- **State Tests**: ~4-11 seconds each (varies by operation)
- **UI Tests**: ~1-5 seconds each (depends on complexity)

### Total Execution Time

- **Sequential (1 worker)**: ~15-20 minutes
- **Parallel (4 workers)**: ~4-6 minutes
- **Parallel (8 workers)**: ~3-4 minutes

## Console Output During Tests

While tests run, you may see:

```
Starting json-server on port 8989...
JSON Server started successfully
Starting Vite dev server on port 5173...
Vite dev server started successfully

Running tests...
[Browser] IndexPage -> setup: { todos: {...}, query: {}, selectedTodo: undefined }
[Browser] IndexPage -> onMounted
[Browser] IndexPage -> loadTodosList
[Browser] useTodos -> createTodo: test task
[Browser] IndexPage -> createAndSaveTodo
[Browser] IndexPage -> processTodoSaveSuccess -> SUCCESS
...
```

## CI/CD Output Example

```bash
$ CI=true bunx playwright test
```

```
Running 143 tests using 1 worker

  ✓  1 [chromium] › vue.spec.ts:7:5 › Application Smoke Tests › should load (2.1s)
  ✓  2 [chromium] › vue.spec.ts:18:5 › Application Smoke Tests › should have input (1.0s)
  ...

  143 passed (14m 52s)

Serving HTML report at http://localhost:9323
Report saved to: playwright-report/index.html
```

## Success Indicators

✅ All tests pass
✅ No timeouts
✅ No flaky tests
✅ Consistent timing
✅ Clean console (no errors)
✅ All assertions pass
✅ Server started successfully
✅ Report generated

## Troubleshooting Output

### Port Already in Use

```
Error: listen EADDRINUSE: address already in use :::5173
```

**Solution**: Kill process on port 5173 or 8989

```bash
lsof -ti:5173 | xargs kill -9
lsof -ti:8989 | xargs kill -9
```

### Timeout Errors

```
Test timeout of 30000ms exceeded.
```

**Solution**: Increase timeout in playwright.config.ts or specific test

### Element Not Found

```
Error: locator.click: Timeout 5000ms exceeded.
waiting for locator('button:has-text("Add")')
```

**Solution**: Check if element exists, increase timeout, or verify server is running

## Useful Commands Summary

```bash
# Basic run
bun run test:e2e

# UI mode (best for development)
bunx playwright test --ui

# Headed mode
bunx playwright test --headed

# Debug mode
bunx playwright test --debug

# Specific file
bunx playwright test e2e/todos-composable.spec.ts

# Pattern match
bunx playwright test -g "should create"

# Parallel workers
bunx playwright test --workers=4

# View report
bunx playwright show-report

# Update snapshots
bunx playwright test --update-snapshots

# Show trace
bunx playwright show-trace trace.zip
```

---

**Note**: Actual execution times may vary based on system performance, network conditions, and server response times.
