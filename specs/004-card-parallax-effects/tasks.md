# Tasks: Card Parallax Effects

**Input**: Design documents from `/specs/004-card-parallax-effects/`
**Prerequisites**: plan.md, spec.md, research.md, quickstart.md, contracts/
**Skill Governance**: animation-designer Claude Skill (per Constitution II. Animation Standards)

**Tests**: Not explicitly requested - test tasks omitted.

**Organization**: Tasks organized by user story with explicit skill references. US1 and US2 are tightly coupled (ParallaxLayer includes `useReducedMotion` per skill accessibility pattern).

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (e.g., US1, US2)
- **[Skill]**: Animation-designer skill reference for motion-related tasks
- Include exact file paths in descriptions

## Skill Pattern Reference

> **animation-designer Skill** governs all motion/animation tasks per Constitution II.

| Pattern | Skill Source | Application |
|---------|--------------|-------------|
| Parallax hooks | "Scroll Animations → Parallax Effect" | `useScroll` + `useTransform` |
| Performance | "Animation Best Practices → Performance" | Transform-only (`y` prop) |
| Accessibility | "Reduce Motion (Accessibility)" | `useReducedMotion` bypass |
| Speed ratio | Skill example: `[0, 500], [0, 150]` = 0.3 | We use 0.15 for subtlety |

## User Story Mapping

| Story | Priority | Description | Skill Pattern |
|-------|----------|-------------|---------------|
| US1 | P1 | Visual Depth Through Scroll Parallax | Parallax Effect pattern |
| US2 | P1 | Accessible Animation Experience | Reduce Motion pattern |
| US3 | P2 | Smooth Performance | Performance best practices |

**Note**: US1 and US2 are implemented together since ParallaxLayer includes `useReducedMotion` accessibility support per skill pattern.

---

## Phase 1: Setup & Skill Validation

**Purpose**: Verify existing components follow animation-designer skill patterns

**Skill Reference**: "Scroll Animations → Parallax Effect"

```typescript
// animation-designer recommended pattern
const { scrollY } = useScroll()
const y = useTransform(scrollY, [0, 500], [0, 150])
```

- [x] T001 [Skill: Parallax Effect] Verify ParallaxLayer component exists at `src/components/animations/ParallaxLayer.tsx` and uses `useScroll` + `useTransform` hooks per skill pattern
- [x] T002 [Skill: Reduce Motion] Verify ParallaxLayer implements `useReducedMotion` accessibility bypass per skill pattern in `src/components/animations/ParallaxLayer.tsx`
- [x] T003 [Skill: Performance] Verify ParallaxLayer uses transform-only animation (`y` style prop) per skill performance guidelines in `src/components/animations/ParallaxLayer.tsx`
- [x] T004 Add ParallaxLayer import to `src/pages/StyleGuidePage.tsx`

**Checkpoint**: Skill compliance verified, import ready, proceed to wrapping cards

---

## Phase 2: US1+US2 - Core Parallax Implementation (Priority: P1) 🎯 MVP

**Goal**: Apply scroll-based parallax effects to cards in five target sections using skill-recommended patterns. Accessibility (US2) is automatically satisfied via ParallaxLayer's built-in `useReducedMotion`.

**Skill References**:

- **Parallax Effect**: `useScroll` + `useTransform` (implemented in ParallaxLayer)
- **Performance**: Transform-only animation via `y` style prop
- **Accessibility**: `useReducedMotion` bypass (built into ParallaxLayer)

**Speed Configuration** (Skill-Informed):

```typescript
// Skill example uses ratio ~0.3 (150/500)
// We use 0.15 (half) for subtle card effect per FR-009
<ParallaxLayer speed={0.15}>
```

**Independent Test**:

1. Scroll through StyleGuidePage - observe parallax motion on cards in target sections
2. Enable OS reduced motion setting - verify parallax is disabled (US2)

### Section 1: Type System

**Skill Pattern**: Individual card wrapping creates layered depth effect per skill wrapper pattern

- [x] T005 [US1+US2] Locate Type System section in `src/pages/StyleGuidePage.tsx` (search for `id="typography"` or "Type System" heading)
- [x] T006 [P] [US1+US2] [Skill: Parallax Effect] Wrap Syne/Display font demo card with `<ParallaxLayer speed={0.15}>` in `src/pages/StyleGuidePage.tsx`
- [x] T007 [P] [US1+US2] [Skill: Parallax Effect] Wrap Plus Jakarta Sans/Body font demo card with `<ParallaxLayer speed={0.15}>` in `src/pages/StyleGuidePage.tsx`
- [x] T008 [P] [US1+US2] [Skill: Parallax Effect] Wrap JetBrains Mono/Code font demo card with `<ParallaxLayer speed={0.15}>` in `src/pages/StyleGuidePage.tsx`

### Section 2: Spacing & Layout

**Skill Pattern**: Consistent speed value (0.15) across all cards per skill guidance on avoiding disorientation

- [x] T009 [US1+US2] Locate Spacing & Layout section in `src/pages/StyleGuidePage.tsx` (search for `id="spacing"` or "Spacing & Layout" heading)
- [x] T010 [US1+US2] [Skill: Parallax Effect] Wrap spacing scale demo cards with `<ParallaxLayer speed={0.15}>` in `src/pages/StyleGuidePage.tsx`
- [x] T011 [US1+US2] [Skill: Parallax Effect] Wrap border radius demo cards with `<ParallaxLayer speed={0.15}>` in `src/pages/StyleGuidePage.tsx`
- [x] T012 [US1+US2] [Skill: Parallax Effect] Wrap shadow/glass effect demo cards with `<ParallaxLayer speed={0.15}>` in `src/pages/StyleGuidePage.tsx`

### Section 3: Progress & Loading

- [x] T013 [US1+US2] Locate Progress & Loading section in `src/pages/StyleGuidePage.tsx` (search for `id="loading"` or "Progress & Loading" heading)
- [x] T014 [US1+US2] [Skill: Parallax Effect] Wrap progress bar demo cards with `<ParallaxLayer speed={0.15}>` in `src/pages/StyleGuidePage.tsx`
- [x] T015 [US1+US2] [Skill: Parallax Effect] Wrap skeleton loader demo cards with `<ParallaxLayer speed={0.15}>` in `src/pages/StyleGuidePage.tsx`
- [x] T016 [US1+US2] [Skill: Parallax Effect] Wrap circular progress demo cards with `<ParallaxLayer speed={0.15}>` in `src/pages/StyleGuidePage.tsx`

### Section 4: Gradient Borders

- [x] T017 [US1+US2] Locate Gradient Borders section in `src/pages/StyleGuidePage.tsx` (search for `id="borders"` or "Gradient Borders" heading)
- [x] T018 [US1+US2] [Skill: Parallax Effect] Wrap static gradient border demo cards with `<ParallaxLayer speed={0.15}>` in `src/pages/StyleGuidePage.tsx`
- [x] T019 [US1+US2] [Skill: Parallax Effect] Wrap animated gradient border demo cards with `<ParallaxLayer speed={0.15}>` in `src/pages/StyleGuidePage.tsx`

### Section 5: Continuous Animations

- [x] T020 [US1+US2] Locate Continuous Animations section in `src/pages/StyleGuidePage.tsx` (search for "Continuous Animations" heading)
- [x] T021 [US1+US2] [Skill: Parallax Effect] Wrap blob morph animation demo cards with `<ParallaxLayer speed={0.15}>` in `src/pages/StyleGuidePage.tsx`
- [x] T022 [US1+US2] [Skill: Parallax Effect] Wrap shimmer/float animation demo cards with `<ParallaxLayer speed={0.15}>` in `src/pages/StyleGuidePage.tsx`

**Checkpoint**: US1 and US2 complete - all five target sections have parallax cards with built-in accessibility support

---

## Phase 3: US3 - Performance Validation (Priority: P2)

**Goal**: Verify parallax effects maintain smooth 60fps performance per animation-designer skill guidelines

**Skill Reference**: "Animation Best Practices → Performance"

```typescript
// ✅ Good: Animate transform and opacity (GPU accelerated)
<motion.div animate={{ x: 100, opacity: 0.5 }} />

// ❌ Bad: Animate width, height (triggers layout)
<motion.div animate={{ width: '100%', height: '200px' }} />
```

**Independent Test**: Scroll through all target sections on desktop and mobile, observing for frame drops or stuttering

### Performance Validation Tasks (Skill-Governed)

- [x] T023 [US3] [Skill: Performance] Manual scroll test: Verify smooth scrolling at normal speed through all 5 sections confirms transform-only animation
- [x] T024 [US3] [Skill: Performance] Manual scroll test: Verify smooth fast/flick scrolling without jarring jumps (no layout thrashing)
- [x] T025 [US3] [Skill: Performance] Verify cards remain within section boundaries during parallax motion (overflow handling per skill)
- [x] T026 [US3] Verify all interactive elements (buttons, links) on parallax cards remain clickable

**Checkpoint**: US3 complete - performance validated per skill guidelines

---

## Phase 4: Skill Compliance & Cross-Cutting Validation

**Purpose**: Final verification against animation-designer skill patterns and success criteria

### Skill Compliance Checklist

- [x] T027 [Skill: Parallax Effect] Verify ParallaxLayer uses `useScroll` + `useTransform` per skill pattern (SC-001 coverage)
- [x] T028 [Skill: Performance] Verify only `transform`/`opacity` animated - no layout properties per skill "❌ Bad" examples
- [x] T029 [Skill: Reduce Motion] Accessibility test: Enable prefers-reduced-motion in OS and verify all parallax is disabled (SC-002)
- [x] T030 [Skill: Performance] Verify 60fps maintained during scroll per skill/Constitution VII (SC-003)

### Build Validation

- [x] T031 Run `npm run typecheck` to verify no TypeScript errors
- [x] T032 Run `npm run lint` to verify no linting errors
- [x] T033 Run `npm run build` and verify bundle size increase is under 5KB (SC-004)
- [x] T034 Run quickstart.md validation checklist (Skill-Aligned section)

---

## Dependencies & Execution Order

### Phase Dependencies

```text
Phase 1: Setup & Skill Validation (T001-T004)
    │
    ▼
Phase 2: US1+US2 (T005-T022) ← MVP Complete (Parallax + Accessibility)
    │
    ▼
Phase 3: US3 (T023-T026) ← All stories complete (Performance)
    │
    ▼
Phase 4: Skill Compliance (T027-T034)
```

### Task Dependencies

**Phase 1 (Sequential - Skill Validation)**:

- T001-T003: Skill compliance verification (parallel within phase)
- T004: Depends on T001-T003 passing

**Phase 2 (Section-by-Section)**:

- T005 → T006-T008 (locate before wrap, Type System cards parallel)
- T009 → T010-T012 (locate before wrap)
- T013 → T014-T016 (locate before wrap)
- T017 → T018-T019 (locate before wrap)
- T020 → T021-T022 (locate before wrap)

**Phase 3 (Any Order)**:

- T023-T026: Validation tasks, no dependencies between them

**Phase 4 (Any Order after Phase 3)**:

- T027-T034: Final validation, no internal dependencies

### Parallel Opportunities

**Phase 2 - Type System Section** (after T005):

```text
T006 [P] Font card 1 (Syne)
T007 [P] Font card 2 (Plus Jakarta Sans)
T008 [P] Font card 3 (JetBrains Mono)
```

---

## Implementation Strategy

### MVP First (Phase 1 + Phase 2)

1. Complete Phase 1: Skill Validation (10 min)
2. Complete Phase 2: Apply parallax to all 5 sections (30-45 min)
3. **STOP and VALIDATE**:
   - Test parallax motion (US1)
   - Test reduced motion bypass (US2)
4. At this point US1 and US2 are complete

### Full Feature (Add Phase 3)

1. Complete Phase 3: Performance validation (15 min)
2. **VALIDATE**: Scroll at various speeds, check for jank
3. US3 verified per skill performance guidelines

### Production Ready (Add Phase 4)

1. Complete Phase 4: Skill compliance & build validation (15 min)
2. All success criteria verified against skill patterns
3. Feature ready for merge

---

## Skill-Informed Decision Summary

| Task Area | Skill Pattern Applied | Skill Source |
|-----------|----------------------|--------------|
| Component selection | Use `useScroll` + `useTransform` | "Parallax Effect" example |
| Speed value | 0.15 (half of skill's 0.3 ratio) | Skill offset pattern |
| Animated property | `y` transform only | "Performance → ✅ Good" |
| Accessibility | `useReducedMotion` bypass | "Reduce Motion" pattern |
| Wrapper approach | Individual cards | Skill wrapper pattern |
| Easing | None (scroll-linked) | Skill easing guidance |

---

## Summary

| Phase | Tasks | Stories Covered | Skill Patterns |
|-------|-------|-----------------|----------------|
| Phase 1: Setup | T001-T004 | Foundation | Skill validation |
| Phase 2: US1+US2 | T005-T022 | US1, US2 | Parallax + Reduce Motion |
| Phase 3: US3 | T023-T026 | US3 | Performance |
| Phase 4: Compliance | T027-T034 | Validation | All patterns |
| **Total** | **34 tasks** | **3 user stories** | **Full skill governance** |

---

## Notes

- [P] tasks = different elements, no dependencies
- [Skill: X] = animation-designer skill pattern reference
- US1+US2 are tightly coupled - ParallaxLayer includes `useReducedMotion` accessibility
- US3 is validation-focused, not implementation
- All modifications in single file: `src/pages/StyleGuidePage.tsx`
- Estimated total time: 1-2 hours per quickstart.md
- All motion decisions governed by animation-designer skill per Constitution II
