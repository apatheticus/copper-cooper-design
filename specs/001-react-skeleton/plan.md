# Implementation Plan: Copper Cooper React Skeleton

**Branch**: `001-react-skeleton` | **Date**: 2025-12-10 | **Spec**: [spec.md](./spec.md)
**Input**: Feature specification from `/specs/001-react-skeleton/spec.md`

## Summary

Build a React design system skeleton implementing the "Liquid Glass" aesthetic with Framer Motion animations. The skeleton provides 50+ reusable components (UI, layout, charts, animations), 4 custom hooks, complete dark/light theming, and demonstration pages. Technical approach uses React 19 + TypeScript strict mode + Vite + Tailwind CSS v3 + Framer Motion, following the constitution's seven core principles.

## Technical Context

**Language/Version**: TypeScript 5.x (strict mode with `noImplicitAny`, `noUncheckedIndexedAccess`)
**Primary Dependencies**:

- React 19 (UI framework)
- Vite with `@vitejs/plugin-react` (build tooling - NOT SWC)
- Tailwind CSS v3 with TypeScript config (styling)
- Framer Motion (all animations)
- Lenis (smooth scrolling)
- react-router-dom v7 (routing)
- lucide-react (icons)
- ESLint flat config in TypeScript (linting)

**Storage**: localStorage (theme preference persistence only)
**Testing**: Vitest + React Testing Library (unit/integration), Playwright (E2E) - See [research.md](./research.md#r1-testing-framework)
**Target Platform**: Modern evergreen browsers (Chrome, Firefox, Safari, Edge - latest 2 versions), iOS Safari 14+
**Project Type**: Single frontend project (design system skeleton)
**Performance Goals**:

- 60fps animations on mid-range devices
- <500KB gzipped production build (excluding fonts)
- <200ms theme switch
- <60s dev server startup

**Constraints**:

- No IE11 or legacy Edge support
- Framer Motion is the ONLY permitted animation library
- All code must be TypeScript (.ts/.tsx)
- `any` type prohibited

**Scale/Scope**:

- 16 UI components (Button, Card, Badge, Alert, Input, Select, Textarea, Checkbox, Radio, Toggle, Avatar, Modal, Toast, Tabs, Dropdown, Table, Tooltip, Progress, Spinner, Skeleton)
- 4 layout components (Navbar, Sidebar, Container, PageTransition)
- 8 animation wrappers (FadeIn, StaggerChildren, ScrollReveal, ParallaxLayer, MagneticButton, TextReveal, Marquee, GradientBorder)
- 6 chart components (BarChart, LineChart, PieChart, DonutChart, GaugeChart, Sparkline)
- 2 enhanced components (StatCard, GradientBorder)
- 4 custom hooks (useTheme, useSmoothScroll, useReducedMotion, useScrollProgress)
- 2 sample pages (StyleGuidePage, DashboardPage)

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

| Principle | Status | Evidence |
|-----------|--------|----------|
| **I. Design System Fidelity** | ✅ PASS | FR-001 requires all design tokens from v5 style guide; colors, typography, spacing defined in spec |
| **II. Animation Standards** | ✅ PASS | FR-009 requires typed motion variants library; all animation components use Framer Motion per constitution |
| **III. Accessibility First** | ✅ PASS | FR-048-050 require WCAG 2.1 AA, keyboard navigation, ARIA attributes, reduced motion support |
| **IV. TypeScript Strictness** | ✅ PASS | FR-003 requires strict mode; constitution enforces no `any`, explicit return types |
| **V. Component Reusability** | ✅ PASS | All components designed as self-contained with typed props interfaces |
| **VI. Theme Support** | ✅ PASS | FR-002, FR-005 require dark/light themes with persistence; SC-004 requires <200ms switch |
| **VII. Performance** | ✅ PASS | SC-002 (<500KB), SC-005 (60fps); constitution requires GPU-accelerated properties only |

**Gate Result**: ✅ ALL GATES PASS - Proceed to Phase 0

## Project Structure

### Documentation (this feature)

```text
specs/001-react-skeleton/
├── plan.md              # This file
├── research.md          # Phase 0 output
├── data-model.md        # Phase 1 output
├── quickstart.md        # Phase 1 output
├── contracts/           # Phase 1 output (component API contracts)
├── checklists/          # Quality validation
│   ├── requirements.md  # Spec quality checklist
│   └── clarifications.md # Ambiguity resolution
└── tasks.md             # Phase 2 output (/speckit.tasks command)
```

### Source Code (repository root)

```text
src/
├── components/
│   ├── ui/              # Core UI components (Button, Card, Badge, etc.)
│   │   ├── Button.tsx
│   │   ├── Card.tsx
│   │   ├── Badge.tsx
│   │   ├── Alert.tsx
│   │   ├── Input.tsx
│   │   ├── Select.tsx
│   │   ├── Textarea.tsx
│   │   ├── Checkbox.tsx
│   │   ├── Radio.tsx
│   │   ├── Toggle.tsx
│   │   ├── Avatar.tsx
│   │   ├── Modal.tsx
│   │   ├── Toast.tsx
│   │   ├── Tabs.tsx
│   │   ├── Dropdown.tsx
│   │   ├── Table.tsx
│   │   ├── Tooltip.tsx
│   │   ├── Progress.tsx
│   │   ├── Spinner.tsx
│   │   ├── Skeleton.tsx
│   │   ├── StatCard.tsx
│   │   └── index.ts     # Barrel export
│   ├── charts/          # Data visualization
│   │   ├── BarChart.tsx
│   │   ├── LineChart.tsx
│   │   ├── PieChart.tsx
│   │   ├── DonutChart.tsx
│   │   ├── GaugeChart.tsx
│   │   ├── Sparkline.tsx
│   │   └── index.ts
│   ├── layout/          # Page structure
│   │   ├── Navbar.tsx
│   │   ├── Sidebar.tsx
│   │   ├── Container.tsx
│   │   ├── PageTransition.tsx
│   │   └── index.ts
│   └── animations/      # Animation wrappers
│       ├── FadeIn.tsx
│       ├── StaggerChildren.tsx
│       ├── ScrollReveal.tsx
│       ├── ParallaxLayer.tsx
│       ├── MagneticButton.tsx
│       ├── TextReveal.tsx
│       ├── Marquee.tsx
│       ├── GradientBorder.tsx
│       └── index.ts
├── hooks/
│   ├── useTheme.ts
│   ├── useSmoothScroll.ts
│   ├── useReducedMotion.ts
│   ├── useScrollProgress.ts
│   └── index.ts
├── pages/
│   ├── StyleGuidePage.tsx
│   ├── DashboardPage.tsx
│   └── index.ts
├── lib/
│   ├── utils.ts         # cn() and utilities
│   └── motionVariants.ts # Shared Framer Motion variants
├── context/
│   └── ThemeContext.tsx
├── styles/
│   └── globals.css
├── types/
│   └── index.ts         # Shared type definitions
├── App.tsx
└── main.tsx

tests/
├── unit/                # Component unit tests
├── integration/         # Hook and context tests
└── e2e/                 # Playwright E2E tests
```

**Structure Decision**: Single frontend project following the constitution's required structure. All components organized by category (ui, charts, layout, animations) with barrel exports for clean imports.

### StyleGuidePage Architecture Notes

- Color system displays must include visual color swatches with hex values, not just text labels
- Extended color palettes (slate scale, warm scale, chart colors) must be displayed in addition to brand/semantic colors
- Animation demos should be interactive and show bidirectional behavior (enter/exit animations)
- Component demos must exercise all exported props and variants (sizes, colors, states)
- Spacing & Layout section should demonstrate spacing scale, border radii, shadows, and glass effects visually
- All components exported from barrel files must have corresponding demos in StyleGuidePage

## Complexity Tracking

> No violations to justify - all gates pass without exceptions.

## Phase 0: Research Items

| Unknown | Research Task | Status |
|---------|---------------|--------|
| Testing framework | Verify Vitest + RTL + Playwright is appropriate for component library | ✅ RESOLVED |
| Chart implementation | SVG vs Canvas for chart components; animation approach | ✅ RESOLVED |
| Lenis + Framer Motion sync | Best practices for integrating Lenis with Framer Motion scroll hooks | ✅ RESOLVED |
| Focus trap implementation | Library vs custom implementation for Modal focus management | ✅ RESOLVED |
| Motion variants architecture | Structure for shared motion variants library | ✅ RESOLVED |

See [research.md](./research.md) for detailed decisions and rationale.

## Phase 1 Artifacts

- [data-model.md](./data-model.md) - Entity definitions and relationships
- [contracts/](./contracts/) - Component API specifications
- [quickstart.md](./quickstart.md) - Developer setup guide

## Post-Design Constitution Re-Check

*Re-evaluation after Phase 1 design artifacts complete.*

| Principle | Status | Post-Design Evidence |
|-----------|--------|----------------------|
| **I. Design System Fidelity** | ✅ PASS | data-model.md defines all design tokens; API contracts specify token usage |
| **II. Animation Standards** | ✅ PASS | Motion variants architecture researched; all animation components use Framer Motion per contracts |
| **III. Accessibility First** | ✅ PASS | Keyboard navigation contracts defined; focus trap researched; ARIA props in all interfaces |
| **IV. TypeScript Strictness** | ✅ PASS | All interfaces use explicit types; no `any` in data model; strict generics |
| **V. Component Reusability** | ✅ PASS | Props-based API design; composition patterns defined; barrel exports planned |
| **VI. Theme Support** | ✅ PASS | ThemeContext interface complete; localStorage persistence designed |
| **VII. Performance** | ✅ PASS | SVG charts (not Canvas); Lenis+Framer sync researched; GPU-only animations |

**Post-Design Gate Result**: ✅ ALL GATES PASS - Ready for Phase 2 (tasks)

---

## Plan Status

| Phase | Status | Output |
|-------|--------|--------|
| Phase 0: Research | ✅ Complete | [research.md](./research.md) |
| Phase 1: Design | ✅ Complete | data-model.md, contracts/, quickstart.md |
| Phase 2: Tasks | ✅ Complete | [tasks.md](./tasks.md) |

**Next Step**: Run `/speckit.implement` to begin implementation, or manually execute tasks from tasks.md.
