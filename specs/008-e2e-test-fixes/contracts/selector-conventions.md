# E2E Test Selector Conventions

**Feature**: 008-e2e-test-fixes
**Date**: 2025-12-15
**Purpose**: Define consistent patterns for Playwright selectors to avoid strict mode violations

## Selector Priority Order

When selecting elements, prefer selectors in this order:

1. **Role + Accessible Name** - Best for accessibility, self-documenting
2. **Test ID** - Explicit, stable, but requires UI changes
3. **Exact Text** - Good for unique labels
4. **Scoped Locators** - Container + child selector
5. **CSS Selectors** - Last resort, fragile

## Pattern Reference

### 1. Role-Based Selectors (Preferred)

```typescript
// Navigation landmarks - MUST include name filter when multiple exist
page.getByRole('navigation', { name: /main/i })
page.getByRole('navigation', { name: /sidebar/i })

// Buttons with accessible names
page.getByRole('button', { name: /submit/i })
page.getByRole('button', { name: /switch to dark mode/i })

// Headings
page.getByRole('heading', { level: 1 })
page.getByRole('heading', { name: /welcome/i })
```

### 2. Text Selectors with Exact Match

```typescript
// When text appears multiple times, use exact: true
page.getByText('Zero Effort', { exact: true })
page.getByText('Strict TypeScript', { exact: true })

// For unique text, exact is optional but recommended
page.getByText('Get Started', { exact: true })
```

### 3. Indexed Selectors for Duplicates

```typescript
// When multiple identical elements exist (e.g., marquee)
page.getByText('React 19').first()
page.getByText('React 19').nth(0)

// For known positions
page.locator('.feature-card').nth(2)
```

### 4. Scoped Locators

```typescript
// Scope to container first, then find child
const heroSection = page.locator('[data-section="hero"]')
await heroSection.getByText('Zero Effort').toBeVisible()

// Chain locators for specificity
page.locator('.navbar').getByRole('button', { name: /menu/i })
```

### 5. CSS Selectors (Use Sparingly)

```typescript
// Only when no accessible alternative exists
page.locator('[class*="sidebar"]')
page.locator('[class*="card"]')

// Prefer data attributes if available
page.locator('[data-testid="theme-toggle"]')
```

## URL and Title Assertions

```typescript
// URLs - use actual route patterns
await expect(page).toHaveURL(/style-guide/i)  // NOT /styleguide/
await expect(page).toHaveURL(/dashboard/i)

// Titles - match exact format
await expect(page).toHaveTitle(/copper-cooper/i)  // hyphenated
```

## Visibility Assertions

```typescript
// For pages with Lenis smooth scroll
// Option 1: Check html instead of body
await expect(page.locator('html')).toBeVisible()

// Option 2: Wait for content
await page.waitForSelector('.page-content')

// Option 3: Wait for Lenis ready
await page.waitForFunction(() => window.lenis?.isReady !== false)
```

## Anti-Patterns (Avoid)

```typescript
// DON'T: Ambiguous text selector
page.getByText('Zero Effort')  // Matches 3 elements

// DON'T: Generic role without name
page.getByRole('navigation')  // Matches 3 nav elements

// DON'T: Overly specific CSS paths
page.locator('div > div > nav > ul > li:first-child > a')

// DON'T: Hardcoded indices without context
page.locator('button').nth(5)  // What button is this?
```

## Migration Checklist

When fixing a selector:

- [ ] Identify why current selector matches multiple elements
- [ ] Choose appropriate pattern from priority order above
- [ ] Verify selector is unique: `await page.locator(...).count()` should return 1
- [ ] Add comment if selector is non-obvious
- [ ] Run test in isolation to confirm fix
