# Tasks: Page Background Glow Effect

**Input**: Design documents from `/specs/002-page-background/`
**Prerequisites**: plan.md, spec.md, research.md, quickstart.md

**Tests**: Visual comparison tests only (no automated tests requested)

**Organization**: Tasks organized by user story for independent validation

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (US1, US2, US3)
- Include exact file paths in descriptions

---

## Phase 1: User Story 1 - Visual Consistency with Reference (Priority: P1) MVP

**Goal**: Add atmospheric radial gradient glow effect matching the reference design

**Independent Test**: Visual comparison of StyleGuidePage against `ref/style/index.html` shows matching background effect with copper glow in upper-left area

### Implementation for User Story 1

- [x] T001 [US1] Change base background from `bg-brand-slate` to `bg-black` in dark mode wrapper in src/pages/StyleGuidePage.tsx
- [x] T002 [US1] Add fixed-position overlay div with radial gradient background in src/pages/StyleGuidePage.tsx
- [x] T003 [US1] Apply three-layer radial gradient (slate top-left, navy top-right, copper bottom-right) in src/pages/StyleGuidePage.tsx
- [x] T004 [US1] Ensure overlay uses `position: fixed`, `inset: 0`, `z-index: -1` in src/pages/StyleGuidePage.tsx
- [x] T005 [US1] Verify glow remains fixed during page scroll in browser

**Checkpoint**: StyleGuidePage displays atmospheric glow effect matching reference in dark mode

---

## Phase 2: User Story 2 - Theme-Aware Background (Priority: P2)

**Goal**: Background glow adjusts opacity based on current theme

**Independent Test**: Toggle theme and verify opacity changes (80% dark, 30% light) with smooth transition

### Implementation for User Story 2

- [x] T006 [US2] Add theme-conditional opacity classes (`opacity-80` dark, `opacity-30` light) in src/pages/StyleGuidePage.tsx
- [x] T007 [US2] Add `transition-opacity duration-300` for smooth theme transitions in src/pages/StyleGuidePage.tsx
- [x] T008 [US2] Verify light mode shows subtle glow effect in browser
- [x] T009 [US2] Verify theme toggle produces smooth opacity transition

**Checkpoint**: Background glow correctly adjusts for both dark and light themes

---

## Phase 3: User Story 3 - Performance and Accessibility (Priority: P3)

**Goal**: Background effect is non-interactive and accessible

**Independent Test**: Click all interactive elements on page and verify no blocked interactions

### Implementation for User Story 3

- [x] T010 [US3] Add `pointer-events-none` class to overlay in src/pages/StyleGuidePage.tsx
- [x] T011 [US3] Add `aria-hidden="true"` attribute to overlay in src/pages/StyleGuidePage.tsx
- [x] T012 [US3] Verify all page buttons, links, and inputs remain clickable in browser
- [x] T013 [US3] Verify no layout shift or content reflow during page load

**Checkpoint**: All user stories complete - background is visual, non-blocking, accessible

---

## Phase 4: Polish & Validation

**Purpose**: Final verification and cleanup

- [x] T014 Run `npm run typecheck` to verify no TypeScript errors
- [x] T015 Run `npm run lint` to verify no ESLint errors
- [x] T016 Run `npm run build` to verify production build succeeds
- [x] T017 Run quickstart.md validation steps (all 8 checkpoints)
- [x] T018 Visual comparison: dark mode matches reference screenshot
- [x] T019 Visual comparison: light mode shows appropriate subtle effect
- [x] T020 Responsive check: glow visible at 320px and 2560px viewport widths

---

## Dependencies & Execution Order

### Phase Dependencies

- **Phase 1 (US1)**: No dependencies - can start immediately
- **Phase 2 (US2)**: Depends on Phase 1 (overlay element must exist)
- **Phase 3 (US3)**: Depends on Phase 1 (overlay element must exist)
- **Phase 4 (Polish)**: Depends on all user stories being complete

### User Story Dependencies

- **User Story 1 (P1)**: No dependencies - creates the overlay element
- **User Story 2 (P2)**: Requires overlay from US1 - adds theme-awareness
- **User Story 3 (P3)**: Requires overlay from US1 - adds accessibility attributes

### Within Each User Story

- Implementation tasks are sequential (same file modifications)
- Verification tasks follow implementation
- Browser verification after code changes

### Parallel Opportunities

Since all tasks modify the same file (`StyleGuidePage.tsx`), parallelization is limited. However:
- T005, T008, T009, T012, T013 are browser verification tasks and can be batched
- T014, T015, T016 can run in parallel (different tools)
- T018, T019, T020 can be done together (visual verification session)

---

## Parallel Example: Verification Tasks

```bash
# Run all linting/build tasks in parallel:
npm run typecheck &
npm run lint &
npm run build
wait

# Batch all browser verifications together:
# Open browser once, verify:
#   - Glow effect matches reference (T005, T018)
#   - Theme toggle works (T08, T09, T19)
#   - Clicks work (T012)
#   - No layout shift (T013)
#   - Responsive (T020)
```

---

## Implementation Strategy

### MVP First (User Story 1 Only)

1. Complete Phase 1: Add basic glow overlay
2. **STOP and VALIDATE**: Compare against reference
3. If matches, MVP is complete!

### Incremental Delivery

1. Add glow overlay (US1) -> Verify -> Dark mode works
2. Add theme support (US2) -> Verify -> Both themes work
3. Add accessibility (US3) -> Verify -> Non-blocking, accessible
4. Polish -> Run all validations -> Production ready

### Single Developer Strategy

1. Open StyleGuidePage.tsx
2. Make all code changes (T001-T007, T010-T011)
3. Run browser verification session (T005, T08-T09, T12-T13)
4. Run automated checks (T14-T16)
5. Run quickstart validation (T17)
6. Final visual comparison (T18-T20)

---

## Notes

- All code changes are in single file: `src/pages/StyleGuidePage.tsx`
- Gradient values from `ref/style/assets/css/design-tokens.css`
- Reference implementation in `ref/style/assets/css/base.css` lines 74-91
- Use inline `style` prop for complex radial gradients (not expressible in Tailwind)
- Commit after each user story phase for clean history
