# Quickstart: E2E Test Plan

**Feature**: 006-e2e-test-plan
**Date**: 2025-12-14

This guide helps developers get started with running and extending the test suite.

---

## Prerequisites

- Node.js 18+
- npm 9+
- Project dependencies installed (`npm install`)

---

## Quick Commands

### Run All Tests (Primary Command)

```bash
npm run e2e
```

This single command runs the complete test suite and generates a task file at `tests/e2e/tasks-YYYYMMDD-##.md`.

### Individual Test Types

```bash
# Unit, Component, Integration tests (Vitest)
npm run test

# Watch mode for development
npm run test -- --watch

# Coverage report
npm run test:coverage

# E2E browser tests (Playwright)
npm run test:e2e

# Accessibility tests only
npm run test:a11y

# Performance tests (Lighthouse)
npm run test:perf
```

---

## Understanding the Output

### Task File Location

After running `npm run e2e`, find the task file at:

```text
tests/e2e/tasks-YYYYMMDD-##.md
```

Example: `tests/e2e/tasks-20251214-01.md`

### Task Format

Each task follows this structure:

```markdown
- [ ] **T001** [Critical] Button click handler fails when disabled
  - **Issue**: onClick event fires even when disabled=true
  - **Solution**: Add early return in click handler when disabled
  - **Source**: tests/components/ui/Button.test.tsx:45
```

### Severity Levels

| Severity | Meaning | Action Required |
|----------|---------|-----------------|
| Critical | Blocks release | Must fix before merge |
| Major | Should fix | Fix before release |
| Minor | Nice to fix | Address when time permits |

---

## Writing New Tests

### Unit Tests

Location: `tests/unit/`

```typescript
// tests/unit/lib/utils.test.ts
import { describe, it, expect } from 'vitest'
import { cn } from '@/lib/utils'

describe('cn utility', () => {
  it('merges class names', () => {
    expect(cn('foo', 'bar')).toBe('foo bar')
  })

  it('handles conditional classes', () => {
    expect(cn('foo', false && 'bar', 'baz')).toBe('foo baz')
  })
})
```

### Component Tests

Location: `tests/components/`

```typescript
// tests/components/ui/Button.test.tsx
import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { Button } from '@/components/ui/Button'

describe('Button', () => {
  it('renders with text', () => {
    render(<Button>Click me</Button>)
    expect(screen.getByRole('button', { name: 'Click me' })).toBeInTheDocument()
  })

  it('calls onClick when clicked', async () => {
    const onClick = vi.fn()
    render(<Button onClick={onClick}>Click</Button>)

    await userEvent.click(screen.getByRole('button'))
    expect(onClick).toHaveBeenCalledOnce()
  })

  it('is accessible', async () => {
    const { container } = render(<Button>Accessible</Button>)
    const results = await axe(container)
    expect(results).toHaveNoViolations()
  })
})
```

### E2E Tests

Location: `tests/e2e/journeys/`

```typescript
// tests/e2e/journeys/navigation.spec.ts
import { test, expect } from '@playwright/test'

test.describe('Navigation', () => {
  test('navigates from landing to dashboard', async ({ page }) => {
    await page.goto('/')
    await expect(page).toHaveTitle(/Copper Cooper/)

    await page.click('text=Dashboard')
    await expect(page).toHaveURL('/dashboard')
  })
})
```

### Accessibility Tests

Location: `tests/e2e/journeys/` (tagged with @a11y)

```typescript
// tests/e2e/journeys/accessibility.spec.ts
import { test, expect } from '@playwright/test'
import AxeBuilder from '@axe-core/playwright'

test.describe('Accessibility @a11y', () => {
  test('landing page has no violations', async ({ page }) => {
    await page.goto('/')
    const results = await new AxeBuilder({ page }).analyze()
    expect(results.violations).toEqual([])
  })

  test('dashboard page has no violations', async ({ page }) => {
    await page.goto('/dashboard')
    const results = await new AxeBuilder({ page }).analyze()
    expect(results.violations).toEqual([])
  })
})
```

---

## Test Organization

### Directory Structure

```text
tests/
├── setup/              # Test configuration
├── mocks/              # MSW handlers and mock data
├── fixtures/           # Shared test data
├── utils/              # Test utilities and reporters
├── unit/               # Pure function tests
├── components/         # Component tests (by category)
│   ├── ui/
│   ├── charts/
│   └── animations/
├── integration/        # Page-level tests
├── e2e/                # Browser tests + task output
├── a11y/               # Accessibility configuration
├── perf/               # Lighthouse configuration
└── artifacts/          # Generated reports and traces
```

### Naming Conventions

| Pattern | Description |
|---------|-------------|
| `*.test.ts` | Vitest tests |
| `*.test.tsx` | React component tests |
| `*.spec.ts` | Playwright e2e tests |

---

## Debugging Failures

### Vitest

```bash
# Run specific test file
npm run test -- tests/components/ui/Button.test.tsx

# Run tests matching pattern
npm run test -- --grep "Button"

# Debug mode
npm run test -- --inspect-brk
```

### Playwright

```bash
# Run with UI mode
npx playwright test --ui

# Run specific test
npx playwright test navigation.spec.ts

# Show browser (headed mode)
npx playwright test --headed

# Generate trace for all tests
npx playwright test --trace on
```

### View Artifacts

After test failures, find diagnostics in `tests/artifacts/`:

- **Screenshots**: `tests/artifacts/screenshots/`
- **Traces**: `tests/artifacts/traces/` (view with `npx playwright show-trace`)
- **Videos**: `tests/artifacts/videos/`
- **Lighthouse reports**: `tests/artifacts/lighthouse/`

---

## CI Integration

### PR Checks (Fast)

The CI pipeline runs a smoke subset on every PR:

- Unit tests
- Component tests
- E2E smoke tests
- Accessibility gates

Target: < 5 minutes

### Nightly Regression (Full)

Nightly runs include:

- Full test suite
- Extended Lighthouse runs (3 iterations per URL)
- Full e2e regression suite

---

## Extending Coverage

### Adding a New Component Test

1. Create test file: `tests/components/ui/NewComponent.test.tsx`
2. Import component and test utilities
3. Test render states, interactions, and accessibility
4. Run tests to verify

### Adding a New E2E Journey

1. Create spec file: `tests/e2e/journeys/new-journey.spec.ts`
2. Define user flow with page interactions
3. Add assertions for expected outcomes
4. Run with `npm run test:e2e`

### Adding Accessibility Exceptions

If a known issue must be temporarily allowed:

1. Document in `tests/a11y/KNOWN_ISSUES.md`
2. Add exclusion rule in test configuration
3. Include remediation timeline and owner

---

## Troubleshooting

### Common Issues

| Issue | Solution |
|-------|----------|
| "Browser not installed" | Run `npx playwright install chromium` |
| Tests timeout | Increase timeout in config or check for infinite loops |
| Coverage too low | Add tests for uncovered code paths |
| Flaky tests | Check for race conditions, add proper waits |

### Getting Help

- Check existing tests for patterns
- Review [research.md](./research.md) for technology decisions
- Review [data-model.md](./data-model.md) for entity definitions
