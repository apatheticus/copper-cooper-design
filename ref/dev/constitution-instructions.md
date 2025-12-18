# Spec Kit Constitution Instructions: Copper Cooper React Skeleton

## Project Overview

Generate a constitution for a React/TypeScript skeleton project that implements the Copper Cooper Design System with advanced Framer Motion animations. This project serves three distinct purposes:

1. **Specification & Documentation**: Define and document all design system rules, component APIs, animation patterns, and implementation standards
2. **Foundational Template**: Provide production-ready, reusable code (components, hooks, utilities, configurations) that can be copied to bootstrap new applications with design system compliance built-in
3. **Sample Application**: Demonstrate complete implementation of all specifications through a working example application

### Project Identity
- **Name**: Copper Cooper React Skeleton
- **Type**: Design System Implementation / Application Template / Reference Implementation
- **Purpose**: Serve as both a reusable foundation and a reference for building applications with the Copper Cooper Design System

---

## Project Goals & Deliverables

### Goal 1: Specification & Documentation
**Deliverables:**
- Component API documentation with typed props interfaces
- Design token documentation (colors, typography, spacing, etc.)
- Animation pattern documentation (variants, timing, accessibility)
- Usage guidelines and best practices
- Code examples for every component and pattern

### Goal 2: Foundational Template Code
**Deliverables:**
- Complete Tailwind configuration with all design tokens
- Reusable React components implementing the design system
- Animation wrapper components for common patterns
- Custom hooks for theme, scroll, mouse tracking, reduced motion
- Motion variants library with typed, reusable animation definitions
- Layout components (Navbar, Sidebar, Container, Footer)
- Type definitions and interfaces
- ESLint and TypeScript configurations
- Vite build configuration

**Template Usage Pattern:**
A developer should be able to copy the `src/` directory (minus pages/sample app) into a new project and immediately have access to all design system components and utilities.

### Goal 3: Sample Application
**Deliverables:**
- **Style Guide Page**: Interactive documentation showing all components, tokens, and animations with live examples and code snippets
- **Example Dashboard**: Full application demonstrating real-world usage of components in context (data visualization, forms, tables, navigation, loading states)
- Both pages demonstrate proper implementation of all specifications

---

## Technical Architecture

### Core Technology Stack
- **Framework**: React 19 with Vite (using `@vitejs/plugin-react`, NOT SWC)
- **Language**: TypeScript with strict mode enabled
- **Styling**: Tailwind CSS v3 with TypeScript config (`tailwind.config.ts`)
- **Animation**: Framer Motion as primary animation library
- **Smooth Scrolling**: Lenis for momentum-based smooth scrolling
- **Scroll Detection**: react-intersection-observer for scroll triggers
- **Routing**: react-router-dom v7 with AnimatePresence for route transitions
- **Icons**: lucide-react
- **Linting**: ESLint flat config in TypeScript (`eslint.config.ts`) with React + hooks plugins
- **Config Loading**: jiti as devDependency for TypeScript config files

### Build Configuration
- Path alias: `@/*` mapping to `src/*`
- Scripts: `dev`, `build` (`tsc -b && vite build`), `preview`, `lint`, `format`, `typecheck`
- PostCSS config remains JavaScript (`postcss.config.js`)
- ESLint ignores `ref/**` directory

### Project Structure
```
/
├── docs/                       # [DOCUMENTATION]
│   ├── design-tokens.md        # Token reference
│   ├── components.md           # Component API docs
│   ├── animations.md           # Animation patterns
│   └── getting-started.md      # Usage guide
├── src/
│   ├── components/             # [FOUNDATIONAL - Reusable]
│   │   ├── ui/                 # Core UI components
│   │   ├── charts/             # Data visualization
│   │   ├── layout/             # Navbar, Sidebar, Container, Footer
│   │   └── animations/         # Animation wrapper components
│   ├── hooks/                  # [FOUNDATIONAL - Reusable]
│   │   ├── useTheme.ts
│   │   ├── useSmoothScroll.ts
│   │   ├── useScrollProgress.ts
│   │   ├── useMousePosition.ts
│   │   └── useReducedMotion.ts
│   ├── contexts/               # [FOUNDATIONAL - Reusable]
│   │   └── ThemeContext.tsx
│   ├── lib/                    # [FOUNDATIONAL - Reusable]
│   │   ├── motionVariants.ts   # Shared Framer variants
│   │   ├── utils.ts            # Utility functions
│   │   └── cn.ts               # className merge utility
│   ├── types/                  # [FOUNDATIONAL - Reusable]
│   │   └── index.ts            # Shared type definitions
│   ├── styles/                 # [FOUNDATIONAL - Reusable]
│   │   └── globals.css         # Tailwind imports, base styles
│   ├── pages/                  # [SAMPLE APPLICATION]
│   │   ├── StyleGuidePage.tsx  # Interactive documentation
│   │   └── DashboardPage.tsx   # Example application
│   ├── App.tsx                 # [SAMPLE APPLICATION - Router setup]
│   └── main.tsx                # [FOUNDATIONAL - Entry point]
├── tailwind.config.ts          # [FOUNDATIONAL]
├── vite.config.ts              # [FOUNDATIONAL]
├── tsconfig.json               # [FOUNDATIONAL]
├── eslint.config.ts            # [FOUNDATIONAL]
└── postcss.config.js           # [FOUNDATIONAL]
```

---

## Design System Principles

### Brand Identity
- **Primary Colors**: Slate (#1D2429), Copper (#694425), Navy (#263643)
- **Typography**: Syne (display), Plus Jakarta Sans (body), JetBrains Mono (code)
- **Aesthetic**: "Liquid Glass" with glassmorphism effects, subtle gradients, and depth through shadows

### Design Tokens (from CSS custom properties)
The Tailwind config must extend with ALL design tokens from the style guide including:
- Complete color palette (slate scale, warm scale, semantic colors, chart colors)
- Typography scale with fluid sizing (clamp-based)
- Spacing scale (8px grid system)
- Border radius scale
- Shadow system including glass shadows and glow effects
- Z-index scale
- Transition timing and easing functions
- Container sizes and breakpoints

### Theme Support
- Dark theme (default) and Light theme
- Theme persistence via localStorage
- System preference detection with `prefers-color-scheme`
- CSS custom properties for runtime theme switching via data-theme attribute

---

## Animation System

### Animation Wrapper Components (Foundational)
1. **`<FadeIn>`** - Simple fade with optional direction (up, down, left, right)
2. **`<StaggerChildren>`** - Staggers child element animations
3. **`<ScrollReveal>`** - Triggers animation when element enters viewport
4. **`<ParallaxLayer>`** - Parallax effect based on scroll position
5. **`<MagneticButton>`** - Button that subtly follows cursor on hover
6. **`<TextReveal>`** - Character/word reveal animation (split text)
7. **`<Marquee>`** - Infinite scroll ticker with pause on hover

### Animation Categories

#### Scroll-Based Animations
- Text reveal on scroll (character/word stagger, fade-up, blur-in)
- Parallax sections using `useScroll` + `useTransform`
- Scroll-progress linked animations (0-100% based)
- Section pinning with CSS `position: sticky` + Framer transforms

#### Page/Route Transitions
- Crossfade between routes using AnimatePresence
- Optional slide/scale variants
- Consistent entry animations for sections

#### Micro-Interactions
- Magnetic buttons following cursor with spring physics
- Card 3D tilt effect on hover
- Link underline draw-in animation
- Smooth scale and shadow transitions

#### Loading States
- Enhanced skeleton loaders with shimmer effect
- Branded page loader with progress
- Smooth exit transitions

### Motion Variants Library (`lib/motionVariants.ts`)
Define typed, reusable variants including:
- Standard easing curves as typed tuples
- Common durations
- Variant objects for: fadeIn, slideUp, slideDown, scaleIn, staggerContainer, staggerItem

### Accessibility Requirements
- Check `prefers-reduced-motion` media query via `useReducedMotion` hook
- All animation components must short-circuit when reduced motion preferred
- Provide instant alternatives for all animations
- Document accessibility considerations for each animation pattern

---

## Component Library

### Core UI Components (Foundational)
All components from the style guide, fully typed with React/TypeScript:
- **Buttons**: Primary, Secondary, Ghost, Outline with sizes and states
- **Cards**: Basic, Elevated, Interactive with compound components
- **Forms**: Input, Select, Textarea, Checkbox, Radio, Toggle
- **Feedback**: Badge, Alert, Progress, Spinner, Skeleton, Toast
- **Data Display**: Avatar, Table, Tabs, Tooltip
- **Overlay**: Modal, Dropdown
- **Navigation**: Navbar, Sidebar (in layout/)

### Enhanced V5 Components (Foundational)
- **Gradient Borders**: Static and animated variants
- **Stat Cards**: With trend indicators and sparklines

### Chart Components (Foundational)
- Bar Chart (vertical/horizontal)
- Line Chart with area fill
- Pie Chart and Donut Chart
- Gauge Chart
- Sparklines

---

## Quality Standards

### TypeScript Requirements
- Strict mode enabled in tsconfig.json
- All components with exported typed props interfaces
- No implicit any
- Proper typing for Framer Motion variants
- Typed context providers with proper inference

### Documentation Requirements
- Every component must have JSDoc comments
- Props interfaces must have property descriptions
- Usage examples in documentation
- Accessibility notes where applicable

### Performance Guidelines
- Use `will-change` sparingly and intentionally
- Prefer `transform` and `opacity` for animations (GPU-accelerated)
- Lazy load heavy animation components
- Implement code splitting for route-based chunks

### Code Organization
- Each component in its own file with co-located types
- Barrel exports (index.ts) from component directories
- Shared types in `types/` directory
- Constants extracted to dedicated files

---

## Sample Application Requirements

### Style Guide Page
**Purpose**: Interactive documentation and component showcase
**Must Include**:
- Hero section with animated text reveal
- Design tokens section (colors, typography, spacing, radius)
- All UI components with live examples
- All chart types with sample data
- Animation demonstrations with controls to adjust timing/easing
- Code snippets showing component usage
- Theme toggle demonstration
- Scroll-triggered animations throughout

### Example Dashboard Page
**Purpose**: Real-world application demonstrating component integration
**Must Include**:
- Full layout with Navbar and Sidebar
- Stat cards with counter animations
- Multiple chart types with realistic data
- Data table with sorting
- Activity feed / timeline
- Quick actions grid
- Form elements in context
- Loading/skeleton states
- Toast notifications triggered by actions
- Page transition when navigating
- All micro-interactions active (magnetic buttons, hover effects)

---

## Development Workflow Standards

### File Creation Strategy
- Short content (<100 lines): Create complete file in one pass
- Long content (>100 lines): Iterative editing, build section by section
- Always verify builds pass before considering complete

### Testing Considerations
- Components should be testable in isolation
- Animation timing should be configurable for testing
- Theme switching should be testable
- Export test utilities where helpful

---

## Constraints

- Do NOT use SWC plugin for Vite (use `@vitejs/plugin-react`)
- Tailwind config MUST be TypeScript (`tailwind.config.ts`)
- ESLint config MUST be TypeScript flat config (`eslint.config.ts`)
- All React components MUST be functional components with hooks
- NO class components
- All animations MUST respect reduced motion preferences
- All components MUST be accessible (ARIA, keyboard navigation)