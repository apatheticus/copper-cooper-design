# Application Inventory

> **Purpose**: Documents application routes, test journeys, entities, and component coverage.
> **FR-032**: System MUST generate APP_INVENTORY.md documenting routes, journeys, entities, and APIs.

## Application Routes

| Route | Page Component | Description | Test Coverage |
|-------|----------------|-------------|---------------|
| `/` | `Landing` | Marketing landing page with hero section | E2E, Integration, A11y |
| `/dashboard` | `DashboardPage` | Main dashboard with charts and stats | E2E, Integration, A11y |
| `/styleguide` | `StyleGuidePage` | Component showcase and design system | E2E, Integration, A11y |

## E2E Test Journeys

### Navigation Journey (`tests/e2e/journeys/navigation.spec.ts`)

| Test | Description | Routes Covered |
|------|-------------|----------------|
| Load landing page | Verify landing page renders | `/` |
| Display landing header | Check branding visible | `/` |
| Navigate to StyleGuide | Click link, verify navigation | `/` → `/styleguide` |
| Navigate to Dashboard | Click link, verify navigation | `/` → `/dashboard` |
| Navigate back from StyleGuide | Return to landing | `/styleguide` → `/` |
| Navigate back from Dashboard | Return to landing | `/dashboard` → `/` |
| Theme toggle | Switch themes via toggle | Any |

### UI Components Journey (`tests/e2e/journeys/ui-components.spec.ts`)

| Test | Description | Components Covered |
|------|-------------|-------------------|
| Button interactions | Click, hover, variants | Button |
| Form controls | Input, toggle, checkbox | Input, Toggle, Checkbox |
| Modal operations | Open, close, focus trap | Modal |
| Dropdown behavior | Select options | Dropdown |
| Tooltip display | Hover trigger | Tooltip |
| Card rendering | Variants and content | Card |
| Badge display | Different variants | Badge |

### Charts Journey (`tests/e2e/journeys/charts.spec.ts`)

| Test | Description | Components Covered |
|------|-------------|-------------------|
| Line chart | Render with data | LineChart |
| Bar chart | Render with data | BarChart |
| Pie/Donut chart | Render with segments | PieChart, DonutChart |
| Sparkline | Inline chart | Sparkline |
| Gauge chart | Progress indicator | GaugeChart |

### Animations Journey (`tests/e2e/journeys/animations.spec.ts`)

| Test | Description | Components Covered |
|------|-------------|-------------------|
| Fade in | Opacity transitions | FadeIn |
| Slide in | Position transitions | SlideIn |
| Scale in | Transform transitions | ScaleIn |
| Stagger children | Sequenced animations | StaggerChildren |
| Reduced motion | Respects preference | All animation wrappers |

### Accessibility Journey (`tests/e2e/journeys/accessibility.spec.ts`)

| Test | Description | Scope |
|------|-------------|-------|
| Landing page a11y | axe-core scan | `/` |
| Dashboard page a11y | axe-core scan | `/dashboard` |
| StyleGuide page a11y | axe-core scan | `/styleguide` |
| Keyboard navigation | Tab order verification | All pages |
| Focus indicators | Visible focus styles | All interactive elements |
| Theme toggle a11y | Accessible toggle | Theme button |
| Mobile viewport a11y | Responsive accessibility | All pages at 375px |
| Reduced motion | Motion preferences | All pages |

## Component Inventory

### UI Components (`src/components/ui/`)

| Component | Test File | Test Type | A11y Tests |
|-----------|-----------|-----------|------------|
| Alert | - | - | - |
| Avatar | - | - | - |
| Badge | `Badge.test.tsx` | Unit/Component | Yes |
| Button | `Button.test.tsx` | Unit/Component | Yes |
| Card | `Card.test.tsx` | Unit/Component | Yes |
| Checkbox | - | - | - |
| Dropdown | `Dropdown.test.tsx` | Unit/Component | Yes |
| Input | `Input.test.tsx` | Unit/Component | Yes |
| Modal | `Modal.test.tsx` | Unit/Component | Yes |
| Progress | `ProgressBar.test.tsx` | Unit/Component | Yes |
| Radio | - | - | - |
| Select | - | - | - |
| Skeleton | - | - | - |
| Spinner | - | - | - |
| StatCard | - | - | - |
| Table | - | - | - |
| Tabs | `Tabs.test.tsx` | Unit/Component | Yes |
| Textarea | - | - | - |
| ThemeToggle | - | E2E only | E2E |
| Toast | - | - | - |
| Toggle | `Toggle.test.tsx` | Unit/Component | Yes |
| Tooltip | `Tooltip.test.tsx` | Unit/Component | Yes |

### Chart Components (`src/components/charts/`)

| Component | Test File | Test Type |
|-----------|-----------|-----------|
| BarChart | `BarChart.test.tsx` | Unit/Component |
| DonutChart | - | E2E only |
| GaugeChart | - | E2E only |
| LineChart | `LineChart.test.tsx` | Unit/Component |
| PieChart | `PieChart.test.tsx` | Unit/Component |
| Sparkline | - | E2E only |

### Animation Components (`src/components/animations/`)

| Component | Test File | Test Type | Reduced Motion |
|-----------|-----------|-----------|----------------|
| FadeIn | `FadeIn.test.tsx` | Unit/Component | Yes |
| GradientBorder | - | - | - |
| MagneticButton | - | - | - |
| Marquee | - | - | - |
| ParallaxLayer | - | - | - |
| ScrollCenterReveal | - | - | - |
| ScrollReveal | `ScrollReveal.test.tsx` | Unit/Component | Yes |
| StaggerChildren | `StaggerContainer.test.tsx` | Unit/Component | Yes |
| TextReveal | - | - | - |

### Layout Components (`src/components/layout/`)

| Component | Test File | Test Type |
|-----------|-----------|-----------|
| Container | - | Integration |
| Navbar | - | Integration/E2E |
| PageBackground | - | - |
| PageTransition | - | - |
| Sidebar | - | Integration/E2E |

## Utility Libraries

### `src/lib/utils.ts`

| Function | Test File | Description |
|----------|-----------|-------------|
| `cn` | `utils.test.ts` | Class name merger (clsx + tailwind-merge) |

### `src/lib/motionVariants.ts`

| Export | Test File | Description |
|--------|-----------|-------------|
| `fadeIn` | `motionVariants.test.ts` | Fade animation variant |
| `slideIn` | `motionVariants.test.ts` | Slide animation variant |
| `scaleIn` | `motionVariants.test.ts` | Scale animation variant |
| `staggerContainer` | `motionVariants.test.ts` | Stagger parent variant |
| `staggerItem` | `motionVariants.test.ts` | Stagger child variant |

## Context Providers

| Context | Location | Test Coverage |
|---------|----------|---------------|
| ThemeContext | `src/context/ThemeContext.tsx` | Integration tests via render utility |

## Hooks

| Hook | Location | Test Coverage |
|------|----------|---------------|
| useTheme | `src/hooks/useTheme.ts` | Integration tests |
| useReducedMotion | `src/hooks/useReducedMotion.ts` | Animation component tests |

---

## Coverage Summary

- **Routes**: 3/3 covered (100%)
- **E2E Journeys**: 5 journey files
- **UI Components**: 10/23 with dedicated tests (43%)
- **Chart Components**: 3/6 with dedicated tests (50%)
- **Animation Components**: 4/9 with dedicated tests (44%)
- **Utilities**: 2/2 with dedicated tests (100%)

> **Note**: Components without dedicated unit tests are covered by integration and E2E tests. See TRACEABILITY_MATRIX.md for full requirement mapping.
