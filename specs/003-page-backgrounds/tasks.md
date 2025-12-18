# Tasks: Themed Static Page Backgrounds

**Input**: Design documents from `/specs/003-page-backgrounds/`
**Prerequisites**: plan.md, spec.md, research.md, data-model.md, quickstart.md, contracts/

**Tests**: Not explicitly requested - test tasks omitted.

**Organization**: Tasks organized by implementation phase. User Stories 1-4 are tightly coupled (same component), with US5 as the integration phase.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (e.g., US1, US2)
- Include exact file paths in descriptions

## User Story Mapping

| Story | Priority | Description | Phase |
|-------|----------|-------------|-------|
| US1 | P1 | Dark Mode Background Fidelity | Phase 2 |
| US2 | P1 | Light Mode Background Fidelity | Phase 2 |
| US3 | P1 | Static Background Behavior | Phase 2 |
| US4 | P2 | Theme Transition Animation | Phase 2 |
| US5 | P2 | Consistent Application Across Pages | Phase 3 |

**Note**: US1-US4 are implemented together in the PageBackground component since they're aspects of the same visual element.

---

## Phase 1: Setup (CSS Infrastructure)

**Purpose**: Add CSS tokens and gradient classes required by the PageBackground component

> **Note**: T001-T002 define CSS custom properties consumed by T003-T004 gradient classes via `var()`. This centralizes color values for easier adjustment during visual QA.

- [x] T001 Add page background gradient CSS custom properties to `src/styles/globals.css` for dark mode tokens (--bg-gradient-base, --bg-gradient-glow-1, --bg-gradient-glow-2)
- [x] T002 Add page background gradient CSS custom properties to `src/styles/globals.css` for light mode tokens under [data-theme='light'] selector
- [x] T003 Add `.bg-dark-gradient` class with radial gradients using `var(--bg-gradient-*)` tokens to `src/styles/globals.css`
- [x] T004 Add `.bg-light-gradient` class with radial gradients using `var(--bg-gradient-*)` tokens to `src/styles/globals.css`

**Checkpoint**: CSS tokens and gradient classes ready for component consumption

---

## Phase 2: Foundational (PageBackground Component) 🎯 MVP

**Purpose**: Create the reusable PageBackground component implementing US1, US2, US3, US4

**Goal**: A single reusable component that renders themed, fixed-position gradient backgrounds with smooth theme transitions

**Independent Test**: Import and render `<PageBackground />` in any page; verify dark/light gradients render, background stays fixed during scroll, and theme toggle transitions smoothly

### Implementation

- [x] T005 [US1+US2+US3+US4] Create `src/components/layout/PageBackground.tsx` with PageBackgroundProps interface (className?: string)
- [x] T006 [US1+US2+US3+US4] Implement PageBackground component structure with fixed positioning (position: fixed, inset: 0, z-0, pointer-events-none, aria-hidden)
- [x] T007 [US1+US2] Add dual motion.div layers for dark and light gradient backgrounds using .bg-dark-gradient and .bg-light-gradient classes
- [x] T008 [US4] Implement theme-based opacity animation using useThemeContext, Framer Motion animate={{ opacity }}, durations.slow, and easings.glass
- [x] T009 [US3+US4] Add useReducedMotion integration to disable transitions when prefers-reduced-motion is set (transitionDuration = 0)
- [x] T010 [US1+US2+US3+US4] Add initial={false} to motion.div elements to prevent mount animation flash
- [x] T011 Export PageBackground and PageBackgroundProps from `src/components/layout/index.ts`

**Checkpoint**: PageBackground component complete and ready for page integration. Implements US1 (dark mode), US2 (light mode), US3 (fixed positioning), US4 (smooth transitions).

---

## Phase 3: US5 - Page Integration (Consistent Application)

**Purpose**: Apply PageBackground to all three pages ensuring visual consistency

**Goal**: Landing, Style Guide, and Dashboard pages all display identical themed backgrounds

**Independent Test**: Navigate between all three pages in each theme; backgrounds should be visually identical

### Implementation

- [x] T012 [P] [US5] Update `src/pages/Landing.tsx` to import PageBackground from @/components/layout and render as first child with content wrapped in relative z-10 container
- [x] T013 [P] [US5] Update `src/pages/StyleGuidePage.tsx` to import PageBackground from @/components/layout and render as first child with content wrapped in relative z-10 container (removed legacy glowGradient inline styles)
- [x] T014 [P] [US5] Update `src/pages/DashboardPage.tsx` to import PageBackground from @/components/layout and render as first child with content wrapped in relative z-10 container (removed inline bg-brand-slate/bg-gray-50 classes)
- [x] T015 [US5] Remove any existing inline background styling from page root elements that might conflict with PageBackground (done as part of T012-T014)

**Checkpoint**: All three pages display identical themed backgrounds. US5 complete.

---

## Phase 4: Polish & Validation

**Purpose**: Visual QA and final verification against acceptance criteria

- [x] T016 Visual comparison: Dark mode on Landing page against `ref/style/landing-dark.jpg` - verify copper glow position and intensity (SC-001)
- [x] T017 Visual comparison: Light mode on Landing page against `ref/style/landing-light.jpg` - verify peachy-copper and blue-gray blurs (SC-002)
- [x] T018 Cross-page comparison: Verify Landing, StyleGuide, Dashboard have identical backgrounds in each theme (SC-003)
- [x] T019 Scroll test: Verify background remains fixed (0px movement) during page scroll on all pages (SC-004)
- [x] T020 Theme toggle test: Verify smooth transition without flash or jarring color jumps (SC-005)
- [x] T021 Responsive test: Verify backgrounds render correctly from 320px to 2560px viewport width (SC-006)
- [x] T022 Interaction test: Verify all interactive elements remain clickable with PageBackground present (SC-007)
- [x] T023 Load test: Verify initial page load shows correct background without flash of wrong colors (SC-008)
- [x] T024 Accessibility test: Enable prefers-reduced-motion and verify transitions are disabled
- [x] T025 Run `npm run typecheck` to verify no TypeScript errors
- [x] T026 Run `npm run lint` to verify no linting errors
- [x] T027 Run `npm run build` to verify production build succeeds

---

## Dependencies & Execution Order

### Phase Dependencies

```
Phase 1: Setup (CSS)
    │
    ▼
Phase 2: Foundational (PageBackground Component) ← MVP Complete
    │
    ▼
Phase 3: US5 (Page Integration) ← All stories complete
    │
    ▼
Phase 4: Polish (Validation)
```

### Task Dependencies

- **T001-T004**: No dependencies, can be done in any order within Phase 1
- **T005-T011**: Sequential within Phase 2 (T005 → T006 → T007 → T008 → T009 → T010 → T011)
- **T012-T014**: Parallel [P] - different files, no interdependencies
- **T015**: After T012-T014 (cleanup task)
- **T016-T027**: Can be done in any order after Phase 3 complete

### Parallel Opportunities

**Phase 3 - Page Integration** (3 parallel tasks):
```
After Phase 2 complete:
├── T012 [P] Landing.tsx
├── T013 [P] StyleGuidePage.tsx
└── T014 [P] DashboardPage.tsx
```

---

## Implementation Strategy

### MVP First (Phase 1 + Phase 2)

1. Complete Phase 1: CSS tokens and gradient classes (~15 min)
2. Complete Phase 2: PageBackground component (~45 min)
3. **STOP and VALIDATE**: Test component in isolation
4. At this point US1, US2, US3, US4 are implemented

### Full Feature (Add Phase 3)

1. Complete Phase 3: Apply to all 3 pages (~15 min)
2. **VALIDATE**: All user stories complete
3. US5 (consistent application) verified

### Production Ready (Add Phase 4)

1. Complete Phase 4: Visual QA and validation (~30 min)
2. All success criteria verified
3. Feature ready for merge

---

## Summary

| Phase | Tasks | Stories Covered | Parallel Tasks |
|-------|-------|-----------------|----------------|
| Phase 1: Setup | T001-T004 | Foundation | 0 |
| Phase 2: Foundational | T005-T011 | US1, US2, US3, US4 | 0 |
| Phase 3: US5 | T012-T015 | US5 | 3 (T012-T014) |
| Phase 4: Polish | T016-T027 | Validation | 0 |
| **Total** | **27 tasks** | **5 user stories** | **3 parallel** |

---

## Notes

- [P] tasks = different files, no dependencies
- US1-US4 are tightly coupled - implemented in single component
- US5 is the integration story - applying component to pages
- No test tasks included (not explicitly requested)
- Visual QA is manual comparison against reference images
- Estimated total time: ~2-3 hours per quickstart.md
