<div align="center">

[![Super-Linter](https://github.com/apatheticus/copper-cooper-concept/actions/workflows/super-linter.yml/badge.svg)](https://github.com/marketplace/actions/super-linter)

</div>
<div align="center">

[![License](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)
[![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg)](CONTRIBUTING.md)
# Copper Cooper Design System
</div>

<div align="center">

![Copper Cooper](https://img.shields.io/badge/Copper_Cooper-Design_System-694425?style=for-the-badge&labelColor=1D2429)

**A production-ready React foundation implementing the Copper Cooper Design System with sophisticated Framer Motion animations**

[![React](https://img.shields.io/badge/React-19-61DAFB?style=flat-square&logo=react&logoColor=white)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-Strict-3178C6?style=flat-square&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v3-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![Framer Motion](https://img.shields.io/badge/Framer_Motion-Animations-FF0055?style=flat-square&logo=framer&logoColor=white)](https://www.framer.com/motion/)
[![Vite](https://img.shields.io/badge/Vite-Build-646CFF?style=flat-square&logo=vite&logoColor=white)](https://vitejs.dev/)
[![License](https://img.shields.io/badge/License-MIT-green?style=flat-square)](LICENSE)

[Features](#features) • [Quick Start](#quick-start) • [Documentation](#documentation) • [Components](#component-library) • [Animations](#animation-system) • [Contributing](#contributing)

</div>

---

## Overview

The Copper Cooper Design System is a comprehensive design system implementation and application template that provides everything you need to build beautiful, animated React applications. Inspired by the elegant motion designs, this skeleton delivers production-ready components with sophisticated animations out of the box.

### What's Included

- 🎨 **Complete Design System** — Full implementation of the Copper Cooper Design System with "Liquid Glass" aesthetic
- ⚡ **40+ UI Components** — Buttons, cards, forms, modals, tables, and more — all animated and accessible
- 📊 **Chart Components** — Animated data visualizations with Bar, Line, Pie, Donut, Gauge, and Sparkline charts
- 🎭 **Animation Library** — Reusable motion variants and animation wrapper components
- 🌙 **Theme Support** — Dark (default) and light themes with system preference detection
- ♿ **Accessibility First** — WCAG 2.1 AA compliant with full `prefers-reduced-motion` support

---

## Governance & Specifications

This project follows **spec-driven development** using GitHub Spec Kit methodology.

### Key Documents

| Document | Purpose |
|----------|---------|
| [Constitution](.specify/memory/constitution.md) | **Primary source of truth** — Core principles, technology stack, quality standards |
| [Feature Spec](specs/001-react-skeleton/spec.md) | Detailed functional requirements (FR-001–FR-050+) |
| [AGENTS.md](AGENTS.md) | AI agent guidance (Claude, Copilot, etc.) |

### Document Hierarchy

When requirements conflict, follow this order:

1. **Constitution** (`.specify/memory/constitution.md`)
2. **Feature Specs** (`specs/*/spec.md`)
3. **Current code patterns**

### Spec System Structure

```text
.specify/           # Specification system
├── memory/         # Constitution and persistent context
├── templates/      # Spec document templates
└── commands/       # Slash commands

specs/              # Feature specifications
├── 001-react-skeleton/
│   ├── spec.md     # Requirements
│   ├── plan.md     # Implementation plan
│   ├── tasks.md    # Task breakdown
│   └── checklists/ # Verification checklists
└── ...

ref/                # Reference materials (read-only)
├── style/          # Design tokens, visual references
├── setup/          # Setup guides
└── dev/            # Development guides
```

---

## Resources

<div align="center">

[![Contributing](https://img.shields.io/badge/Contributing-Guide-blue)](CONTRIBUTING.md)
[![Development](https://img.shields.io/badge/Development-Setup-green)](DEVELOPMENT.md)
[![Architecture](https://img.shields.io/badge/Architecture-Overview-purple)](ARCHITECTURE.md)
[![Changelog](https://img.shields.io/badge/Changelog-History-orange)](CHANGELOG.md)
[![Support](https://img.shields.io/badge/Support-Help-red)](SUPPORT.md)
</div>

## Features

### Design System

| Feature | Description |
|---------|-------------|
| **Brand Colors** | Slate (#1D2429), Copper (#694425), Navy (#263643) with full semantic palette |
| **Typography** | Syne (display), Plus Jakarta Sans (body), JetBrains Mono (code) |
| **Glassmorphism** | "Liquid Glass" effects with backdrop blur, subtle gradients, and depth |
| **Responsive** | Mobile-first design with fluid typography and spacing |

### Animation Capabilities

- **Scroll-Based** — Text reveals, parallax sections, progress-linked animations, section pinning
- **Page Transitions** — Smooth crossfade between routes with AnimatePresence
- **Micro-Interactions** — Magnetic buttons, 3D card tilt, animated underlines
- **Hero Animations** — Staggered text reveals, floating elements, gradient animations
- **Loading States** — Shimmer skeletons, branded loaders, smooth transitions

### Developer Experience

- 🔧 **TypeScript Strict Mode** — Full type safety with no implicit any
- 📦 **Path Aliases** — Clean imports with `@/*` mapping to `src/*`
- 🧹 **ESLint Flat Config** — Modern TypeScript-based linting configuration
- 🎯 **Motion Variants** — Typed, reusable animation presets
- 📚 **Built-in Docs** — Interactive style guide page with live examples

---

## Quick Start

### Prerequisites

- Node.js 18+ 
- npm, yarn, or pnpm

### Installation

```bash
# Clone the repository
git clone <repository-url>
cd copper-cooper-design

# Install dependencies
npm install

# Start development server
npm run dev
```

### Available Scripts

| Script | Description |
|--------|-------------|
| `npm run dev` | Start development server with hot reload |
| `npm run build` | Type-check and build for production |
| `npm run preview` | Preview production build locally |
| `npm run typecheck` | Run TypeScript compiler check |
| `npm run lint` | Run ESLint (zero warnings) |
| `npm run lint:fix` | Auto-fix linting issues |
| `npm run format` | Format code with Prettier |
| `npm run test` | Run unit tests (Vitest) |
| `npm run test:e2e` | Run end-to-end tests (Playwright) |
| `npm run test:coverage` | Generate test coverage report |
| `npm run test:a11y` | Run accessibility tests |

---

## Documentation

### Project Structure

```
src/
├── components/
│   ├── ui/                 # Core UI components
│   │   ├── Button.tsx
│   │   ├── Card.tsx
│   │   ├── Input.tsx
│   │   └── ...
│   ├── charts/             # Data visualization
│   │   ├── BarChart.tsx
│   │   ├── LineChart.tsx
│   │   └── ...
│   ├── layout/             # Page structure
│   │   ├── Navbar.tsx
│   │   ├── Sidebar.tsx
│   │   └── ...
│   └── animations/         # Animation wrappers
│       ├── FadeIn.tsx
│       ├── ScrollReveal.tsx
│       └── ...
├── hooks/
│   ├── useTheme.ts         # Theme management
│   ├── useSmoothScroll.ts  # Lenis integration
│   ├── useScrollProgress.ts
│   ├── useMousePosition.ts
│   └── useReducedMotion.ts # Accessibility
├── pages/
│   ├── StyleGuidePage.tsx  # Component documentation
│   └── DashboardPage.tsx   # Example application
├── styles/
│   └── globals.css         # Tailwind imports, CSS variables
├── lib/
│   └── motionVariants.ts   # Shared animation presets
├── context/
│   └── ThemeContext.tsx    # Theme provider
├── types/
│   └── index.ts            # Shared type definitions
├── App.tsx
└── main.tsx
```

### Configuration Files

| File | Purpose |
|------|---------|
| `tailwind.config.ts` | Tailwind CSS with all design tokens |
| `vite.config.ts` | Vite build configuration |
| `tsconfig.json` | TypeScript compiler options |
| `eslint.config.ts` | ESLint flat config (TypeScript) |
| `postcss.config.js` | PostCSS plugins |

---

## Component Library

### Core UI Components

```tsx
import { Button, Card, Badge, Alert, Input } from '@/components/ui';

// Button variants
<Button variant="primary" size="lg">Get Started</Button>
<Button variant="ghost" size="sm">Learn More</Button>

// Card with glass effect
<Card variant="elevated" interactive>
  <Card.Header>Dashboard</Card.Header>
  <Card.Content>Your content here</Card.Content>
</Card>

// Form inputs
<Input label="Email" type="email" placeholder="you@example.com" />
```

#### Available Components

| Category | Components |
|----------|------------|
| **Buttons** | Button (primary, secondary, ghost, outline) with sizes xs–xl |
| **Cards** | Card, CardHeader, CardContent, CardFooter |
| **Forms** | Input, Select, Textarea, Checkbox, Radio, Toggle |
| **Feedback** | Alert, Badge, Toast, Progress, Spinner |
| **Overlay** | Modal, Dropdown, Tooltip |
| **Data** | Table, Tabs, Avatar, AvatarGroup |
| **V5 Enhanced** | GradientBorder, StatCard, Skeleton |

### Chart Components

```tsx
import { BarChart, LineChart, SparkLine } from '@/components/charts';

// Animated bar chart
<BarChart 
  data={salesData} 
  animateOnScroll 
  staggerBars 
/>

// Line chart with area fill
<LineChart 
  data={metrics} 
  showArea 
  gradientFill 
/>

// Inline sparkline
<SparkLine data={trend} color="copper" />
```

### Layout Components

```tsx
import { Navbar, Sidebar, Container, Footer } from '@/components/layout';

function App() {
  return (
    <>
      <Navbar glass scrollAware />
      <Sidebar collapsible />
      <Container size="lg">
        {/* Page content */}
      </Container>
      <Footer />
    </>
  );
}
```

---

## Animation System

### Animation Wrapper Components

```tsx
import { 
  FadeIn, 
  ScrollReveal, 
  StaggerChildren, 
  MagneticButton,
  TextReveal,
  ParallaxLayer 
} from '@/components/animations';

// Fade in from bottom
<FadeIn direction="up" delay={0.2}>
  <h1>Welcome</h1>
</FadeIn>

// Reveal on scroll
<ScrollReveal threshold={0.3}>
  <Card>Appears when scrolled into view</Card>
</ScrollReveal>

// Stagger children animations
<StaggerChildren staggerDelay={0.1}>
  {items.map(item => (
    <Card key={item.id}>{item.title}</Card>
  ))}
</StaggerChildren>

// Magnetic button effect
<MagneticButton strength={0.3}>
  <Button>Hover me</Button>
</MagneticButton>

// Split text reveal
<TextReveal animation="chars" stagger={0.02}>
  Animated headline text
</TextReveal>

// Parallax scrolling
<ParallaxLayer speed={0.5}>
  <img src="background.jpg" alt="" />
</ParallaxLayer>
```

### Motion Variants

```tsx
import { 
  fadeIn, 
  slideUp, 
  scaleIn, 
  staggerContainer,
  easings,
  durations 
} from '@/lib/motionVariants';

// Use prebuilt variants
<motion.div variants={fadeIn} initial="hidden" animate="visible">
  Content
</motion.div>

// Custom with shared easings
<motion.div
  animate={{ y: 0 }}
  transition={{ 
    duration: durations.normal, 
    ease: easings.smooth 
  }}
>
  Content
</motion.div>
```

### Accessibility

All animations automatically respect the user's motion preferences:

```tsx
import { useReducedMotion } from '@/hooks/useReducedMotion';

function AnimatedComponent() {
  const prefersReducedMotion = useReducedMotion();
  
  // Animations are automatically disabled when reduced motion is preferred
  return (
    <FadeIn disabled={prefersReducedMotion}>
      <Content />
    </FadeIn>
  );
}
```

---

## Theming

### Theme Provider

```tsx
// main.tsx
import { ThemeProvider } from '@/context/ThemeContext';

ReactDOM.createRoot(document.getElementById('root')!).render(
  <ThemeProvider defaultTheme="dark" storageKey="cc-theme">
    <App />
  </ThemeProvider>
);
```

### Using the Theme Hook

```tsx
import { useTheme } from '@/hooks/useTheme';

function ThemeToggle() {
  const { theme, setTheme, systemTheme } = useTheme();
  
  return (
    <Button onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}>
      Toggle Theme
    </Button>
  );
}
```

### CSS Custom Properties

All design tokens are available as CSS custom properties:

```css
/* Colors */
--color-slate-900: #1D2429;
--color-copper-500: #694425;
--color-navy-500: #263643;

/* Typography */
--font-display: 'Syne', sans-serif;
--font-body: 'Plus Jakarta Sans', sans-serif;
--font-mono: 'JetBrains Mono', monospace;

/* Shadows */
--shadow-glass: 0 8px 32px rgba(0, 0, 0, 0.1);
--shadow-glow-copper: 0 0 20px rgba(105, 68, 37, 0.3);

/* Transitions */
--ease-smooth: cubic-bezier(0.4, 0, 0.2, 1);
--duration-normal: 300ms;
```

---

## Using as a Template

### Starting a New Project

1. **Clone or fork** this repository
2. **Update** `package.json` with your project name and details
3. **Review** the [Constitution](.specify/memory/constitution.md) for project standards
4. **Customize** the Tailwind config colors if needed
5. **Remove or adapt** example pages (`StyleGuidePage.tsx`, `DashboardPage.tsx`)
6. **Build** your application using the provided components and patterns

### Adapting the Spec System

The `.specify/` and `specs/` directories provide a spec-driven development workflow:

- **Keep the constitution** — Update `.specify/memory/constitution.md` with your project's principles
- **Create new specs** — Use templates in `.specify/templates/` for new features
- **Update AGENTS.md** — Customize AI agent guidance for your team's workflow

### Copying Components

All components are self-contained and can be copied to other projects:

```bash
# Copy the entire UI component library
cp -r src/components/ui your-project/src/components/

# Copy animation utilities
cp -r src/components/animations your-project/src/components/
cp src/lib/motionVariants.ts your-project/src/lib/
cp src/hooks/useReducedMotion.ts your-project/src/hooks/
```

### Required Dependencies

When copying components, ensure these dependencies are installed:

```json
{
  "dependencies": {
    "react": "^19.2.0",
    "react-dom": "^19.2.0",
    "framer-motion": "^12.23.0",
    "lucide-react": "^0.556.0",
    "lenis": "^1.3.0",
    "react-intersection-observer": "^10.0.0",
    "clsx": "^2.1.0",
    "tailwind-merge": "^3.4.0"
  },
  "devDependencies": {
    "tailwindcss": "^3.4.0",
    "@types/react": "^19.2.0",
    "typescript": "~5.9.0"
  }
}
```

---

## Browser Support

| Browser | Version |
|---------|---------|
| Chrome | 90+ |
| Firefox | 90+ |
| Safari | 14+ |
| Edge | 90+ |

**Note:** Animations gracefully degrade on older browsers and when `prefers-reduced-motion` is enabled.

---

## Contributing

We welcome contributions! Please see our [Contributing Guide](CONTRIBUTING.md) for details.

### Development Setup

```bash
# Fork and clone
git clone <your-fork-url>

# Install dependencies
npm install

# Create a feature branch
git checkout -b feature/your-feature

# Make changes and test
npm run dev
npm run lint
npm run typecheck

# Submit a pull request
```

### Quality Gates

All PRs must pass these checks (see [Constitution](.specify/memory/constitution.md)):

- [ ] `npm run typecheck` — zero errors
- [ ] `npm run lint` — zero errors
- [ ] `npm run build` — completes successfully
- [ ] Animations respect `prefers-reduced-motion`
- [ ] Both dark and light themes render correctly
- [ ] Keyboard navigation works for interactive elements

### Code Style

- Follow the existing patterns and conventions
- All components must be typed with TypeScript (strict mode)
- All animations must respect `prefers-reduced-motion`
- Include JSDoc comments for public APIs
- See [AGENTS.md](AGENTS.md) for AI-assisted development guidelines

---

## License

This project is licensed under the MIT License — see the [LICENSE](LICENSE) file for details.

---

## Acknowledgments

- Animation inspiration from [weareenigma.com](https://weareenigma.com) and [replit.com/agent3](https://replit.com/agent3)
- Built with [React](https://react.dev/), [Framer Motion](https://www.framer.com/motion/), [Tailwind CSS](https://tailwindcss.com/), and [Vite](https://vitejs.dev/)
- Icons by [Lucide](https://lucide.dev/)
- Smooth scrolling by [Lenis](https://lenis.darkroom.engineering/)

---

<div align="center">

**[Back to Top](#copper-cooper-react-skeleton)**

Made with 💨 by the Zerø Effort

</div>
