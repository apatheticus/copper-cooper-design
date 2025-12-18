# Feature Specification: E2E Test Selector and Visibility Fixes

**Feature Branch**: `008-e2e-test-fixes`
**Created**: 2025-12-15
**Status**: Draft
**Input**: User description: "Review the tasks identified in tests/e2e/tasks-20251215-11.md and resolve all of the identified issues."

## Clarifications

### Session 2025-12-15

- Q: When tests and UI components are misaligned, should fixes be applied to tests, UI components, or both? → A: Fix tests - Update test selectors/patterns to match current UI behavior (lowest code churn, no user-facing changes).
- Q: Theme toggle button not found by tests - is the button missing or does it have a different accessible name? → A: Button exists with different name - Update test selector to match actual accessible name.
- Q: Should we add aria-labels to navigation (UI change) even though general approach is "fix tests only"? → A: Yes, exception justified - Adding aria-labels fixes accessibility defect (WCAG requirement) and enables reliable test selectors.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - QA Engineer Runs E2E Tests (Priority: P1)

As a QA engineer, I need the E2E test suite to pass reliably so that I can verify the application works correctly before deployment.

**Why this priority**: With 84 of 155 tests failing (54% failure rate), the test suite cannot serve its purpose of validating application quality. Fixing this is critical for CI/CD pipeline reliability.

**Independent Test**: Run `npm run test:e2e` and verify all 155 tests pass with consistent results across multiple runs.

**Acceptance Scenarios**:

1. **Given** the application is running, **When** E2E tests execute, **Then** all text-based selectors resolve to exactly one element (no strict mode violations)
2. **Given** a user navigates to the StyleGuide page, **When** tests check the URL, **Then** the URL pattern `/style-guide` is correctly matched
3. **Given** the landing page loads, **When** tests check the page title, **Then** the title matches the expected format
4. **Given** a page with smooth scrolling enabled, **When** tests check body visibility, **Then** the body element is correctly detected as visible

---

### User Story 2 - Developer Ensures Testable UI Components (Priority: P1)

As a developer, I need UI components to be uniquely identifiable so that automated tests can reliably interact with specific elements.

**Why this priority**: Ambiguous selectors cause test flakiness and false failures, undermining confidence in the test suite and slowing development.

**Independent Test**: Verify each testable element has unique identifiers (data-testid, unique text, or specific ARIA labels) that distinguish it from similar elements.

**Acceptance Scenarios**:

1. **Given** multiple elements contain similar text (e.g., "Zero Effort"), **When** tests need to select a specific instance, **Then** each instance has a distinguishing attribute allowing precise selection
2. **Given** multiple navigation elements exist on a page, **When** tests query for navigation, **Then** each navigation landmark has a unique accessible name
3. **Given** charts render on StyleGuide or Dashboard pages, **When** tests look for SVG elements, **Then** chart SVGs are present and visible in the DOM

---

### User Story 3 - Accessibility Auditor Validates Navigation Landmarks (Priority: P2)

As an accessibility auditor, I need navigation landmarks to be properly labeled so that screen reader users can distinguish between different navigation regions.

**Why this priority**: Multiple unlabeled navigation elements create accessibility barriers and cause strict mode violations in tests. Proper labeling benefits both accessibility and testability.

**Independent Test**: Run accessibility audit tools and verify each navigation region has a unique aria-label or aria-labelledby.

**Acceptance Scenarios**:

1. **Given** a page with multiple `<nav>` elements, **When** a screen reader announces navigation regions, **Then** each region is uniquely identified (e.g., "Main navigation", "Sidebar navigation", "Settings navigation")
2. **Given** the Dashboard page layout, **When** tests query by role "navigation", **Then** specific navigation regions can be targeted using accessible names

---

### User Story 4 - User Toggles Theme Across Application (Priority: P2)

As a user, I need the theme toggle button to be consistently accessible so that I can switch between light and dark modes on any page.

**Why this priority**: Theme toggle tests are failing because test selectors don't match the button's actual accessible name. The button exists but uses a different label than tests expect.

**Independent Test**: Navigate to each page (Landing, StyleGuide, Dashboard) and verify theme toggle button is visible and tests use the correct selector.

**Acceptance Scenarios**:

1. **Given** any page in the application, **When** tests look for theme toggle, **Then** tests use a selector matching the button's actual accessible name
2. **Given** the theme toggle button exists, **When** user activates it, **Then** the theme changes and the action is announced to assistive technology

---

### Edge Cases

- What happens when tests run with JavaScript disabled? (Charts may not render)
- How does the system handle slow network conditions? (Elements may not appear within default timeouts)
- What happens when smooth scrolling interferes with element visibility detection?
- How are duplicate elements handled when page content is dynamically loaded?

## Requirements *(mandatory)*

### Functional Requirements

#### Selector Uniqueness

- **FR-001**: Tests MUST use more specific selectors to target "Zero Effort" text (e.g., `getByText('Zero Effort', { exact: true })` or scoped selectors)
- **FR-002**: Tests MUST use more specific selectors to target "Strict TypeScript" text (e.g., exact match or parent-scoped locators)
- **FR-003**: Tests MUST use indexed or scoped selectors for tech stack marquee items (e.g., `.first()` or container-scoped locators)
- **FR-004**: Tests MUST use accessible name filters when querying navigation landmarks (e.g., `getByRole('navigation', { name: /main/i })`)

#### URL and Title Consistency

- **FR-005**: Tests MUST be updated to use URL patterns that match actual application routes (e.g., `/style-guide` not `/styleguide/`)
- **FR-006**: Tests MUST be updated to match actual page title format (e.g., `copper-cooper` with hyphen)

#### Element Visibility

- **FR-007**: Body element MUST be detected as visible by Playwright even when Lenis smooth scrolling is active
- **FR-008**: SVG chart elements MUST be present and visible on StyleGuide and Dashboard pages when charts are expected
- **FR-009**: Dashboard sidebar elements MUST be present and use class names or data attributes that tests can locate
- **FR-010**: Dashboard card/stat elements MUST be present and use identifiable class names or data attributes

#### Theme Toggle

- **FR-011**: Tests MUST be updated to use the actual accessible name of the theme toggle button (discover via browser inspection)
- **FR-012**: Tests MUST locate theme toggle using the button's actual label pattern (e.g., "Switch to dark mode", "Toggle dark mode", or icon-based selector)

#### Accessibility Compliance (UI Changes - Exception)

- **FR-013**: Navigation regions MUST be updated with unique aria-label attributes (e.g., "Main navigation", "Sidebar navigation", "Settings navigation") - UI change justified for WCAG compliance
- **FR-014**: Focus states MUST be visible and detectable when elements receive keyboard focus

### Key Entities

- **Test Selectors**: Playwright locator patterns used to identify UI elements (text, role, CSS, data-testid)
- **Navigation Landmark**: A `<nav>` element with optional aria-label defining its purpose
- **Chart Component**: SVG-based visualization rendered by chart primitives (LineChart, PieChart, GaugeChart)
- **Theme Toggle**: Button component controlling light/dark mode across the application

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: E2E test pass rate improves from 46% (71/155) to 100% (155/155)
- **SC-002**: Zero strict mode violations occur during test execution
- **SC-003**: All navigation regions pass accessibility audit for unique landmark identification
- **SC-004**: Theme toggle is locatable on 100% of pages where theme switching is available
- **SC-005**: Chart SVG elements render within 5 seconds of page load on StyleGuide page
- **SC-006**: All tests complete without timeout errors (no tests exceeding default 10s timeout for interactions)
- **SC-007**: Body visibility assertions pass reliably across all pages, regardless of smooth scroll state

## Assumptions

- The E2E tests represent valid user expectations and should not be fundamentally rewritten (only selectors may need adjustment)
- Lenis smooth scrolling configuration can be adjusted to not interfere with visibility detection
- Chart components exist but may need proper mounting or data to render
- The test suite uses Playwright with default configurations
- Changes should maintain backward compatibility with existing application functionality
