# High-Level Test Plan (React + Vite + TypeScript)
**Tooling:** Vitest + React Testing Library + MSW, Playwright, axe, Lighthouse (CI)
**Goal:** Provide a machine-actionable blueprint that an AI agent can expand into a detailed, app-specific formal test plan and implement the test suites.

---

## 0) Operating Principles (Non-Negotiable)
- Test behavior from the user’s perspective (DOM roles/labels/text), not implementation details.
- Prefer deterministic tests: control time, network, randomness, and async boundaries.
- No shared state between tests. Reset mocks, storage, and server handlers per test.
- Enforce accessibility and performance gates in CI; do not treat them as “nice-to-have.”
- Produce artifacts on failure (traces, screenshots, videos, Lighthouse reports).

---

## 1) Repository Test Architecture
### 1.1 Directory structure (suggested)
- `src/`
- `tests/`
  - `unit/` (pure functions, utilities)
  - `components/` (component-level with RTL)
  - `integration/` (feature flows with RTL + MSW)
  - `e2e/` (Playwright)
  - `a11y/` (axe rules + helpers)
  - `perf/` (Lighthouse CI config)
- `tests/fixtures/` (JSON fixtures, fake users, sample payloads)
- `tests/mocks/` (MSW handlers, mock data builders)

### 1.2 Environment and execution modes
- **Local dev:** fast feedback (unit/components/integration)
- **CI PR checks:** unit/components/integration + e2e smoke + a11y gating + Lighthouse budgets
- **Nightly:** full e2e regression + expanded Lighthouse runs (more URLs, more iterations)

---

## 2) Test Inventory (What Must Be Discovered From the App)
The agent must first inventory the application to generate a formal plan:
1. **Routes/pages** (public vs authenticated, nested, dynamic routes)
2. **Primary user journeys** (top 5–15 critical tasks users must complete)
3. **Domain entities** (objects: e.g., user, project, order, ticket, etc.)
4. **API surface** (endpoints used by UI; error behaviors; pagination; auth)
5. **Stateful subsystems** (auth, RBAC, feature flags, caching, file uploads)
6. **UI system** (component library, form lib, router, data-fetching lib)
7. **Non-functional requirements** (a11y level, performance budgets, browser support)

**Machine instruction:** Build a `tests/APP_INVENTORY.md` and `tests/plan/FORMAL_TEST_PLAN.md` from (1)-(7) before writing test cases.

---

## 3) Unit + Component + Integration Testing
**Tools:** Vitest, React Testing Library, MSW

### 3.1 Scope
- **Unit:** utils, validators, formatters, pure reducers, mapping layers
- **Component:** rendering states, events, keyboard nav, focus management, error UI
- **Integration (RTL+MSW):** multi-component flows within a page/route, API-driven states, optimistic updates, retries

### 3.2 Setup requirements
- Create `tests/setup/vitest.setup.ts` to:
  - configure RTL cleanup
  - set test environment (jsdom)
  - install global mocks if needed (e.g., `matchMedia`, `ResizeObserver`)
- Create `tests/mocks/msw/server.ts` (node server) with:
  - default handlers for core endpoints
  - utilities to override per-test
- Enforce per-test lifecycle:
  - `server.listen()` before all
  - `server.resetHandlers()` after each
  - `server.close()` after all

### 3.3 Standard test case templates (agent must instantiate per feature)
For each **route/page** discovered:
- **Render states**
  - loading skeleton/spinner
  - empty state
  - populated state
  - error state (4xx/5xx, network timeout)
- **Interactions**
  - form submit (valid/invalid)
  - primary CTA click
  - keyboard equivalents (Enter/Space, tab order)
  - focus transitions (error focus, modal focus trap if applicable)
- **Data behaviors**
  - pagination/infinite scroll
  - filtering/sorting
  - optimistic update + rollback on failure
  - caching/stale states (if used)

### 3.4 Assertion standards
- Use `screen.getByRole` / `findByRole` with accessible names.
- Avoid `getByTestId` unless no accessible target exists.
- Use `user-event` for interactions, not `fireEvent` (except rare low-level cases).
- For async:
  - prefer `findBy*` queries
  - use `waitFor` only when necessary

### 3.5 Coverage expectations
- Establish coverage thresholds (starting point):
  - lines: 70–85% (tune to project)
  - branches: 60–80%
- Gate in CI; allow exceptions only via explicit allowlist.

**Deliverable:** `tests/plan/UNIT_COMPONENT_INTEGRATION_MATRIX.md` mapping: route/feature → required tests.

---

## 4) End-to-End Testing (Browser-Level)
**Tool:** Playwright

### 4.1 Scope
- Validate critical workflows in a real browser:
  - navigation + routing + deep links
  - authentication and authorization boundaries
  - cross-component interactions (modals, toasts, drawers)
  - network + UI integration (real fetch, mocked backend, or test env)
- E2E should focus on “happy path + key failure paths,” not exhaustive combinatorics.

### 4.2 Environment strategy
Agent must choose one:
- **Option A (preferred):** Run against a test environment backend (staging-like)
- **Option B:** Use Playwright request interception for stable, hermetic runs
- **Option C:** Spin up local API mock server (if no backend available)

**Machine instruction:** Document selected strategy in `tests/plan/E2E_ENVIRONMENT.md`.

### 4.3 Required suites
- **Smoke suite (PR):** 3–8 tests covering critical path
- **Regression suite (nightly):** expanded coverage of core journeys
- **RBAC/permissions suite (if applicable):** role-based access checks

### 4.4 Required artifacts and diagnostics
- Enable Playwright:
  - traces on first retry
  - screenshots on failure
  - video on failure (optional but recommended)
- Add standardized selectors strategy:
  - prefer role-based locators
  - allow `data-testid` only for highly dynamic elements

### 4.5 E2E test templates (agent must instantiate)
For each primary journey:
1. Preconditions (user state, seeded data)
2. Steps
3. Assertions
4. Diagnostics on fail (log console, capture network failures)
5. Cleanup (logout, reset state)

**Deliverable:** `tests/plan/E2E_JOURNEY_CATALOG.md` with journey definitions and mapping to tests.

---

## 5) Accessibility (Automated Gates)
**Tools:** axe (integrations with RTL and/or Playwright)

### 5.1 Scope
- **Component/route-level a11y scans** for:
  - all primary routes in key states (loaded, error, empty)
  - common overlays (modal, drawer, dropdown, toast)
- **Keyboard-only navigation** checks in Playwright for critical flows.

### 5.2 Implementation requirements
- Add axe checks to:
  - RTL tests for components/pages (fast)
  - Playwright tests for full-page DOM (realistic)
- Maintain an explicit allowlist for known, justified violations:
  - file: `tests/a11y/KNOWN_ISSUES.md`
  - each entry must have: rule id, selector/context, rationale, remediation owner, target date

### 5.3 Gating rule
- Fail CI on new violations.
- Allow existing known issues only if explicitly documented.

**Deliverable:** `tests/plan/A11Y_COVERAGE_MAP.md` mapping: route/component → axe scans.

---

## 6) Performance / Quality (Lighthouse CI)
**Tool:** Lighthouse CI (LHCI)

### 6.1 Targets
Agent must discover and define:
- 5–15 representative URLs:
  - landing/home
  - core dashboard/list page
  - detail page
  - form workflow page
  - auth pages if relevant
- 1–3 device profiles:
  - desktop baseline
  - mobile baseline (recommended)

### 6.2 Budgets (starting point; tune to app)
- Performance score: >= 80 (desktop), >= 70 (mobile)
- Accessibility score: >= 90
- Best Practices: >= 90
- SEO: optional (if public site)

**Machine instruction:** Budgets are placeholders; agent must calibrate after baseline run and document changes.

### 6.3 Execution strategy
- PR: run LHCI on a small URL subset (smoke)
- Nightly: run LHCI on full target set with 3 runs per URL and median selection
- Store reports as CI artifacts; optionally post PR comments

**Deliverables:**
- `lighthouserc.json` (or equivalent config)
- `tests/plan/LHCI_TARGETS.md` listing URLs, rationale, and budgets

---

## 7) CI Pipeline Requirements (High-Level)
Agent must implement the following logical stages:
1. Install + build
2. Unit/Component/Integration (Vitest)
3. E2E smoke (Playwright)
4. A11y gates (axe via RTL/Playwright)
5. Lighthouse (subset on PR, full nightly)
6. Publish artifacts (reports, traces)

**Machine instruction:** Create `tests/plan/CI_PIPELINE.md` describing command order, caching strategy, and artifact retention.

---

## 8) Data Management Strategy
Agent must define:
- Test users (roles) and credentials (if using real backend)
- Seed strategy:
  - API seed endpoints OR
  - DB seed scripts OR
  - purely mocked data via MSW/intercepts
- Deterministic IDs and fixture builders

**Deliverable:** `tests/plan/TEST_DATA_STRATEGY.md`

---

## 9) Reporting and Traceability
Agent must produce:
- A traceability matrix mapping:
  - requirement/journey → test(s)
  - route → a11y scan(s)
  - route → Lighthouse target(s)
- A standard test naming convention:
  - `Feature: Scenario: Expected outcome`
- A failure triage guide:
  - classify: test bug vs product bug vs environment issue

**Deliverables:**
- `tests/plan/TRACEABILITY_MATRIX.md`
- `tests/plan/TRIAGE_GUIDE.md`

---

## 10) Acceptance Criteria for “Testing Implemented”
Implementation is considered complete when:
- All critical journeys have Playwright coverage (smoke + regression cataloged)
- All routes/components in scope have RTL tests for key states
- Axe gates run in CI and block regressions (with documented exceptions)
- Lighthouse runs in CI with documented targets and budgets
- Artifacts are produced on failures (Playwright + LHCI reports)
- Traceability matrix exists and is current

---

# Machine-Readable Execution Checklist (Agent)
## Phase A — Discovery
- [ ] Generate `tests/APP_INVENTORY.md` (routes, journeys, entities, API)
- [ ] Generate formal plan docs in `tests/plan/` (listed above)

## Phase B — Test Harness Setup
- [ ] Configure Vitest + RTL setup + coverage gating
- [ ] Implement MSW server + handlers + fixtures
- [ ] Configure Playwright projects + artifacts
- [ ] Add axe helpers (RTL + Playwright)
- [ ] Add Lighthouse CI config + baseline run

## Phase C — Implement Tests
- [ ] Unit tests for utilities and domain logic
- [ ] Component tests for shared UI elements
- [ ] Integration tests for each route’s key states
- [ ] E2E smoke tests for critical journeys
- [ ] E2E regression suite expansion (nightly)
- [ ] A11y coverage per route/state
- [ ] LHCI coverage per target URL

## Phase D — CI Integration
- [ ] Implement staged CI pipeline with caching and artifacts
- [ ] Ensure PR checks run quickly (smoke subsets)
- [ ] Ensure nightly runs full suites

## Phase E — Documentation and Handoff
- [ ] Update traceability matrix
- [ ] Provide triage guide and how-to-run locally instructions

---

## Notes for the Implementing Agent
- Treat this as a scaffolding plan; adapt based on actual app architecture.
- Any deviations must be documented in the corresponding `tests/plan/*.md` file(s).
