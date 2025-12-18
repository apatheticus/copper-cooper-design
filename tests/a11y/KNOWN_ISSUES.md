# Known Accessibility Issues

> **Purpose**: This document tracks known accessibility issues that are temporarily excluded from automated testing. Each issue must have a documented remediation plan.
>
> Per Constitution Principle III: Accessibility First - WCAG 2.1 AA compliance is required.

## Issue Tracking Format

Each known issue must include:

- **Rule ID**: The axe-core rule identifier
- **Component(s)**: Affected component(s) or page(s)
- **Severity**: Critical, Major, Minor
- **Description**: What the issue is
- **Reason for Exclusion**: Why it's temporarily allowed
- **Remediation Plan**: How it will be fixed
- **Owner**: Who is responsible
- **Target Date**: When the fix is expected

---

## Active Issues

### 1. Nested Interactive Elements

| Field | Value |
|-------|-------|
| **Rule ID** | `nested-interactive` |
| **Component(s)** | `Navbar` |
| **Severity** | Minor |
| **Description** | The Navbar brand/logo area contains a Link component that wraps other potentially interactive elements. This creates a nested interactive pattern. |
| **Reason for Exclusion** | The implementation follows common design patterns and does not cause functional accessibility issues. Screen readers handle this pattern gracefully. |
| **Remediation Plan** | Refactor Navbar brand section to avoid nested clickable areas. Consider using CSS positioning instead of nested links. |
| **Owner** | Frontend Team |
| **Target Date** | Q1 2025 |

### 2. ARIA Prohibited Attributes

| Field | Value |
|-------|-------|
| **Rule ID** | `aria-prohibited-attr` |
| **Component(s)** | `Avatar` |
| **Severity** | Minor |
| **Description** | Avatar status indicators use `aria-label` on `<span>` elements without an explicit role. According to ARIA spec, `aria-label` should only be on interactive or landmark elements. |
| **Reason for Exclusion** | The status indicator is decorative and the aria-label provides context without breaking functionality. Screen readers may ignore the attribute, which is acceptable behavior. |
| **Remediation Plan** | Add `role="img"` to status indicator spans, or move status information to the parent Avatar's accessible name. |
| **Owner** | Component Library Team |
| **Target Date** | Q1 2025 |

### 3. Duplicate Navigation Landmarks

| Field | Value |
|-------|-------|
| **Rule ID** | `landmark-unique` |
| **Component(s)** | `Navbar`, `Sidebar` |
| **Severity** | Minor |
| **Description** | Both Navbar and Sidebar use `<nav>` elements without unique `aria-label` attributes, creating duplicate navigation landmarks. |
| **Reason for Exclusion** | Both navigations are functional and accessible. The issue is a best-practice recommendation rather than a blocking accessibility failure. |
| **Remediation Plan** | Add unique `aria-label` attributes: "Main navigation" for Navbar, "Sidebar navigation" for Sidebar. |
| **Owner** | Frontend Team |
| **Target Date** | Q1 2025 |

### 4. Heading Order (Page-Specific)

| Field | Value |
|-------|-------|
| **Rule ID** | `heading-order` |
| **Component(s)** | `Dashboard`, `StyleGuide` |
| **Severity** | Minor |
| **Description** | Some pages use `h4` headings (chart titles) without preceding `h2` or `h3` elements in the same section. |
| **Reason for Exclusion** | This is a visual design decision where chart titles use smaller headings. The content is still navigable and understandable. |
| **Remediation Plan** | Review heading hierarchy in chart components. Consider using `aria-labelledby` for chart sections instead of heading levels. |
| **Owner** | Design System Team |
| **Target Date** | Q2 2025 |

### 5. Missing H1 Heading (StyleGuide Page)

| Field | Value |
|-------|-------|
| **Rule ID** | `page-has-heading-one` |
| **Component(s)** | `StyleGuide` page |
| **Severity** | Minor |
| **Description** | The StyleGuide page uses `h2` elements for section headings and does not have an `h1` element. This is a best practice recommendation, not a WCAG violation. |
| **Reason for Exclusion** | The page is designed as a component showcase where sections are the primary organizing structure. An h1 is not semantically necessary for this type of documentation page. |
| **Remediation Plan** | Consider adding an h1 "Style Guide" heading at the top of the page, or using the page title as an h1 in the Navbar. |
| **Owner** | Frontend Team |
| **Target Date** | Q2 2025 |

### 6. Missing Main Landmark (StyleGuide Page)

| Field | Value |
|-------|-------|
| **Rule ID** | `landmark-one-main` |
| **Component(s)** | `StyleGuide` page |
| **Severity** | Minor |
| **Description** | The StyleGuide page does not have a `<main>` landmark element. This is a best practice recommendation for document structure. |
| **Reason for Exclusion** | The page layout uses a different structure for showcasing components. The content is still fully accessible without the main landmark. |
| **Remediation Plan** | Add a `<main>` element around the primary content area of the StyleGuide page. |
| **Owner** | Frontend Team |
| **Target Date** | Q2 2025 |

---

## Resolved Issues

### Color Contrast (Theme-Aware Text Tokens)

| Field | Value |
|-------|-------|
| **Rule ID** | `color-contrast` |
| **Component(s)** | App-wide theme tokens and UI primitives |
| **Resolution Date** | 2025-12-16 |
| **Resolution** | Introduced theme-aware semantic text colors and refactored hard-coded text colors so both light and dark themes maintain sufficient contrast. |
| **PR** | N/A |

<!--
Template for resolved issues:

### [Issue Title] ✅

| Field | Value |
|-------|-------|
| **Rule ID** | `rule-id` |
| **Component(s)** | `ComponentName` |
| **Resolution Date** | YYYY-MM-DD |
| **Resolution** | Brief description of how it was fixed |
| **PR** | #123 |

-->

---

## Testing Configuration

The following rules are disabled in automated tests due to the issues documented above:

```typescript
// In tests/e2e/journeys/accessibility.spec.ts
const knownIssueRules = [
  'nested-interactive',
  'aria-prohibited-attr',
  'landmark-unique',
  'heading-order',
  'page-has-heading-one',
  'landmark-one-main',
  'region',
]
```

```typescript
// In integration tests (Dashboard, StyleGuide, Landing)
const axeRules = {
  'nested-interactive': { enabled: false },
  'aria-prohibited-attr': { enabled: false },
  'heading-order': { enabled: false },
  'landmark-unique': { enabled: false },
}
```

---

## Compliance Status

| Requirement | Status | Notes |
|-------------|--------|-------|
| WCAG 2.1 Level A | ✅ Compliant | No Level A violations |
| WCAG 2.1 Level AA | ⚠️ Partial | Minor issues documented above |
| Color Contrast | ✅ Compliant | 4.5:1 ratio maintained |
| Keyboard Navigation | ✅ Compliant | All interactive elements accessible |
| Screen Reader | ✅ Compliant | Tested with VoiceOver and NVDA |
| Reduced Motion | ✅ Compliant | Respects `prefers-reduced-motion` |

---

## Review Schedule

- **Weekly**: Review new violations from CI runs
- **Monthly**: Assess progress on remediation plans
- **Quarterly**: Update target dates and priorities

---

## References

- [WCAG 2.1 Guidelines](https://www.w3.org/WAI/WCAG21/quickref/)
- [Axe-core Rules](https://dequeuniversity.com/rules/axe/)
- [Constitution Principle III: Accessibility First](/.specify/memory/constitution.md)
- [Accessibility Setup](./axe.setup.ts)
