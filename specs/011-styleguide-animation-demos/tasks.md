# Tasks: Styleguide Animation Demos

**Input**: Design documents from `/specs/011-styleguide-animation-demos/`
**Prerequisites**: plan.md (required), spec.md (required), research.md, data-model.md, quickstart.md

**Tests**: No new tests required - components already tested in Feature 010. Verification via typecheck, lint, and visual inspection.

**Organization**: Tasks are grouped by user story to enable independent implementation and testing of each story.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (e.g., US1, US2, US3)
- Include exact file paths in descriptions

## Path Conventions

- **Single project**: `src/` at repository root
- Files to modify: `src/pages/StyleGuidePage.tsx`, `src/pages/DashboardPage.tsx`

---

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Import additions and sample data that support multiple user stories

- [x] T001 [US1] Add AreaChart import to StyleGuidePage in `src/pages/StyleGuidePage.tsx` (add to existing chart imports ~line 25)
- [x] T002 [US2] Add ScaleIn, SlideIn imports to StyleGuidePage in `src/pages/StyleGuidePage.tsx` (add to animation imports ~line 13-24)
- [x] T003 [US1] Add areaChartData sample data to StyleGuidePage in `src/pages/StyleGuidePage.tsx` (after horizontalBarData ~line 118)

**Checkpoint**: Setup complete - imports and data ready for user story implementation

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Core infrastructure that MUST be complete before ANY user story can be implemented

**⚠️ Note**: No foundational work required for this feature - all components already exist from Feature 010. Proceed directly to user stories.

**Checkpoint**: Foundation ready - user story implementation can now begin

---

## Phase 3: User Story 1 - Add AreaChart Examples (Priority: P1) 🎯 MVP

**Goal**: Display AreaChart examples in StyleGuidePage and DashboardPage for developer reference

**Independent Test**: Navigate to /styleguide and /dashboard pages, verify AreaChart renders with sample data and gradient fill

### Implementation for User Story 1

- [x] T004 [US1] Add AreaChart card to StyleGuidePage charts section in `src/pages/StyleGuidePage.tsx` (after Gauge Chart ~line 1212)
  - Use FadeIn wrapper with delay={0.35}
  - Include sectionCard styling with header "Weekly Activity" and subtitle "Session duration trend"
  - Configure AreaChart with areaChartData, height={200}, gradientColor="#694425", showDots

- [x] T005 [P] [US1] Add AreaChart import to DashboardPage in `src/pages/DashboardPage.tsx`

- [x] T006 [P] [US1] Add pageViewsData sample data to DashboardPage in `src/pages/DashboardPage.tsx`
  - Weekly page views data: Mon-Sun with values 2100, 2450, 2200, 2800, 2650, 1900, 1750

- [x] T007 [US1] Add AreaChart card to DashboardPage charts row in `src/pages/DashboardPage.tsx` (after User Growth chart ~line 270)
  - Use FadeIn wrapper with delay={0.15}
  - Use Card component with CardHeader title="Page Views" and Badge variant="soft" color="warning"
  - Configure AreaChart with pageViewsData, height={220}, showDots

**Checkpoint**: AreaChart appears in both StyleGuidePage and DashboardPage - US1 complete

---

## Phase 4: User Story 2 - Add ScaleIn and SlideIn to Animation List (Priority: P2)

**Goal**: Display all 10 animation wrapper components in a 5×2 grid layout

**Independent Test**: Navigate to /styleguide Animations section, verify 10 components display in 5-column grid on desktop

### Implementation for User Story 2

- [x] T008 [US2] Update animation components grid in StyleGuidePage in `src/pages/StyleGuidePage.tsx` (~line 1484)
  - Change grid classes from `md:grid-cols-4` to `grid-cols-2 md:grid-cols-4 lg:grid-cols-5`
  - Add 'ScaleIn' and 'SlideIn' to the component name array (total 10 items)
  - Keep existing card pattern (name-only display) for consistency with other 8 components
  - Verify responsive behavior: 2 cols mobile, 4 cols tablet, 5 cols desktop

**Checkpoint**: Animation grid shows 10 components in 5×2 layout - US2 complete

---

## Phase 5: User Story 3 - Add Animation Effect Demonstrations (Priority: P2)

**Goal**: Provide live demonstrations of all animation effects with themed content

**Independent Test**: Scroll through Animation Effects section, verify each demo triggers and animates correctly

### Implementation for User Story 3

- [x] T009 [US3] Add animation effect demo section to StyleGuidePage in `src/pages/StyleGuidePage.tsx` (~line 1526)
  - Create container with ParallaxLayer and ScrollCenterReveal wrapper
  - Use 2-col mobile, 3-col md grid layout: `grid grid-cols-2 gap-6 md:grid-cols-3`

- [x] T010 [US3] Implement FadeIn demo card in `src/pages/StyleGuidePage.tsx`
  - Content: Welcome message with sparkle icon (✨ Welcome)
  - Use existing card styling pattern

- [x] T011 [P] [US3] Implement ScrollReveal demo card in `src/pages/StyleGuidePage.tsx`
  - Content: Feature highlight mini-card with "Feature Highlight" text
  - Styled as rounded-lg bg-brand-copper/20 pill

- [x] T012 [P] [US3] Implement StaggerChildren demo card in `src/pages/StyleGuidePage.tsx`
  - Content: 4 colored squares animating in sequence
  - Use StaggerChildren wrapper with StaggerItem for each square
  - Squares: h-8 w-8 rounded bg-brand-copper

- [x] T013 [P] [US3] Implement TextReveal demo card in `src/pages/StyleGuidePage.tsx`
  - Content: "Innovation" headline text
  - Style as text-xl font-bold

- [x] T014 [P] [US3] Implement MagneticButton demo card in `src/pages/StyleGuidePage.tsx`
  - Content: "Get Started" CTA button wrapped in MagneticButton
  - Use Button component with size="sm"

- [x] T015 [P] [US3] Implement GradientBorder demo card in `src/pages/StyleGuidePage.tsx`
  - Content: Premium feature card with "Premium" text
  - Style inner content as rounded-lg bg-bg px-4 py-2

- [x] T016 [P] [US3] Implement ParallaxLayer demo card in `src/pages/StyleGuidePage.tsx`
  - Content: Layered geometric shapes (navy circle + copper circle)
  - Use ParallaxLayer with speed={0.1}
  - Add h-16 container for depth effect

- [x] T017 [P] [US3] Implement ScaleIn demo card in `src/pages/StyleGuidePage.tsx`
  - Content: Achievement badge with star icon (⭐)
  - Style as h-12 w-12 rounded-full bg-success/20

- [x] T018 [P] [US3] Implement SlideIn demo card in `src/pages/StyleGuidePage.tsx`
  - Content: Toast-style notification with "Notification" text
  - Use SlideIn with direction="right"
  - Style as rounded-lg bg-info/20 pill

**Checkpoint**: All 9 animation demos render correctly - US3 complete

---

## Phase 6: Polish & Verification

**Purpose**: Quality assurance and cross-cutting verification

- [x] T019 Run `npm run typecheck` and fix any type errors
- [x] T020 [P] Run `npm run lint` and fix any lint errors
- [x] T021 Visual verification: Test StyleGuidePage charts section in browser
- [x] T022 [P] Visual verification: Test DashboardPage AreaChart in browser
- [x] T023 Visual verification: Test animation grid displays 10 items in 5×2 layout on desktop
- [x] T024 Visual verification: Test all 9 animation demos trigger correctly
- [x] T025 [P] Accessibility test: Verify animations respect prefers-reduced-motion
- [x] T026 [P] Theme test: Verify dark and light themes render correctly
- [x] T027 Responsive test: Verify grid layouts at mobile, tablet, desktop breakpoints

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: No dependencies - can start immediately
- **Foundational (Phase 2)**: Skipped - no blocking prerequisites
- **US1 (Phase 3)**: Depends on T001, T003 for StyleGuidePage; T005, T006 for DashboardPage
- **US2 (Phase 4)**: Depends on T002 for imports
- **US3 (Phase 5)**: Depends on T002 for animation imports
- **Polish (Phase 6)**: Depends on all user stories being complete

### User Story Dependencies

- **User Story 1 (P1)**: Setup imports T001, T003 → then T004 (StyleGuidePage) and T005-T007 (DashboardPage) can proceed in parallel
- **User Story 2 (P2)**: Setup import T002 → then T008
- **User Story 3 (P2)**: Setup import T002 → then T009-T018 (demos can be built in parallel after T009 creates container)

### Parallel Opportunities

- T005, T006 can run in parallel (DashboardPage additions)
- T011-T018 can run in parallel (individual demo cards after T009 creates container)
- T019, T020 can run in parallel (typecheck and lint)
- T021-T027 can mostly run in parallel (visual verification tasks)

---

## Implementation Strategy

### MVP First (User Story 1 Only)

1. Complete Phase 1: Setup (T001-T003)
2. Complete Phase 3: User Story 1 (T004-T007)
3. **STOP and VALIDATE**: Test AreaChart in both pages
4. Deploy/demo if ready

### Incremental Delivery

1. Complete Setup → Foundation ready
2. Add User Story 1 → AreaChart examples live (MVP!)
3. Add User Story 2 → Animation grid expanded to 10 items
4. Add User Story 3 → All animation demos functional
5. Complete Polish → Quality verified

### Recommended Execution Order

For a single developer:

1. T001, T002, T003 (Setup)
2. T004 (StyleGuidePage AreaChart)
3. T005, T006, T007 (DashboardPage AreaChart)
4. T008 (Animation grid update)
5. T009 (Demo container)
6. T010-T018 (Individual demos - can batch similar patterns)
7. T019-T027 (Verification)

---

## Notes

- [P] tasks = different files or independent sections, no dependencies
- [Story] label maps task to specific user story for traceability
- No new component files created - all modifications to existing pages
- Reference quickstart.md for exact code snippets
- Components from Feature 010 already have reduced-motion support built in
- Total estimated additions: ~200-300 lines across 2 files
