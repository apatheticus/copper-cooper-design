# Architecture Overview

> For detailed requirements and coding standards, see the [Constitution](.specify/memory/constitution.md).

## Project Structure

```
src/
├── components/
│   ├── ui/              # Core UI primitives (Button, Card, Input, etc.)
│   ├── charts/          # Data visualization (BarChart, LineChart, etc.)
│   ├── layout/          # Page structure (Navbar, Sidebar, Container)
│   └── animations/      # Animation wrappers (FadeIn, ScrollReveal, etc.)
├── hooks/               # Custom React hooks
├── pages/               # Route pages (StyleGuidePage, DashboardPage)
├── lib/                 # Utilities (utils.ts, motionVariants.ts)
├── context/             # React contexts (ThemeContext)
├── styles/              # Global CSS
├── types/               # Shared TypeScript definitions
├── App.tsx              # Root component with router
└── main.tsx             # Application entry point
```

## Technology Stack

| Technology | Version | Purpose |
|------------|---------|---------|
| React | 19 | UI framework |
| TypeScript | ~5.9 (strict) | Type safety |
| Vite | 7.x | Build tooling |
| Tailwind CSS | 3.x | Styling |
| Framer Motion | 12.x | Animations (only permitted library) |
| Lenis | 1.x | Smooth scrolling |
| react-router-dom | 7.x | Client-side routing |
| lucide-react | Latest | Icon library |

## Component Organization

### UI Components (`src/components/ui/`)

Core primitives that form the design system foundation:

- **Buttons**: Primary, secondary, ghost, outline variants (xs–xl sizes)
- **Cards**: Default, elevated, interactive with glass effects
- **Forms**: Input, Select, Textarea, Checkbox, Radio, Toggle
- **Feedback**: Alert, Badge, Toast, Progress, Spinner, Skeleton
- **Overlay**: Modal, Dropdown, Tooltip
- **Data**: Table, Tabs, Avatar, AvatarGroup
- **Enhanced**: GradientBorder, StatCard

### Chart Components (`src/components/charts/`)

Animated data visualizations:

- BarChart, LineChart, AreaChart
- PieChart, DonutChart, GaugeChart
- Sparkline

All charts animate on scroll entry and support hover interactions.

### Animation Wrappers (`src/components/animations/`)

Reusable motion components:

- **Basic**: FadeIn, SlideIn, ScaleIn
- **Scroll-based**: ScrollReveal, ScrollCenterReveal, ParallaxLayer
- **Text**: TextReveal, Marquee
- **Interactive**: MagneticButton, GradientBorder
- **Grouping**: StaggerChildren

### Layout Components (`src/components/layout/`)

Page structure elements:

- Navbar (glass effect, scroll-aware)
- Sidebar (collapsible navigation)
- Container (responsive width constraints)
- PageBackground (animated backgrounds)
- PageTransition (route animations)

## Hooks

| Hook | Purpose |
|------|---------|
| `useTheme` | Theme state, toggle, localStorage persistence |
| `useSmoothScroll` | Lenis smooth scroll integration |
| `useReducedMotion` | Detect `prefers-reduced-motion` preference |
| `useScrollProgress` | Normalized scroll position (0–1) |
| `useMousePosition` | Cursor position tracking |

## Design System Foundation

### Motion Variants (`src/lib/motionVariants.ts`)

Shared animation presets ensuring consistency:

**Easing Curves**:
- `smooth`: General purpose (0.25, 0.1, 0.25, 1)
- `spring`: Bouncy (0.175, 0.885, 0.32, 1.275)
- `glass`: Liquid glass aesthetic (0.22, 0.61, 0.36, 1)

**Duration Constants**:
- fast: 100ms, normal: 200ms, slow: 300ms, slower: 400ms

### Theme System

- **ThemeContext**: Provides dark/light state with toggle
- **Persistence**: localStorage with system preference fallback
- **CSS Variables**: Theme-aware values via `[data-theme]` attribute

### Design Tokens

Defined in `tailwind.config.ts`:

- **Colors**: Slate, Copper, Navy (brand); semantic palette
- **Typography**: Syne (display), Plus Jakarta Sans (body), JetBrains Mono (code)
- **Effects**: Glass shadows, glow effects, backdrop blur
- **Spacing**: 8px grid system

## Path Aliases

All imports use the `@/*` alias mapping to `src/*`:

```typescript
// Good
import { Button } from '@/components/ui';
import { useTheme } from '@/hooks/useTheme';

// Avoid
import { Button } from '../../components/ui';
```

## Configuration Files

| File | Purpose |
|------|---------|
| `tailwind.config.ts` | Design tokens, colors, typography, effects |
| `vite.config.ts` | Build config with path aliases |
| `tsconfig.json` | TypeScript strict mode settings |
| `eslint.config.ts` | Flat config with TypeScript support |
| `postcss.config.js` | PostCSS/Tailwind processing |

## Accessibility Architecture

- **WCAG 2.1 AA** compliance required
- **Reduced motion**: All animations check `prefers-reduced-motion`
- **Focus management**: Ring indicators, focus trapping in modals
- **Semantic HTML**: Proper ARIA attributes throughout

## Further Reading

- [Development Guide](DEVELOPMENT.md)
- [Contributing Guide](CONTRIBUTING.md)
- [Project Constitution](.specify/memory/constitution.md)
- [Feature Specifications](specs/001-react-skeleton/spec.md)
- [Component API Contracts](specs/001-react-skeleton/contracts/components-api.md)
