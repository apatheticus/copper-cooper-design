# Test Failure Triage Guide

> **Purpose**: Provides guidance for classifying, diagnosing, and resolving test failures.
> **FR-035**: System MUST generate TRIAGE_GUIDE.md for failure classification.

## Quick Reference

### Severity Levels

| Level | Description | Examples | Response Time |
|-------|-------------|----------|---------------|
| **Critical** | Blocks release, core functionality broken | E2E journey fails, a11y violations, build broken | Immediate |
| **Major** | Significant issue, affects users | Component test fails, performance budget exceeded | 1-2 days |
| **Minor** | Cosmetic or edge case | Unit test gap, documentation issue | Next sprint |

### Failure Sources

```
┌─────────────────────────────────────────────────────────────────┐
│ Test Type        │ Likely Cause           │ First Check         │
├─────────────────────────────────────────────────────────────────┤
│ Unit Test        │ Logic error            │ Function under test │
│ Component Test   │ Rendering/interaction  │ Component props/JSX │
│ Integration Test │ Page composition       │ Route/provider setup│
│ E2E Test         │ User flow broken       │ Browser console     │
│ A11y Test        │ WCAG violation         │ axe report details  │
│ Performance Test │ Budget exceeded        │ Lighthouse report   │
└─────────────────────────────────────────────────────────────────┘
```

---

## Triage Decision Tree

```
Test Failed
    │
    ├─► Is it a known flaky test?
    │       │
    │       ├─► Yes → Check retry passed? → Skip if retry passed
    │       │
    │       └─► No → Continue triage
    │
    ├─► Is it an infrastructure issue?
    │       │
    │       ├─► Browser not installed → Run `npx playwright install`
    │       │
    │       ├─► Server not started → Check webServer config
    │       │
    │       └─► Timeout → Check network/wait conditions
    │
    ├─► Is the failure deterministic?
    │       │
    │       ├─► Yes → Debug with provided artifacts
    │       │
    │       └─► No → Check for race conditions, timing issues
    │
    └─► What test type failed?
            │
            ├─► Unit → Check function logic
            ├─► Component → Check props, events, rendering
            ├─► Integration → Check providers, routes, data
            ├─► E2E → Check browser console, network
            ├─► A11y → Check axe violation details
            └─► Performance → Check Lighthouse audit
```

---

## Failure Types and Solutions

### 1. Unit Test Failures

**Symptoms:**
- `AssertionError: expected X to equal Y`
- `TypeError: Cannot read property 'X' of undefined`

**Common Causes:**
- Logic bug in the function under test
- Test expectations incorrect
- Missing edge case handling

**Debugging Steps:**
1. Read the assertion error message
2. Check the function's input/output
3. Add `console.log` or debugger to trace execution
4. Verify test data fixtures are correct

**Example Fix:**
```typescript
// Before: Missing null check
function formatValue(value: number) {
  return value.toFixed(2);
}

// After: Handle null/undefined
function formatValue(value: number | null) {
  return value?.toFixed(2) ?? '0.00';
}
```

---

### 2. Component Test Failures

**Symptoms:**
- `Unable to find element with role "button"`
- `Expected element to be visible`
- `fireEvent.click did not trigger handler`

**Common Causes:**
- Element not rendered (conditional rendering)
- Incorrect query selector
- Event handler not attached
- Theme/provider missing

**Debugging Steps:**
1. Check if element exists with `screen.debug()`
2. Verify correct query method (getByRole vs queryByRole)
3. Ensure render wrapper includes required providers
4. Check conditional rendering logic

**Example Fix:**
```typescript
// Before: Missing provider
render(<Button>Click</Button>);

// After: Include theme provider
render(
  <ThemeProvider>
    <Button>Click</Button>
  </ThemeProvider>
);
```

---

### 3. Integration Test Failures

**Symptoms:**
- Page doesn't render expected content
- Router navigation fails
- Context values undefined

**Common Causes:**
- Missing route configuration
- Context provider not wrapped
- Async data not loaded

**Debugging Steps:**
1. Check render utility includes all providers
2. Verify route paths match component expectations
3. Wait for async content with `findBy*` queries
4. Check mock data is correctly configured

**Example Fix:**
```typescript
// Before: Missing router context
render(<DashboardPage />);

// After: Include router wrapper
render(
  <MemoryRouter initialEntries={['/dashboard']}>
    <DashboardPage />
  </MemoryRouter>
);
```

---

### 4. E2E Test Failures

**Symptoms:**
- `Timeout waiting for selector`
- `Navigation failed`
- `Expected URL to match`

**Common Causes:**
- Server not running
- Element timing issues
- Navigation race conditions
- Network request failures

**Debugging Steps:**
1. Check screenshots in `tests/artifacts/test-results/`
2. View traces in Playwright trace viewer
3. Check browser console logs
4. Verify server is accessible

**Artifact Locations:**
- Screenshots: `tests/artifacts/test-results/*/screenshot.png`
- Traces: `tests/artifacts/test-results/*/trace.zip`
- Videos: `tests/artifacts/test-results/*/video.webm`

**Example Fix:**
```typescript
// Before: No wait for navigation
await page.click('a[href="/dashboard"]');
expect(page.url()).toContain('/dashboard');

// After: Wait for navigation
await page.click('a[href="/dashboard"]');
await page.waitForURL(/dashboard/);
expect(page.url()).toContain('/dashboard');
```

---

### 5. Accessibility Test Failures

**Symptoms:**
- `X accessibility violations found`
- `WCAG 2.1 AA violation: color-contrast`
- `Element has insufficient contrast ratio`

**Common Causes:**
- Missing ARIA attributes
- Color contrast issues
- Missing labels
- Invalid HTML structure

**Debugging Steps:**
1. Read the axe violation details
2. Check the specific element identified
3. Review WCAG success criterion
4. Check `tests/a11y/KNOWN_ISSUES.md` for documented exceptions

**Example Fix:**
```tsx
// Before: Missing accessible name
<button><Icon /></button>

// After: Add aria-label
<button aria-label="Close dialog"><Icon /></button>
```

**Known Issues Process:**
1. If violation is intentional/acceptable, document in `tests/a11y/KNOWN_ISSUES.md`
2. Add rule ID to `knownIssueRules` in `accessibility.spec.ts`
3. Create tracking issue for remediation

---

### 6. Performance Test Failures

**Symptoms:**
- `Performance score below threshold`
- `LCP exceeded budget`
- `Lighthouse assertion failed`

**Common Causes:**
- Large bundle size
- Unoptimized images
- Render-blocking resources
- Layout shifts

**Debugging Steps:**
1. Open Lighthouse HTML report in `tests/artifacts/lighthouse/`
2. Check "Opportunities" and "Diagnostics" sections
3. Review Core Web Vitals metrics
4. Compare with previous successful runs

**Example Fixes:**
```tsx
// Image optimization
<img src="hero.png" /> → <img src="hero.webp" loading="lazy" />

// Code splitting
import Dashboard from './Dashboard'; → const Dashboard = lazy(() => import('./Dashboard'));

// Layout shift prevention
<img /> → <img width="400" height="300" />
```

---

## Artifacts Reference

### Where to Find Debugging Information

| Test Type | Artifact | Location |
|-----------|----------|----------|
| Unit/Component | Console output | Terminal / CI logs |
| E2E | Screenshots | `tests/artifacts/test-results/*/` |
| E2E | Traces | `tests/artifacts/test-results/*/trace.zip` |
| E2E | Videos | `tests/artifacts/test-results/*/video.webm` |
| E2E | HTML Report | `tests/artifacts/playwright-report/index.html` |
| Performance | Lighthouse Report | `tests/artifacts/lighthouse/*.html` |
| All | Task File | `tests/e2e/tasks-YYYYMMDD-##.md` |

### Viewing Playwright Traces

```bash
npx playwright show-trace tests/artifacts/test-results/*/trace.zip
```

### Viewing Lighthouse Reports

Open the HTML file in a browser:
```bash
open tests/artifacts/lighthouse/*.html
```

---

## Common Infrastructure Issues

### Browser Installation

```
Error: browserType.launch: Executable doesn't exist
```

**Solution:**
```bash
npx playwright install chromium
```

### Server Not Starting

```
Error: Server did not start in time
```

**Solutions:**
1. Check `npm run dev` or `npm run preview` works manually
2. Increase `webServer.timeout` in `playwright.config.ts`
3. Verify port is not already in use

### CI-Specific Issues

**Problem:** Tests pass locally but fail in CI

**Checklist:**
- [ ] Check CI uses same Node.js version
- [ ] Verify dependencies are installed (`npm ci`)
- [ ] Check environment variables are set
- [ ] Review CI resource limits (memory, CPU)
- [ ] Check for timing-dependent tests

---

## Escalation Path

1. **Developer**: First attempt to fix within 2 hours
2. **Team Lead**: If blocked, escalate with artifacts
3. **QA Lead**: For systematic issues affecting multiple tests
4. **Infrastructure**: For CI/environment issues

---

## Quick Commands

```bash
# Run specific test file
npx vitest tests/components/ui/Button.test.tsx

# Run specific E2E test
npx playwright test navigation.spec.ts

# Run with debug mode
npx playwright test --debug

# View test report
npx playwright show-report

# Run tests with verbose output
npm run test -- --reporter=verbose

# Check coverage
npm run test:coverage
```
