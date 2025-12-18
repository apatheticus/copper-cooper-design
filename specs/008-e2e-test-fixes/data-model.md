# Data Model: E2E Test Selector Patterns

**Feature**: 008-e2e-test-fixes
**Date**: 2025-12-15

## Overview

This feature does not introduce new data entities. The "data model" for this feature consists of test selector patterns and their mappings to UI elements.

## Selector Pattern Catalog

### Text-Based Selectors (Strict Mode Compliant)

| UI Element | Current Selector (Failing) | Fixed Selector |
|------------|---------------------------|----------------|
| Hero tagline | `getByText('Zero Effort')` | `getByText('Zero Effort', { exact: true })` |
| Feature card label | `getByText('Strict TypeScript')` | `getByText('Strict TypeScript', { exact: true })` |
| Tech stack item | `getByText('React 19')` | `getByText('React 19').first()` |

### Role-Based Selectors (With Accessible Names)

| UI Element | Current Selector (Failing) | Fixed Selector |
|------------|---------------------------|----------------|
| Main nav | `getByRole('navigation')` | `getByRole('navigation', { name: /main/i })` |
| Sidebar nav | `getByRole('navigation')` | `getByRole('navigation', { name: /sidebar/i })` |
| Settings nav | `getByRole('navigation')` | `getByRole('navigation', { name: /settings/i })` |
| Theme toggle | `getByRole('button', { name: /theme/i })` | `getByRole('button', { name: /switch to .* mode/i })` |

### URL Pattern Mappings

| Route | Test Pattern (Failing) | Test Pattern (Fixed) |
|-------|------------------------|---------------------|
| StyleGuide | `/styleguide/i` | `/style-guide/i` |
| Dashboard | `/dashboard/i` | `/dashboard/i` (unchanged) |
| Landing | `/\/?$/` | `/\/?$/` (unchanged) |

### Page Title Mappings

| Page | Expected Pattern (Failing) | Expected Pattern (Fixed) |
|------|---------------------------|-------------------------|
| All pages | `/copper cooper/i` | `/copper-cooper/i` |

## Navigation Landmark Schema

Each navigation element requires a unique aria-label:

```typescript
interface NavigationLandmark {
  element: 'nav';
  ariaLabel: string; // Required, must be unique per page
  location: 'header' | 'sidebar' | 'footer';
}
```

**Required Labels by Component**:

| Component File | aria-label Value |
|----------------|------------------|
| `Navbar.tsx` | "Main navigation" |
| `Sidebar.tsx` (main) | "Sidebar navigation" |
| `Sidebar.tsx` (settings) | "Settings navigation" |

## Visibility State Handling

| Element | Visibility Issue | Resolution |
|---------|-----------------|------------|
| `body` | Reports "hidden" with Lenis | Check `html` element or wait for Lenis ready |
| SVG charts | Not found | Wait for chart container, then check SVG children |
| Dashboard cards | Not found | Use class pattern `[class*="card"]` or data-testid |

## Entity Relationships

```text
Test File
    └── Test Case
            └── Selector Pattern
                    └── UI Element
                            └── Accessible Name (for role-based)
                            └── aria-label (for landmarks)
```

No database entities or API contracts are affected by this feature.
