# Research: End-to-End Test Plan

**Feature**: 006-e2e-test-plan
**Date**: 2025-12-14
**Status**: Complete

This document captures technology decisions and best practices research for implementing the comprehensive e2e test plan.

---

## 1. Vitest Configuration for React 19 + Vite + TypeScript

### Decision

Use **Vitest** as the test runner for unit, component, and integration tests.

### Rationale

- Native Vite integration eliminates configuration complexity
- Same transformation pipeline as development (consistent behavior)
- Built-in TypeScript support without additional setup
- Compatible with React Testing Library
- Fast execution with watch mode and HMR
- Built-in coverage reporting via v8 or istanbul

### Alternatives Considered

| Alternative | Why Rejected |
|-------------|--------------|
| Jest | Requires additional babel/ts-jest config for Vite projects, slower startup |
| Testing Library only | Not a test runner, needs Jest or Vitest |
| Mocha + Chai | More manual setup, less React ecosystem integration |

### Configuration Requirements

```typescript
// vitest.config.ts
import { defineConfig } from 'vitest/config'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  test: {
    environment: 'jsdom',
    globals: true,
    setupFiles: ['./tests/setup/vitest.setup.ts'],
    include: ['tests/**/*.{test,spec}.{ts,tsx}'],
    coverage: {
      provider: 'v8',
      reporter: ['text', 'html', 'lcov'],
      thresholds: {
        lines: 70,
        branches: 60
      }
    }
  }
})
```

---

## 2. Playwright Configuration for React SPA Testing

### Decision

Use **Playwright** for browser-based end-to-end tests.

### Rationale

- Auto-wait capabilities reduce flaky tests
- Cross-browser support (Chromium, Firefox, WebKit)
- Built-in trace viewer for debugging failures
- Screenshot and video capture on failure
- Network interception for deterministic tests
- First-class TypeScript support
- Parallel test execution

### Alternatives Considered

| Alternative | Why Rejected |
|-------------|--------------|
| Cypress | Slower execution, less flexible network control, larger bundle |
| Puppeteer | Lower-level API, no built-in test runner |
| Selenium | Legacy architecture, slower, more flaky |

### Configuration Requirements

```typescript
// playwright.config.ts
import { defineConfig, devices } from '@playwright/test'

export default defineConfig({
  testDir: './tests/e2e/journeys',
  fullyParallel: true,
  retries: 1,
  reporter: [
    ['html', { outputFolder: 'tests/artifacts/playwright-report' }],
    ['./tests/utils/task-reporter.ts']
  ],
  use: {
    baseURL: 'http://localhost:5173',
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
    video: 'on-first-retry'
  },
  projects: [
    { name: 'chromium', use: { ...devices['Desktop Chrome'] } }
  ],
  webServer: {
    command: 'npm run dev',
    url: 'http://localhost:5173',
    reuseExistingServer: !process.env.CI
  }
})
```

---

## 3. Custom Reporter for Task File Generation

### Decision

Implement a **custom Vitest/Playwright reporter** that generates markdown task files.

### Rationale

- Both Vitest and Playwright support custom reporters
- Can aggregate results from multiple test types
- Full control over output format and file naming
- Can classify severity based on test type and failure reason

### Implementation Approach

1. Create a base reporter interface for task collection
2. Implement Vitest reporter adapter for unit/component/integration failures
3. Implement Playwright reporter adapter for e2e failures
4. Create a task aggregator that combines results and generates markdown
5. Add date-based filename generation with sequential run numbers

### Key Interfaces

```typescript
interface Task {
  id: string           // T001, T002, etc.
  severity: 'Critical' | 'Major' | 'Minor'
  phase: string        // Discovery, Setup, Implementation, etc.
  issue: string        // Description of the problem
  solution: string     // Recommended fix
  source: string       // File:line where issue originated
}

interface TaskReporter {
  onTestFailure(test: TestResult): void
  onRunComplete(): Promise<void>
  generateTaskFile(tasks: Task[]): string
}
```

---

## 4. MSW Best Practices for Vite Projects

### Decision

Use **MSW (Mock Service Worker)** for API mocking in integration tests.

### Rationale

- Works at network level (realistic mocking)
- Same handlers work in browser and Node
- No need to mock fetch/axios directly
- Request interception without modifying application code
- Supports REST and GraphQL

### Alternatives Considered

| Alternative | Why Rejected |
|-------------|--------------|
| Direct fetch mocking | Less realistic, requires code changes |
| Nock | Node-only, doesn't work in browser tests |
| Mirage JS | Heavier, ORM-like features unnecessary |

### Configuration Pattern

```typescript
// tests/mocks/handlers.ts
import { http, HttpResponse } from 'msw'

export const handlers = [
  // Add handlers as needed for API mocking
]

// tests/mocks/server.ts
import { setupServer } from 'msw/node'
import { handlers } from './handlers'

export const server = setupServer(...handlers)

// tests/setup/vitest.setup.ts
import { server } from '../mocks/server'

beforeAll(() => server.listen({ onUnhandledRequest: 'error' }))
afterEach(() => server.resetHandlers())
afterAll(() => server.close())
```

**Note**: The current Copper Cooper application is a UI showcase without API calls. MSW setup is included for future extensibility but handlers will be minimal initially.

---

## 5. axe-core Integration Patterns

### Decision

Use **axe-core** via `@axe-core/playwright` for e2e a11y testing and `jest-axe` adapter for component tests.

### Rationale

- Industry standard for automated accessibility testing
- Covers WCAG 2.1 AA rules
- Integrates with both RTL and Playwright
- Clear violation reporting with remediation guidance
- Supports rule configuration and exclusions

### Alternatives Considered

| Alternative | Why Rejected |
|-------------|--------------|
| Pa11y | Less comprehensive rule coverage |
| WAVE API | Requires external service, not local |
| Manual testing only | Not scalable, misses regressions |

### Integration Patterns

**Component tests (Vitest + RTL)**:

```typescript
import { axe, toHaveNoViolations } from 'jest-axe'
import { render } from '@testing-library/react'

expect.extend(toHaveNoViolations)

test('Button is accessible', async () => {
  const { container } = render(<Button>Click me</Button>)
  const results = await axe(container)
  expect(results).toHaveNoViolations()
})
```

**E2E tests (Playwright)**:

```typescript
import AxeBuilder from '@axe-core/playwright'

test('Landing page is accessible', async ({ page }) => {
  await page.goto('/')
  const results = await new AxeBuilder({ page }).analyze()
  expect(results.violations).toEqual([])
})
```

---

## 6. Lighthouse CI Configuration

### Decision

Use **Lighthouse CI (@lhci/cli)** for performance budget enforcement.

### Rationale

- Official Google tool for Lighthouse automation
- Supports assertions against performance budgets
- Generates HTML reports for review
- CI integration with status checks
- Can run locally for development

### Alternatives Considered

| Alternative | Why Rejected |
|-------------|--------------|
| Manual Lighthouse runs | Not automated, no CI integration |
| WebPageTest | External service, more complex setup |
| Custom performance tests | Reinventing the wheel |

### Configuration

```javascript
// lighthouserc.js
module.exports = {
  ci: {
    collect: {
      url: [
        'http://localhost:5173/',
        'http://localhost:5173/dashboard',
        'http://localhost:5173/styleguide'
      ],
      numberOfRuns: 3,
      startServerCommand: 'npm run preview'
    },
    assert: {
      assertions: {
        'categories:performance': ['error', { minScore: 0.8 }],
        'categories:accessibility': ['error', { minScore: 0.9 }],
        'categories:best-practices': ['error', { minScore: 0.9 }]
      }
    },
    upload: {
      target: 'filesystem',
      outputDir: 'tests/artifacts/lighthouse'
    }
  }
}
```

---

## Dependencies Summary

### Dev Dependencies to Install

```json
{
  "devDependencies": {
    "vitest": "^2.0.0",
    "@testing-library/react": "^16.0.0",
    "@testing-library/jest-dom": "^6.0.0",
    "@testing-library/user-event": "^14.0.0",
    "jsdom": "^25.0.0",
    "msw": "^2.0.0",
    "@playwright/test": "^1.48.0",
    "@axe-core/playwright": "^4.10.0",
    "jest-axe": "^9.0.0",
    "@lhci/cli": "^0.14.0"
  }
}
```

### npm Scripts

```json
{
  "scripts": {
    "test": "vitest",
    "test:ui": "vitest --ui",
    "test:coverage": "vitest run --coverage",
    "test:e2e": "playwright test",
    "test:a11y": "playwright test --grep @a11y",
    "test:perf": "lhci autorun",
    "e2e": "npm run test:coverage && npm run test:e2e && npm run test:perf"
  }
}
```

---

## Research Status

All technical questions resolved. Ready for Phase 1 design.
