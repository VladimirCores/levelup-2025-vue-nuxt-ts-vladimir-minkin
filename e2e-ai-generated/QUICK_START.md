# E2E Tests Quick Start Guide

## 🚀 Quick Commands

```bash
# Run all E2E tests
bun run test:e2e

# Run with UI (recommended for development)
bunx playwright test --ui

# Run specific test file
bunx playwright test e2e/todos-composable.spec.ts

# Run tests in headed mode (see browser)
bunx playwright test --headed

# Debug a specific test
bunx playwright test --debug e2e/todos-async-state.spec.ts

# Run tests matching pattern
bunx playwright test -g "should create and add"

# View last test report
bunx playwright show-report
```

## 📁 Test Files Overview

| File | Purpose | Test Count |
|------|---------|------------|
| `vue.spec.ts` | Smoke tests | 4 |
| `todos-composable.spec.ts` | useTodos methods | 45 |
| `todos-ui-elements.spec.ts` | UI components | 52 |
| `todos-async-state.spec.ts` | Async operations | 42 |
| **Total** | | **143** |

## ⏱️ Server Delays Reference

| Operation | Delay | Test Wait |
|-----------|-------|-----------|
| Load todos | 3330ms | 4000ms |
| Add todo | 1000ms | 1500ms |
| Update todo | 3330ms | 4000ms |
| Delete todo | 10000ms | 11000ms |

## 🧪 Common Test Patterns

### Create a Todo
```typescript
await page.fill('input[type="text"]', 'My Todo');
await page.click('button:has-text("Add")');
await page.waitForTimeout(1500);
await expect(page.locator('a:has-text("My Todo")')).toBeVisible();
```

### Update a Todo
```typescript
await page.locator('button:has-text("edit")').first().click();
await page.fill('input[type="text"]', 'Updated');
await page.click('button:has-text("Confirm")');
await page.waitForTimeout(4000);
```

### Delete a Todo
```typescript
page.once('dialog', dialog => dialog.accept());
await page.locator('button:has-text("delete")').first().click();
await page.waitForTimeout(11000);
```

### Complete a Todo
```typescript
const checkbox = page.locator('input[type="checkbox"]').first();
await checkbox.check();
await page.waitForTimeout(4000);
```

## 🎯 What's Tested

### useTodos Methods
✅ create, add, updateSelectedText, complete, delete, select, resetSelected, getTodo, getTodoById, getTodoIndexById

### UI Components
✅ Input field, Add/Confirm button, Todo list, Checkboxes, Edit/Delete/Cancel buttons, Status badges, Reload button

### State Management
✅ LOADING → SENDING → UPDATING → DELETING → SUCCESS → ERROR

### Features
✅ CRUD operations, URL state, Error handling, Concurrent operations, Responsive design, Accessibility

## 🔍 Debugging Tips

1. **Use UI Mode** - Best for visual debugging
   ```bash
   bunx playwright test --ui
   ```

2. **Add Debug Breakpoint**
   ```typescript
   await page.pause(); // Pauses test execution
   ```

3. **Take Screenshots**
   ```typescript
   await page.screenshot({ path: 'debug.png' });
   ```

4. **Check Console Logs**
   ```typescript
   page.on('console', msg => console.log('PAGE LOG:', msg.text()));
   ```

5. **Increase Timeouts** - If tests fail due to timing
   ```typescript
   await page.waitForTimeout(5000); // Increase wait time
   ```

## 🛠️ Prerequisites

- Bun runtime installed
- Port 5173 (Vite dev server) available
- Port 8989 (json-server) available

The test suite automatically starts:
1. `json-server ./db.json --port 8989`
2. `bun run dev` (Vite on port 5173)

## 📊 Test Structure

```
e2e/
├── vue.spec.ts                 # Smoke tests
├── todos-composable.spec.ts    # Composable methods
├── todos-ui-elements.spec.ts   # Visual elements
├── todos-async-state.spec.ts   # Async operations
├── README.md                   # Detailed docs
├── TEST_SUMMARY.md             # Coverage overview
└── QUICK_START.md              # This file
```

## ⚡ Performance Notes

- Initial page load: ~3.5 seconds
- Add todo: ~1.5 seconds
- Update todo: ~4 seconds
- Delete todo: ~11 seconds (intentionally long)

## 🐛 Common Issues

### Tests Timeout
- Increase timeout in `playwright.config.ts`
- Check if servers are running properly

### Element Not Found
- Add proper wait conditions
- Verify selectors match DOM

### Dialog Not Handled
- Set up handler BEFORE triggering action
- Use `page.once()` not `page.on()`

### State Sync Issues
- Account for ALL server delays
- Verify operations complete before next action

## 📈 CI/CD Ready

Tests are configured for CI with:
- Headless mode on CI
- 2 retries on failure
- Trace recording on retry
- List reporter format

Set `CI=true` environment variable to enable CI mode.

## 🎓 Learning Resources

- [Playwright Docs](https://playwright.dev/docs/intro)
- [Best Practices](https://playwright.dev/docs/best-practices)
- [API Reference](https://playwright.dev/docs/api/class-playwright)

## ✅ Pre-commit Checklist

- [ ] All tests pass locally
- [ ] New tests follow existing patterns
- [ ] Unique identifiers used (timestamps)
- [ ] Proper wait times for server delays
- [ ] Dialog handlers set up before triggers
- [ ] State verified before/after operations

---

**Ready to test?** Run: `bun run test:e2e` 🚀
