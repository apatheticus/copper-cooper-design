# Tasks: Copper Cooper React Skeleton

**Input**: Design documents from `/specs/001-react-skeleton/`
**Prerequisites**: plan.md ✅, spec.md ✅, research.md ✅, data-model.md ✅, contracts/ ✅

**Tests**: Not explicitly requested in specification - test tasks omitted.

**Organization**: Tasks are grouped by user story to enable independent implementation and testing of each story.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (e.g., US1, US2, US3)
- Include exact file paths in descriptions

## Path Conventions

- **Single project**: `src/` at repository root (per constitution project structure)

---

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Project initialization and configuration files

- [x] T001 Create project directory structure per plan.md in src/components/{ui,charts,layout,animations}/, src/hooks/, src/pages/, src/lib/, src/context/, src/styles/, src/types/
- [x] T002 Initialize Vite project with React 19 and TypeScript in vite.config.ts
- [x] T003 [P] Configure TypeScript with strict mode, path aliases in tsconfig.json
- [x] T004 [P] Configure Tailwind CSS with all design tokens from v5 style guide in tailwind.config.ts
- [x] T005 [P] Configure PostCSS in postcss.config.js
- [x] T006 [P] Configure ESLint flat config with React/hooks plugins in eslint.config.ts
- [x] T007 [P] Create global CSS with font imports and base styles in src/styles/globals.css
- [x] T008 Install all dependencies: react, react-dom, framer-motion, lenis, react-router-dom, lucide-react, focus-trap-react

**Checkpoint**: Project builds with `npm run dev` (blank page is acceptable)

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Core infrastructure that MUST be complete before ANY user story can be implemented

**⚠️ CRITICAL**: No user story work can begin until this phase is complete

- [x] T009 Create utility functions with cn() class merger in src/lib/utils.ts
- [x] T010 [P] Create typed motion variants library with easings, durations, and reusable variants in src/lib/motionVariants.ts
- [x] T011 [P] Create shared TypeScript type definitions in src/types/index.ts
- [x] T012 [P] Implement useReducedMotion hook detecting OS accessibility preferences in src/hooks/useReducedMotion.ts
- [x] T013 Implement ThemeContext with theme state and data-theme attribute in src/context/ThemeContext.tsx
- [x] T014 Implement useTheme hook wrapping ThemeContext in src/hooks/useTheme.ts
- [x] T015 [P] Implement useScrollProgress hook returning normalized scroll position in src/hooks/useScrollProgress.ts
- [x] T016 [P] Implement useSmoothScroll hook integrating Lenis in src/hooks/useSmoothScroll.ts
- [x] T017 Create hooks barrel export in src/hooks/index.ts
- [x] T018 Create main.tsx entry point with React 19 root render in src/main.tsx

**Checkpoint**: Foundation ready - `npm run typecheck` passes, hooks importable

---

## Phase 3: User Story 1 - Developer Creates New Project from Skeleton (Priority: P1) 🎯 MVP

**Goal**: Developer can clone skeleton, run npm install && npm run dev, and see a working style guide page

**Independent Test**: Clone repo, run `npm install && npm run dev`, verify dev server starts within 30 seconds and displays the style guide page

### Implementation for User Story 1

- [x] T019 [US1] Create Container layout component with responsive max-width in src/components/layout/Container.tsx
- [x] T020 [US1] Create layout components barrel export in src/components/layout/index.ts
- [x] T021 [US1] Create Button component with primary variant only (MVP) in src/components/ui/Button.tsx
- [x] T022 [US1] Create Card component with default variant only (MVP) in src/components/ui/Card.tsx
- [x] T023 [US1] Create UI components barrel export in src/components/ui/index.ts
- [x] T024 [US1] Create StyleGuidePage stub showing Button and Card examples in src/pages/StyleGuidePage.tsx
- [x] T025 [US1] Create pages barrel export in src/pages/index.ts
- [x] T026 [US1] Create App.tsx with ThemeProvider, router, and routes to StyleGuidePage in src/App.tsx
- [x] T027 [US1] Verify dev server starts within 60 seconds (SC-001), HMR updates within 2 seconds and preserves component state (SC-010)
- [x] T028 [US1] Verify production build completes with npm run build

**Checkpoint**: User Story 1 complete - skeleton is fully functional and testable independently

---

## Phase 4: User Story 2 - Developer Uses UI Components with Consistent Styling (Priority: P1)

**Goal**: All UI components render with correct Liquid Glass styling in both dark and light themes

**Independent Test**: Import any UI component, render in page, toggle theme, verify styling matches design tokens in both modes

### Implementation for User Story 2

#### Core UI Components (Parallelizable)

- [x] T029 [P] [US2] Extend Button with all variants (secondary, ghost, outline), sizes, icon support in src/components/ui/Button.tsx
- [x] T030 [P] [US2] Extend Card with variants (elevated, interactive), CardHeader, CardBody, CardFooter in src/components/ui/Card.tsx
- [x] T031 [P] [US2] Create Badge component with semantic colors and size variants in src/components/ui/Badge.tsx
- [x] T032 [P] [US2] Create Alert component with semantic variants and dismissible option in src/components/ui/Alert.tsx

#### Form Components (Parallelizable)

- [x] T033 [P] [US2] Create Input component with copper glow focus ring and error states in src/components/ui/Input.tsx
- [x] T034 [P] [US2] Create Select component with options and keyboard navigation in src/components/ui/Select.tsx
- [x] T035 [P] [US2] Create Textarea component with consistent styling in src/components/ui/Textarea.tsx
- [x] T036 [P] [US2] Create Checkbox component with accessibility support in src/components/ui/Checkbox.tsx
- [x] T037 [P] [US2] Create Radio component with accessibility support in src/components/ui/Radio.tsx
- [x] T038 [P] [US2] Create Toggle switch component in src/components/ui/Toggle.tsx

#### Interactive Components

- [x] T039 [P] [US2] Create Avatar component with sizes, status indicators, group composition in src/components/ui/Avatar.tsx
- [x] T040 [P] [US2] Create Tooltip component with positioning options in src/components/ui/Tooltip.tsx
- [x] T041 [P] [US2] Create Progress component with determinate, indeterminate, circular variants in src/components/ui/Progress.tsx
- [x] T042 [P] [US2] Create Spinner component with size variants in src/components/ui/Spinner.tsx
- [x] T043 [P] [US2] Create Skeleton component with shimmer animation in src/components/ui/Skeleton.tsx

#### Complex Components (Depend on foundation)

- [x] T044 [US2] Create Modal component with focus trap, backdrop blur, keyboard dismissal in src/components/ui/Modal.tsx
- [x] T045 [US2] Create Toast component with position options and auto-dismiss in src/components/ui/Toast.tsx
- [x] T046 [US2] Create Tabs component with animated indicator and panel transitions in src/components/ui/Tabs.tsx
- [x] T047 [US2] Create Dropdown component with keyboard navigation (Enter/Space/Arrows/Escape) in src/components/ui/Dropdown.tsx
- [x] T048 [US2] Create Table component with sorting, striped, compact variants in src/components/ui/Table.tsx

#### Layout Components

- [x] T049 [P] [US2] Create Navbar component with glass effect and scroll-linked visibility in src/components/layout/Navbar.tsx
- [x] T050 [P] [US2] Create Sidebar component with navigation sections and active state in src/components/layout/Sidebar.tsx
- [x] T051 [US2] Update layout barrel export with all components in src/components/layout/index.ts
- [x] T052 [US2] Update UI barrel export with all components in src/components/ui/index.ts

**Checkpoint**: User Story 2 complete - all 20+ UI components render correctly in both themes

---

## Phase 5: User Story 3 - Developer Adds Animations to Content (Priority: P2)

**Goal**: Developer can wrap content in animation components and get professional scroll-triggered animations

**Independent Test**: Wrap element in `<FadeIn>`, scroll into view, verify smooth animation (or instant appearance if prefers-reduced-motion)

### Implementation for User Story 3

#### Core Animation Wrappers (Parallelizable)

- [x] T053 [P] [US3] Create FadeIn component with configurable direction, duration, delay in src/components/animations/FadeIn.tsx
- [x] T054 [P] [US3] Create StaggerChildren component with configurable stagger delay in src/components/animations/StaggerChildren.tsx
- [x] T055 [P] [US3] Create ScrollReveal component triggering on viewport entry in src/components/animations/ScrollReveal.tsx
- [x] T056 [P] [US3] Create ParallaxLayer component for scroll-linked parallax in src/components/animations/ParallaxLayer.tsx

#### Advanced Animation Components

- [x] T057 [P] [US3] Create MagneticButton component following cursor on hover in src/components/animations/MagneticButton.tsx
- [x] T058 [P] [US3] Create TextReveal component for character/word reveal animations in src/components/animations/TextReveal.tsx
- [x] T059 [P] [US3] Create Marquee component for infinite scrolling content in src/components/animations/Marquee.tsx
- [x] T060 [P] [US3] Create GradientBorder component with static and rotating variants in src/components/animations/GradientBorder.tsx

#### Integration

- [x] T061 [US3] Create PageTransition wrapper for route animations in src/components/layout/PageTransition.tsx
- [x] T062 [US3] Create animations barrel export in src/components/animations/index.ts
- [x] T063 [US3] Verify all animations respect prefers-reduced-motion by testing with OS setting enabled

**Checkpoint**: User Story 3 complete - all 8 animation wrappers work with reduced motion support

---

## Phase 6: User Story 4 - Developer Implements Theme Toggle (Priority: P2)

**Goal**: Developer can use useTheme hook to toggle themes with automatic persistence

**Independent Test**: Render theme toggle, click it, verify all components update within 200ms and preference persists on reload

### Implementation for User Story 4

- [x] T064 [US4] Enhance ThemeContext with system preference detection on first load in src/context/ThemeContext.tsx
- [x] T065 [US4] Add localStorage persistence to ThemeContext in src/context/ThemeContext.tsx
- [x] T066 [US4] Ensure theme switch completes within 200ms by optimizing CSS variable updates
- [x] T067 [US4] Create ThemeToggle UI component (optional helper) in src/components/ui/ThemeToggle.tsx
- [x] T068 [US4] Update UI barrel export with ThemeToggle in src/components/ui/index.ts
- [x] T069 [US4] Verify theme persists across page reloads in development and production builds

**Checkpoint**: User Story 4 complete - theme toggles fast, persists, respects system preference

---

## Phase 7: User Story 5 - Developer Displays Data with Charts (Priority: P3)

**Goal**: Developer can render animated, themed chart components with data props

**Independent Test**: Render BarChart with sample data, scroll into view, verify animated entry and hover tooltips

### Implementation for User Story 5

#### Chart Components (SVG + Framer Motion per research.md)

- [x] T070 [P] [US5] Create BarChart component with vertical/horizontal orientations in src/components/charts/BarChart.tsx
- [x] T071 [P] [US5] Create LineChart component with area fill and animated line drawing in src/components/charts/LineChart.tsx
- [x] T072 [P] [US5] Create PieChart component with animated segment reveals in src/components/charts/PieChart.tsx
- [x] T073 [P] [US5] Create DonutChart component with center content slot in src/components/charts/DonutChart.tsx
- [x] T074 [P] [US5] Create GaugeChart component with animated fill in src/components/charts/GaugeChart.tsx
- [x] T075 [P] [US5] Create Sparkline component for inline visualization in src/components/charts/Sparkline.tsx

#### Enhanced Components

- [x] T076 [US5] Create StatCard component with trend indicator and sparkline integration in src/components/ui/StatCard.tsx
- [x] T077 [US5] Create charts barrel export in src/components/charts/index.ts
- [x] T078 [US5] Update UI barrel export with StatCard in src/components/ui/index.ts

**Checkpoint**: User Story 5 complete - all 6 chart components animate on scroll with tooltips

---

## Phase 8: User Story 6 - Developer Views Component Documentation (Priority: P3)

**Goal**: Style guide page shows live examples of all components with variants demonstrated

**Independent Test**: Navigate to style guide, scroll through sections, verify all 30+ components display with working examples in both themes

### Implementation for User Story 6

- [x] T079 [US6] Expand StyleGuidePage with Typography section showing all font families/sizes in src/pages/StyleGuidePage.tsx
- [x] T080 [US6] Add Colors section showing brand, semantic, and chart palettes in src/pages/StyleGuidePage.tsx
- [x] T081 [US6] Add Buttons section with all variants and sizes in src/pages/StyleGuidePage.tsx
- [x] T082 [US6] Add Cards section with all variants in src/pages/StyleGuidePage.tsx
- [x] T083 [US6] Add Form Components section (Input, Select, Textarea, Checkbox, Radio, Toggle) in src/pages/StyleGuidePage.tsx
- [x] T084 [US6] Add Feedback Components section (Alert, Badge, Toast, Progress, Spinner) in src/pages/StyleGuidePage.tsx
- [x] T085 [US6] Add Overlay Components section (Modal, Dropdown, Tooltip) in src/pages/StyleGuidePage.tsx
- [x] T086 [US6] Add Navigation Components section (Tabs, Navbar, Sidebar) in src/pages/StyleGuidePage.tsx
- [x] T087 [US6] Add Animation Components section with live demos (FadeIn, ScrollReveal, Marquee, etc.) in src/pages/StyleGuidePage.tsx
- [x] T088 [US6] Add Charts section with sample data visualizations in src/pages/StyleGuidePage.tsx
- [x] T089 [US6] Create DashboardPage demonstrating real-world component composition in src/pages/DashboardPage.tsx
- [x] T090 [US6] Add DashboardPage route to App.tsx with navigation in src/App.tsx
- [x] T091 [US6] Update pages barrel export in src/pages/index.ts

**Checkpoint**: User Story 6 complete - comprehensive style guide with 30+ component examples

---

## Phase 9: Polish & Cross-Cutting Concerns

**Purpose**: Final improvements affecting multiple user stories

- [x] T092 [P] Audit all components for ARIA attributes and keyboard accessibility
- [ ] T093 [P] Verify Lighthouse accessibility score 90+ on StyleGuidePage
- [x] T094 [P] Optimize production build size to under 500KB gzipped (160.70KB achieved)
- [ ] T095 [P] Verify 60fps animations on mid-range device
- [x] T096 Run through quickstart.md validation steps
- [x] T097 Final code cleanup, remove any console.logs, fix linting warnings
- [x] T098 Verify all linting and type-checking passes with npm run lint && npm run typecheck
- [x] T099 [P] Add JSDoc comments with usage examples to all public component APIs in src/components/ (Constitution V requirement)
- [ ] T100 Time-box creating a test page using skeleton components to verify 15-minute target (SC-006)

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: No dependencies - can start immediately
- **Foundational (Phase 2)**: Depends on Setup completion - BLOCKS all user stories
- **User Stories (Phase 3-8)**: All depend on Foundational phase completion
  - US1 and US2 are both P1 but US2 expands US1 components
  - US3 and US4 are both P2 and can run in parallel
  - US5 and US6 are both P3 - US6 depends on US5 for chart demos
- **Polish (Phase 9)**: Depends on all user stories being complete

### User Story Dependencies

```
Phase 1: Setup
    ↓
Phase 2: Foundational (BLOCKS ALL)
    ↓
    ├── Phase 3: US1 (P1) - MVP skeleton
    │       ↓
    ├── Phase 4: US2 (P1) - All UI components (extends US1 components)
    │
    ├── Phase 5: US3 (P2) - Animations (parallel with US4)
    ├── Phase 6: US4 (P2) - Theme toggle (parallel with US3)
    │
    ├── Phase 7: US5 (P3) - Charts
    │       ↓
    └── Phase 8: US6 (P3) - Documentation (needs US5 for chart demos)
            ↓
        Phase 9: Polish
```

### Within Each User Story

- Models/Types first (if any)
- Core components before complex components
- Barrel exports after components
- Integration/verification last

### Parallel Opportunities

**Phase 1 Setup** (all [P] tasks can run in parallel):

- T003, T004, T005, T006, T007 can all run in parallel

**Phase 2 Foundational** (most [P] tasks can run in parallel):

- T010, T011, T012, T015, T016 can all run in parallel

**User Story 2** (most components are [P]):

- T029-T043 (14 simple components) can all run in parallel
- T044-T048 (complex components) depend on foundation but are sequential

**User Story 3** (all animation components are [P]):

- T053-T060 (8 components) can all run in parallel

**User Story 5** (all chart components are [P]):

- T070-T075 (6 components) can all run in parallel

---

## Parallel Example: User Story 2 Components

```bash
# Launch all simple UI components together:
Task: "Create Badge component in src/components/ui/Badge.tsx"
Task: "Create Alert component in src/components/ui/Alert.tsx"
Task: "Create Input component in src/components/ui/Input.tsx"
Task: "Create Select component in src/components/ui/Select.tsx"
Task: "Create Textarea component in src/components/ui/Textarea.tsx"
Task: "Create Checkbox component in src/components/ui/Checkbox.tsx"
Task: "Create Radio component in src/components/ui/Radio.tsx"
Task: "Create Toggle component in src/components/ui/Toggle.tsx"
Task: "Create Avatar component in src/components/ui/Avatar.tsx"
Task: "Create Tooltip component in src/components/ui/Tooltip.tsx"
Task: "Create Progress component in src/components/ui/Progress.tsx"
Task: "Create Spinner component in src/components/ui/Spinner.tsx"
Task: "Create Skeleton component in src/components/ui/Skeleton.tsx"
```

---

## Parallel Example: User Story 3 Animation Wrappers

```bash
# Launch all animation components together:
Task: "Create FadeIn component in src/components/animations/FadeIn.tsx"
Task: "Create StaggerChildren component in src/components/animations/StaggerChildren.tsx"
Task: "Create ScrollReveal component in src/components/animations/ScrollReveal.tsx"
Task: "Create ParallaxLayer component in src/components/animations/ParallaxLayer.tsx"
Task: "Create MagneticButton component in src/components/animations/MagneticButton.tsx"
Task: "Create TextReveal component in src/components/animations/TextReveal.tsx"
Task: "Create Marquee component in src/components/animations/Marquee.tsx"
Task: "Create GradientBorder component in src/components/animations/GradientBorder.tsx"
```

---

## Implementation Strategy

### MVP First (User Story 1 Only)

1. Complete Phase 1: Setup
2. Complete Phase 2: Foundational (CRITICAL - blocks all stories)
3. Complete Phase 3: User Story 1
4. **STOP and VALIDATE**: Test User Story 1 independently
   - `npm install && npm run dev` works
   - StyleGuidePage loads with Button and Card
   - HMR works
   - `npm run build` succeeds
5. Deploy/demo if ready - you have a working skeleton!

### Incremental Delivery

1. **Setup + Foundational** → Foundation ready
2. **Add US1** → Test independently → **MVP deployed** 🎯
3. **Add US2** → Test independently → Full component library
4. **Add US3 + US4** (parallel) → Animations + theming complete
5. **Add US5** → Charts available
6. **Add US6** → Comprehensive documentation
7. Each story adds value without breaking previous stories

### Task Count Summary

| Phase | Tasks | Parallel |
|-------|-------|----------|
| Phase 1: Setup | 8 | 5 |
| Phase 2: Foundational | 10 | 6 |
| Phase 3: US1 (P1) | 10 | 0 |
| Phase 4: US2 (P1) | 24 | 17 |
| Phase 5: US3 (P2) | 11 | 8 |
| Phase 6: US4 (P2) | 6 | 0 |
| Phase 7: US5 (P3) | 9 | 6 |
| Phase 8: US6 (P3) | 13 | 0 |
| Phase 9: Polish | 9 | 4 |
| Post-Implementation Fixes | 16 | 0 |
| StyleGuidePage Completeness | 10 | 0 |
| **TOTAL** | **124** | **46** |

---

## Notes

- [P] tasks = different files, no dependencies - can run simultaneously
- [Story] label maps task to specific user story for traceability
- Each user story should be independently completable and testable
- Commit after each task or logical group
- Stop at any checkpoint to validate story independently
- All components must pass `npm run typecheck` and `npm run lint`
- Verify animations respect `prefers-reduced-motion` throughout

---

## Post-Implementation Fixes (After Phase 7)

**Purpose**: Document fixes and improvements made after initial Phase 7 completion

### Animation Behavior Fixes

- [x] T101 [FIX] Update FadeIn.tsx - change from `whileInView` to `useInView` + conditional `animate` for bidirectional animations
- [x] T102 [FIX] Update StaggerChildren.tsx - change to `useInView` + `animate` prop, default `triggerOnce=false`
- [x] T103 [FIX] Update TextReveal.tsx - change to `useInView` + `animate` prop, default `triggerOnce=false`
- [x] T104 [FIX] Update ScrollReveal.tsx - change to `useInView` + `animate` prop, default `once=false`, fix margin type assertion

### Chart Animation Fixes

- [x] T105 [FIX] Update BarChart.tsx - change `once: true` to `once: false` in useInView
- [x] T106 [FIX] Update LineChart.tsx - change `once: true` to `once: false` in useInView
- [x] T107 [FIX] Update GaugeChart.tsx - change `once: true` to `once: false` in useInView
- [x] T108 [FIX] Update DonutChart.tsx - change `once: true` to `once: false` in useInView
- [x] T109 [FIX] Update PieChart.tsx - change `once: true` to `once: false` in useInView
- [x] T110 [FIX] Update Sparkline.tsx - change `once: true` to `once: false` in useInView

### StyleGuidePage TypeScript Fixes

- [x] T111 [FIX] Fix Navbar usage - add compound component children (NavbarBrand, NavbarNav, NavbarLink, NavbarActions)
- [x] T112 [FIX] Fix Alert props - change `onClose` to `dismissible` + `onDismiss`
- [x] T113 [FIX] Fix Textarea props - change `hint` to `helperText`
- [x] T114 [FIX] Fix Tabs usage - change to compound pattern with TabList, Tab, TabPanel
- [x] T115 [FIX] Fix Modal usage - change to compound pattern with ModalHeader, ModalBody, ModalFooter
- [x] T116 [FIX] Fix Progress props - change `showValue` to `showLabel`, remove unsupported `label` prop

**Checkpoint**: All post-implementation fixes verified with `npm run typecheck && npm run lint`

### StyleGuidePage Completeness Fixes

- [x] T120 [FIX] Add extended color palettes (slate scale 50-900, warm scale 50-900, chart colors 1-8) to StyleGuidePage.tsx
- [x] T121 [FIX] Add Spacing & Layout section (spacing scale, border radius, shadows, glass effects) to StyleGuidePage.tsx
- [x] T122 [FIX] Fix Alert semantic color backgrounds in StyleGuidePage.tsx
- [x] T123 [FIX] Fix Toggle switch functionality with controlled state in StyleGuidePage.tsx
- [x] T124 [FIX] Add Avatar variants (size labels, status indicators, AvatarGroup demo) in StyleGuidePage.tsx
- [x] T125 [FIX] Add Progress variants (indeterminate, circular progress with sizes) in StyleGuidePage.tsx
- [x] T126 [FIX] Animated gradient borders already working - no fix needed
- [x] T127 [FIX] Add missing CSS animation demos (blob morph, shimmer, float, pulse) in StyleGuidePage.tsx
- [x] T128 [FIX] Add missing component demos (Dropdown, Table, Toast) in StyleGuidePage.tsx
- [x] T129 [FIX] Add PieChart demo to Charts section in StyleGuidePage.tsx

**Checkpoint**: StyleGuidePage matches reference at `ref/style/index.html`
