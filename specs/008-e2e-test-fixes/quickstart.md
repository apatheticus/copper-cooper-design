# Quickstart: E2E Test Fixes

**Feature**: 008-e2e-test-fixes
**Estimated Effort**: 2-4 hours
**Risk Level**: Low

## Prerequisites

- Node.js installed
- Project dependencies installed (`npm install`)
- Playwright browsers installed (`npx playwright install`)

## Quick Verification

```bash
# Run all E2E tests to see current failures
npm run test:e2e

# Run specific test file
npx playwright test tests/e2e/journeys/navigation.spec.ts

# Run with UI mode for debugging
npx playwright test --ui
```

## Implementation Order

### Phase 1: Navigation Aria-Labels (UI Changes)

**Files**: `src/components/layout/Navbar.tsx`, `src/components/layout/Sidebar.tsx`

1. Add `aria-label="Main navigation"` to Navbar's `<nav>` element
2. Add `aria-label="Sidebar navigation"` to Sidebar's main `<nav>`
3. Add `aria-label="Settings navigation"` to Sidebar's settings section (if separate nav)

**Verify**: Run accessibility audit in browser DevTools

### Phase 2: Fix Selector Patterns in Tests

**Files**: `tests/e2e/journeys/*.spec.ts`

Priority order:

1. **navigation.spec.ts** - URL patterns, navigation selectors
2. **animations.spec.ts** - Text selectors, body visibility
3. **charts.spec.ts** - SVG element selectors
4. **ui-components.spec.ts** - Button/component selectors

### Phase 3: Verify All Tests Pass

```bash
# Full test run
npm run test:e2e

# Should see: 155 passed, 0 failed
```

## Common Fixes Reference

### Strict Mode Violations

```typescript
// Before
page.getByText('Zero Effort')

// After
page.getByText('Zero Effort', { exact: true })
// OR
page.locator('.hero').getByText('Zero Effort')
```

### Navigation Selectors

```typescript
// Before
page.getByRole('navigation')

// After
page.getByRole('navigation', { name: /main/i })
```

### URL Patterns

```typescript
// Before
await expect(page).toHaveURL(/styleguide/i)

// After
await expect(page).toHaveURL(/style-guide/i)
```

### Body Visibility with Lenis

```typescript
// Before
await expect(page.locator('body')).toBeVisible()

// After
await expect(page.locator('html')).toBeVisible()
// OR
await page.waitForLoadState('domcontentloaded')
```

## Debugging Tips

1. **Find actual accessible names**:

   ```javascript
   // In browser console
   document.querySelectorAll('nav').forEach(n => console.log(n.getAttribute('aria-label')))
   ```

2. **Check selector uniqueness**:

   ```typescript
   const count = await page.locator('YOUR_SELECTOR').count()
   console.log(`Selector matches ${count} elements`)
   ```

3. **Use Playwright Inspector**:

   ```bash
   npx playwright test --debug
   ```

## Success Criteria

- [ ] `npm run test:e2e` passes all 155 tests
- [ ] No strict mode violations in test output
- [ ] Navigation landmarks have unique aria-labels
- [ ] All tests complete within timeout limits
