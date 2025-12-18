# Tasks: Chart and Animation Components

**Input**: Design documents from `/specs/010-chart-animation-components/`
**Prerequisites**: plan.md, spec.md, research.md, data-model.md, contracts/

**Tests**: TDD tests already exist (skipped) - implementation includes unskipping tests.

**Organization**: Tasks grouped by user story for independent implementation.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (US1, US2, US3)
- Paths are from repository root

---

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Add shared types and motion variants needed by all components

- [x] T001 [P] Add AreaChartProps, ScaleInProps, SlideInProps interfaces to src/types/index.ts
- [x] T002 [P] Add createScaleIn and createSlideIn factory functions to src/lib/motionVariants.ts

**Checkpoint**: Shared types and variants ready for component implementation

---

## Phase 2: User Story 1 - Display Area Charts (Priority: P1) MVP

**Goal**: Implement AreaChart component with gradient fills, stacking, tooltips, and animations

**Independent Test**: Render sample time-series data and verify chart displays correctly with all features

**Functional Requirements**: FR-001 through FR-008, FR-022, FR-023, plus FR-005 (curve types from US4)

### Implementation for User Story 1

- [x] T003 [US1] Create AreaChart component with SVG structure and props interface in src/components/charts/AreaChart.tsx
- [x] T004 [US1] Implement vertical gradient fill using linearGradient in src/components/charts/AreaChart.tsx
- [x] T005 [US1] Implement curve path generation supporting monotone, linear, step types in src/components/charts/AreaChart.tsx
- [x] T006 [US1] Add pathLength animation for progressive reveal effect in src/components/charts/AreaChart.tsx
- [x] T007 [US1] Add useReducedMotion hook for accessibility compliance in src/components/charts/AreaChart.tsx
- [x] T008 [US1] Add aria-label and role="img" for screen reader support in src/components/charts/AreaChart.tsx
- [x] T009 [US1] Implement skeleton loading placeholder state in src/components/charts/AreaChart.tsx
- [x] T010 [US1] Implement empty state message for empty data array in src/components/charts/AreaChart.tsx
- [x] T011 [US1] Implement visual gaps for missing/null data points in src/components/charts/AreaChart.tsx
- [x] T012 [US1] Implement tooltip with vertical crosshair on hover in src/components/charts/AreaChart.tsx
- [x] T013 [US1] Implement stacking logic for multi-series data in src/components/charts/AreaChart.tsx
- [x] T014 [US1] Export AreaChart from src/components/charts/index.ts
- [x] T015 [US1] Unskip and verify AreaChart tests in tests/components/charts/AreaChart.test.tsx

**Checkpoint**: AreaChart is fully functional with all features, tests passing

---

## Phase 3: User Story 2 - Scale Animation Wrapper (Priority: P2)

**Goal**: Implement ScaleIn animation wrapper with spring physics and direction support

**Independent Test**: Wrap any content element and verify it scales in with correct direction and timing

**Functional Requirements**: FR-009 through FR-015

### Implementation for User Story 2

- [x] T016 [US2] Create ScaleIn component with scale animation in src/components/animations/ScaleIn.tsx
- [x] T017 [US2] Implement up/down direction support with configurable initialScale in src/components/animations/ScaleIn.tsx
- [x] T018 [US2] Add fadeIn prop for optional opacity combination in src/components/animations/ScaleIn.tsx
- [x] T019 [US2] Configure spring physics using springs.default from motionVariants in src/components/animations/ScaleIn.tsx
- [x] T020 [US2] Add useReducedMotion hook to skip animation when preferred in src/components/animations/ScaleIn.tsx
- [x] T021 [US2] Export ScaleIn from src/components/animations/index.ts
- [x] T022 [US2] Unskip and verify ScaleIn tests in tests/components/animations/ScaleIn.test.tsx

**Checkpoint**: ScaleIn is fully functional, tests passing, can be used independently of US1

---

## Phase 4: User Story 3 - Slide Animation Wrapper (Priority: P2)

**Goal**: Implement SlideIn animation wrapper with directional support

**Independent Test**: Wrap content elements and verify they slide in from specified direction

**Functional Requirements**: FR-016 through FR-021

### Implementation for User Story 3

- [x] T023 [US3] Create SlideIn component with slide animation in src/components/animations/SlideIn.tsx
- [x] T024 [US3] Implement four-direction support (left, right, up, down) in src/components/animations/SlideIn.tsx
- [x] T025 [US3] Add configurable distance prop (default: 24px) in src/components/animations/SlideIn.tsx
- [x] T026 [US3] Add useReducedMotion hook to skip animation when preferred in src/components/animations/SlideIn.tsx
- [x] T027 [US3] Export SlideIn from src/components/animations/index.ts
- [x] T028 [US3] Unskip and verify SlideIn tests in tests/components/animations/SlideIn.test.tsx

**Checkpoint**: SlideIn is fully functional, tests passing, can be used independently of US1/US2

---

## Phase 5: Polish & Cross-Cutting Concerns

**Purpose**: Final verification and quality assurance

- [x] T029 Run all component tests and fix any failures
- [x] T030 Run typecheck (npm run typecheck) and fix any errors
- [x] T031 Run lint (npm run lint) and fix any issues
- [x] T032 Verify accessibility audit passes for all components (jest-axe)
- [x] T033 Validate quickstart.md examples work correctly
- [x] T034 [P] Add JSDoc comments to all public component APIs

**Checkpoint**: All quality gates pass, feature ready for PR

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: No dependencies - can start immediately
- **User Story 1 (Phase 2)**: Depends on Setup (T001, T002)
- **User Story 2 (Phase 3)**: Depends on Setup (T002) - Can run parallel with US1
- **User Story 3 (Phase 4)**: Depends on Setup (T002) - Can run parallel with US1/US2
- **Polish (Phase 5)**: Depends on all user stories being complete

### User Story Independence

| Story | Dependencies | Can Start After | Notes |
|-------|-------------|-----------------|-------|
| US1 (AreaChart) | T001, T002 | Phase 1 complete | Core MVP functionality |
| US2 (ScaleIn) | T002 | Phase 1 complete | Independent of US1 |
| US3 (SlideIn) | T002 | Phase 1 complete | Independent of US1/US2 |

### Within Each User Story

1. Core component structure first
2. Feature implementations in logical order
3. Reduced motion support
4. Export to index.ts
5. Unskip and verify tests

---

## Parallel Execution Examples

### Setup Phase (All Parallel)

```text
# Can run simultaneously:
Task T001: Add type interfaces to src/types/index.ts
Task T002: Add variants to src/lib/motionVariants.ts
```

### User Stories (All Parallel After Setup)

```text
# Once Setup complete, all three stories can run in parallel:

# Developer A: User Story 1 (AreaChart)
Tasks T003-T015

# Developer B: User Story 2 (ScaleIn)
Tasks T016-T022

# Developer C: User Story 3 (SlideIn)
Tasks T023-T028
```

---

## Implementation Strategy

### MVP First (User Story 1 Only)

1. Complete Phase 1: Setup (T001-T002)
2. Complete Phase 2: User Story 1 - AreaChart (T003-T015)
3. **STOP and VALIDATE**: Run AreaChart tests, verify all acceptance scenarios
4. Can deploy/demo with just AreaChart as MVP

### Incremental Delivery

1. Setup → Foundation ready
2. Add AreaChart (US1) → Test → Deploy (MVP!)
3. Add ScaleIn (US2) → Test → Deploy
4. Add SlideIn (US3) → Test → Deploy
5. Polish → Final release

### Parallel Team Strategy

With multiple developers:

1. All complete Setup together (Phase 1)
2. Once Setup done:
   - Developer A: AreaChart (US1) - 13 tasks
   - Developer B: ScaleIn (US2) - 7 tasks
   - Developer C: SlideIn (US3) - 6 tasks
3. All complete Polish together (Phase 5)

---

## Task Summary

| Phase | User Story | Task Count | Parallelizable |
|-------|------------|------------|----------------|
| Phase 1 | Setup | 2 | 2 (100%) |
| Phase 2 | US1 - AreaChart | 13 | 0 (sequential) |
| Phase 3 | US2 - ScaleIn | 7 | 0 (sequential) |
| Phase 4 | US3 - SlideIn | 6 | 0 (sequential) |
| Phase 5 | Polish | 6 | 1 (17%) |
| **Total** | | **34** | 3 + stories parallel |

---

## Notes

- TDD tests already exist and are skipped - unskip as components are implemented
- All animation components must use shared motionVariants for consistency
- All components must respect `prefers-reduced-motion` (constitution requirement)
- Commit after each task or logical group
- Each user story can be demoed independently
- US4 (Curve Types) is merged into US1 as it's part of AreaChart implementation
