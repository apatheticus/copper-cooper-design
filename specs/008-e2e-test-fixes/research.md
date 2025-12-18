# Research: E2E Test Selector and Visibility Fixes

**Feature**: 008-e2e-test-fixes
**Date**: 2025-12-15
**Status**: Complete

## Research Tasks

### 1. Playwright Strict Mode Selector Disambiguation

**Context**: Tests fail with "strict mode violation" when selectors match multiple elements.

**Decision**: Use Playwright's built-in disambiguation patterns:

- `{ exact: true }` for exact text matching
- `.first()` / `.nth(n)` for indexed selection
- Scoped locators via `.locator()` chaining
- `getByRole()` with `{ name: }` filter for accessible elements

**Rationale**: These are Playwright's recommended patterns for strict mode compliance. They're explicit about which element is targeted and self-documenting.

**Alternatives Considered**:

| Alternative | Rejected Because |
|-------------|------------------|
| Add data-testid to all elements | Requires UI changes; violates "fix tests" approach |
| Disable strict mode | Hides real ambiguity issues; not recommended |
| Use CSS selectors only | Less readable; doesn't leverage accessibility tree |

**Selector Patterns by Issue**:

```typescript
// Issue: getByText('Zero Effort') matches 3 elements
// Solution: Use exact match or scope to container
page.getByText('Zero Effort', { exact: true })
page.locator('.hero-section').getByText('Zero Effort')

// Issue: getByText('React 19') matches 2 (marquee duplicates)
// Solution: Use first() or scope to visible viewport
page.getByText('React 19').first()

// Issue: getByRole('navigation') matches 3 nav elements
// Solution: Use accessible name filter (after adding aria-labels)
page.getByRole('navigation', { name: /main/i })
page.getByRole('navigation', { name: /sidebar/i })
```

---

### 2. Lenis Smooth Scroll Body Visibility Detection

**Context**: Tests report body as "hidden" when Lenis smooth scrolling is active.

**Decision**: Wait for Lenis initialization before visibility checks, or use alternative visibility assertion.

**Rationale**: Lenis sets `overflow: hidden` on body during initialization, which Playwright interprets as hidden. Waiting for initialization or checking different properties resolves this.

**Alternatives Considered**:

| Alternative | Rejected Because |
|-------------|------------------|
| Disable Lenis in tests | Would not test actual user experience |
| Mock Lenis | Complex setup; reduces test fidelity |
| Remove body visibility check | May miss real visibility issues |

**Solution Patterns**:

```typescript
// Option 1: Wait for Lenis to be ready
await page.waitForFunction(() => window.lenis?.isReady);

// Option 2: Check document.documentElement instead of body
await expect(page.locator('html')).toBeVisible();

// Option 3: Wait for content rather than body
await page.waitForSelector('[data-page-loaded="true"]');

// Option 4: Use domcontentloaded wait state
await page.goto(url, { waitUntil: 'domcontentloaded' });
```

---

### 3. Navigation Aria-Label Patterns

**Context**: Multiple nav elements need unique labels for accessibility and testability.

**Decision**: Add descriptive aria-labels following WCAG landmark naming conventions.

**Rationale**: WCAG 2.1 recommends unique labels when multiple landmarks of same type exist. This improves both accessibility and test reliability.

**Recommended Labels**:

| Component | aria-label | Purpose |
|-----------|------------|---------|
| Top navbar | "Main navigation" | Primary site navigation |
| Sidebar nav | "Sidebar navigation" | Section/page navigation |
| Settings nav | "Settings navigation" | Settings-specific links |
| Footer nav | "Footer navigation" | Secondary links |

**Implementation Pattern**:

```tsx
// Navbar.tsx
<nav aria-label="Main navigation" className="...">

// Sidebar.tsx
<nav aria-label="Sidebar navigation" className="...">

// Settings section within sidebar
<nav aria-label="Settings navigation" className="...">
```

---

### 4. Theme Toggle Button Selector

**Context**: Tests can't find button with `getByRole('button', { name: /theme/i })`.

**Decision**: Discover actual accessible name via browser DevTools, then update test selector.

**Rationale**: The button exists but uses a different accessible name than tests expect. Updating the test to match reality is the correct approach.

**Discovery Method**:

```bash
# In browser DevTools console:
document.querySelector('[aria-label*="theme"], [aria-label*="mode"], [title*="theme"]')
# Or inspect Accessibility panel in Chrome DevTools
```

**Common Theme Toggle Patterns**:

```typescript
// Pattern 1: aria-label with mode description
page.getByRole('button', { name: /switch to (dark|light) mode/i })

// Pattern 2: aria-label with "theme"
page.getByRole('button', { name: /toggle theme/i })

// Pattern 3: Icon-only with title
page.getByRole('button', { name: /sun|moon/i })

// Pattern 4: Locate by icon class if no accessible name
page.locator('button:has(.lucide-sun, .lucide-moon)')
```

---

### 5. URL Pattern Matching

**Context**: Tests expect `/styleguide/` but actual URL is `/style-guide`.

**Decision**: Update test assertions to use actual URL patterns.

**Rationale**: The application defines routes; tests should match them, not vice versa.

**Pattern Fixes**:

```typescript
// Before (failing)
await expect(page).toHaveURL(/styleguide/i);

// After (correct)
await expect(page).toHaveURL(/style-guide/i);
// Or exact match
await expect(page).toHaveURL('http://localhost:5173/style-guide');
```

---

### 6. Page Title Matching

**Context**: Tests expect "Copper Cooper" but actual title is "copper-cooper".

**Decision**: Update test to match actual title format.

**Rationale**: Page title is set by application; test should verify actual value.

**Pattern Fix**:

```typescript
// Before (failing)
await expect(page).toHaveTitle(/copper cooper/i);

// After (correct)
await expect(page).toHaveTitle(/copper-cooper/i);
// Or exact
await expect(page).toHaveTitle('copper-cooper');
```

---

## Summary of Decisions

| Area | Decision | Impact |
|------|----------|--------|
| Strict mode selectors | Use exact match, scoping, first() | Test changes only |
| Lenis visibility | Wait for ready state or check html element | Test changes only |
| Navigation labels | Add aria-label attributes | UI change (accessibility) |
| Theme toggle | Discover and match actual accessible name | Test changes only |
| URL patterns | Match actual routes | Test changes only |
| Page title | Match actual title format | Test changes only |

**Total Files Affected**:

- `tests/e2e/journeys/*.spec.ts` (4 files) - Test selector updates
- `src/components/layout/Navbar.tsx` - Add aria-label
- `src/components/layout/Sidebar.tsx` - Add aria-label(s)
