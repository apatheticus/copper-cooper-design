# Test Plan Maintenance Guide

> **Purpose**: Documents how to maintain and update the test suite as the application evolves.
> **Audience**: Developers, QA engineers, and maintainers

## Overview

This guide covers the procedures for keeping the test suite healthy and aligned with application changes. Following these guidelines ensures consistent test quality and prevents technical debt accumulation.

---

## When to Update Tests

### 1. Adding New Features

**Trigger**: New component, page, or functionality added

**Steps:**
1. Create test file in appropriate directory:
   - New UI component → `tests/components/ui/ComponentName.test.tsx`
   - New chart → `tests/components/charts/ChartName.test.tsx`
   - New animation → `tests/components/animations/AnimationName.test.tsx`
   - New page → `tests/integration/pages/PageName.integration.test.tsx`
   - New E2E journey → `tests/e2e/journeys/journey-name.spec.ts`

2. Add test cases following existing patterns:
   ```typescript
   describe('ComponentName', () => {
     it('should render correctly', () => { /* ... */ });
     it('should handle user interaction', () => { /* ... */ });
     it('should be accessible', () => { /* ... */ });
   });
   ```

3. Update documentation:
   - Add to `APP_INVENTORY.md` component list
   - Add to `TRACEABILITY_MATRIX.md` if covering new requirements

### 2. Modifying Existing Features

**Trigger**: Component props, behavior, or styling changed

**Steps:**
1. Review existing tests for the modified component
2. Update test expectations to match new behavior
3. Add new test cases for new functionality
4. Remove obsolete test cases for removed functionality
5. Run tests locally to verify changes

**Example:**
```typescript
// Before: Button had 'primary' variant
it('should apply primary variant styles', () => {
  render(<Button variant="primary">Click</Button>);
  expect(screen.getByRole('button')).toHaveClass('btn-primary');
});

// After: Button renamed to 'default' variant
it('should apply default variant styles', () => {
  render(<Button variant="default">Click</Button>);
  expect(screen.getByRole('button')).toHaveClass('btn-default');
});
```

### 3. Removing Features

**Trigger**: Component, page, or functionality removed

**Steps:**
1. Delete the corresponding test file(s)
2. Remove references from E2E journeys
3. Update `APP_INVENTORY.md` to remove the component
4. Update `TRACEABILITY_MATRIX.md` to remove mappings
5. Search codebase for any remaining test references

### 4. Adding New Routes

**Trigger**: New page or route added to the application

**Steps:**
1. Create integration test:
   ```typescript
   // tests/integration/pages/NewPage.integration.test.tsx
   describe('NewPage', () => {
     it('should render page content', () => { /* ... */ });
   });
   ```

2. Add E2E navigation tests:
   ```typescript
   // In navigation.spec.ts
   test('should navigate to new page', async ({ page }) => {
     await page.getByRole('link', { name: /new page/i }).click();
     await expect(page).toHaveURL(/new-page/);
   });
   ```

3. Add accessibility tests:
   ```typescript
   // In accessibility.spec.ts
   test('should have no a11y violations on new page', async ({ page }) => {
     await page.goto('/new-page');
     const results = await getAxeBuilder(page).analyze();
     expect(results.violations).toEqual([]);
   });
   ```

4. Update Lighthouse configuration:
   ```javascript
   // lighthouserc.cjs
   url: [
     'http://localhost:4173/',
     'http://localhost:4173/dashboard',
     'http://localhost:4173/new-page',  // Add new route
   ],
   ```

5. Update documentation in `APP_INVENTORY.md`

---

## Test Directory Structure

```
tests/
├── setup/                 # Test configuration
│   └── vitest.setup.ts    # Test environment setup
├── mocks/                 # API mocking
│   ├── handlers.ts        # MSW request handlers
│   └── server.ts          # MSW server setup
├── fixtures/              # Test data
│   └── test-data.ts       # Shared test data builders
├── utils/                 # Test utilities
│   ├── render.tsx         # Custom render with providers
│   └── task-reporter.ts   # Task file generation
├── unit/                  # Unit tests
│   └── lib/               # Tests for src/lib/
├── components/            # Component tests
│   ├── ui/                # Tests for src/components/ui/
│   ├── charts/            # Tests for src/components/charts/
│   └── animations/        # Tests for src/components/animations/
├── integration/           # Integration tests
│   └── pages/             # Page-level tests
├── e2e/                   # E2E browser tests
│   ├── journeys/          # Playwright test files
│   └── tasks-*.md         # Generated task files
├── a11y/                  # Accessibility
│   └── KNOWN_ISSUES.md    # Documented exceptions
├── plan/                  # Documentation
│   ├── APP_INVENTORY.md   # Application inventory
│   ├── FORMAL_TEST_PLAN.md
│   ├── TRACEABILITY_MATRIX.md
│   ├── TRIAGE_GUIDE.md
│   └── MAINTENANCE_GUIDE.md
└── artifacts/             # Test outputs
    ├── playwright-report/
    ├── lighthouse/
    └── test-results/
```

---

## Adding New Test Types

### Adding a New E2E Journey

1. Create the spec file:
   ```bash
   touch tests/e2e/journeys/new-journey.spec.ts
   ```

2. Follow the existing pattern:
   ```typescript
   import { test, expect } from '@playwright/test';

   test.describe('New Journey Name', () => {
     test.beforeEach(async ({ page }) => {
       await page.goto('/');
     });

     test('should complete primary flow', async ({ page }) => {
       // Test steps
     });
   });
   ```

3. Add to `test:e2e` scope (automatic if in `journeys/` directory)

### Adding Mock API Endpoints

1. Add handler to `tests/mocks/handlers.ts`:
   ```typescript
   import { http, HttpResponse } from 'msw';

   export const handlers = [
     // Existing handlers...
     http.get('/api/new-endpoint', () => {
       return HttpResponse.json({ data: 'mock' });
     }),
   ];
   ```

2. Use in integration tests:
   ```typescript
   import { server } from '../../mocks/server';
   import { http, HttpResponse } from 'msw';

   beforeEach(() => {
     server.use(
       http.get('/api/specific', () => {
         return HttpResponse.json({ specific: 'data' });
       })
     );
   });
   ```

### Adding Test Fixtures

1. Add builder to `tests/fixtures/test-data.ts`:
   ```typescript
   export function createMockNewEntity(overrides = {}) {
     return {
       id: 'test-id',
       name: 'Test Name',
       ...overrides,
     };
   }
   ```

2. Use in tests:
   ```typescript
   import { createMockNewEntity } from '../../fixtures/test-data';

   const entity = createMockNewEntity({ name: 'Custom Name' });
   ```

---

## Documentation Updates Checklist

When making significant test changes, update these documents:

- [ ] **APP_INVENTORY.md** - Component/route additions or removals
- [ ] **TRACEABILITY_MATRIX.md** - New requirement coverage
- [ ] **KNOWN_ISSUES.md** - New accessibility exceptions
- [ ] **quickstart.md** - New test commands or procedures
- [ ] **FORMAL_TEST_PLAN.md** - Scope or strategy changes

---

## Keeping Tests Healthy

### Regular Maintenance Tasks

| Task | Frequency | Owner |
|------|-----------|-------|
| Run full test suite | Daily (nightly CI) | CI System |
| Review flaky tests | Weekly | Developer |
| Update dependencies | Monthly | Tech Lead |
| Review coverage gaps | Monthly | QA Lead |
| Audit known issues | Quarterly | QA Lead |
| Update documentation | Per feature | Developer |

### Identifying Technical Debt

**Signs of test debt:**
- Skipped tests (`test.skip`, `it.skip`)
- Commented-out test code
- Tests that consistently need retries
- Coverage gaps in critical paths
- Outdated test descriptions

**Resolution:**
1. Create tracking issues for skipped tests
2. Schedule debt reduction sprints
3. Add coverage gates to prevent new gaps

### Handling Flaky Tests

1. **Identify**: Check CI for tests with inconsistent results
2. **Isolate**: Run test in isolation to reproduce
3. **Fix common causes**:
   - Add proper waits/assertions
   - Fix race conditions
   - Use deterministic test data
4. **Monitor**: Track after fix to confirm stability

---

## Dependency Updates

### Updating Test Frameworks

1. Check release notes for breaking changes
2. Update in a separate branch
3. Run full test suite
4. Fix any compatibility issues
5. Update documentation if APIs changed

### Key Dependencies to Monitor

| Package | Purpose | Update Frequency |
|---------|---------|-----------------|
| `vitest` | Test runner | Minor: monthly |
| `@testing-library/react` | Component testing | Minor: monthly |
| `@playwright/test` | E2E testing | Minor: monthly |
| `@axe-core/playwright` | Accessibility | Minor: quarterly |
| `@lhci/cli` | Performance | Minor: quarterly |
| `msw` | API mocking | Minor: monthly |

---

## CI Pipeline Maintenance

### Test Workflow Updates

Location: `.github/workflows/test.yml`, `.github/workflows/nightly.yml`

**When to update:**
- Adding new test types
- Changing test commands
- Updating artifact retention
- Modifying quality gates

### Adding New CI Jobs

```yaml
# In test.yml
new-test-type:
  name: New Test Type
  runs-on: ubuntu-latest
  steps:
    - uses: actions/checkout@v5
    - uses: actions/setup-node@v4
      with:
        node-version: '20'
        cache: 'npm'
    - run: npm ci
    - run: npm run new-test-command
```

---

## Versioning Test Plans

### When to Version

- Major application releases
- Significant feature additions
- Test infrastructure changes

### Version Format

Update version in `FORMAL_TEST_PLAN.md`:
```markdown
> **Version**: 1.1.0
> **Date**: January 2025
```

### Change Log

Maintain a changelog in `FORMAL_TEST_PLAN.md`:
```markdown
## Changelog

### v1.1.0 (January 2025)
- Added new E2E journey for feature X
- Updated accessibility thresholds
- Added mobile viewport tests

### v1.0.0 (December 2024)
- Initial test plan release
```

---

## Quick Reference Commands

```bash
# Run all tests
npm run e2e

# Run specific test types
npm run test              # Unit/Component (watch mode)
npm run test:coverage     # With coverage report
npm run test:e2e          # E2E browser tests
npm run test:a11y         # Accessibility tests
npm run test:perf         # Lighthouse performance

# Debug specific tests
npx vitest tests/components/ui/Button.test.tsx
npx playwright test navigation.spec.ts --debug

# Update snapshots
npx vitest -u

# Generate reports
npx playwright show-report
```
