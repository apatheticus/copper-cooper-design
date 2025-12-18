# Specification Instructions: Copper Cooper React Skeleton

## Reference Materials
Review the source materials before generating specifications:
- `/ref/style/` - Complete Copper Cooper v5 design system (design-tokens.css, components.css, v5-components.css, typography.css, layout.css, utilities.css, charts.js, main.js, index.html, example.html, multiple screenshots)
- `/ref/setup/` - Development environment setup and React/Framer conversion requirements

## What to Specify

Generate specifications organized into three categories:

### Category 1: Foundation (Reusable Template Code)

**Configuration Files:**
- Tailwind config with ALL design tokens from style guide
- Vite, TypeScript, ESLint, PostCSS configs
- Global CSS with theme variables

**Hooks:**
- useTheme (theme management with persistence)
- useSmoothScroll (Lenis integration)
- useReducedMotion (accessibility)
- useScrollProgress, useMousePosition

**Motion System:**
- motionVariants.ts (typed easing curves, durations, reusable variants)
- Reduced motion helpers

**Animation Wrapper Components:**
- FadeIn, StaggerChildren, ScrollReveal, ParallaxLayer
- MagneticButton, TextReveal, Marquee

**Layout Components:**
- Navbar, Sidebar, Container, Footer, PageTransition

**UI Components (convert from style guide CSS):**
- Button, Card, Badge, Alert, Input, Select, Textarea
- Checkbox, Radio, Toggle, Avatar, Modal, Toast
- Tabs, Dropdown, Table, Tooltip, Progress, Spinner, Skeleton

**Enhanced V5 Components:**
- GradientBorder (static and animated)
- StatCard with trends and sparklines

**Chart Components:**
- BarChart, LineChart, PieChart, DonutChart, GaugeChart, Sparkline

### Category 2: Documentation

- Getting started guide (how to use skeleton for new projects)
- Design tokens reference
- Component API documentation
- Animation patterns guide

### Category 3: Sample Application

**StyleGuidePage:**
- Interactive documentation showing all components
- Live examples with code snippets
- Design token visualization
- Animation demonstrations

**DashboardPage:**
- Real application demonstrating component integration
- Stats, charts, tables, forms in context
- All micro-interactions and animations active

**App Shell:**
- Router setup with page transitions
- Theme provider integration

## Specification Requirements

For each component/system, include:
- Purpose and when to use
- Complete TypeScript props interface
- Behavior description (interactions, states, animations)
- Styling approach (Tailwind classes, variants)
- Accessibility requirements (ARIA, keyboard, reduced motion)
- Dependencies on other specifications
- Usage example

## Priority Order
Specify in dependency order:
1. Configuration files and design tokens
2. Core hooks
3. Motion variants library
4. Animation wrapper components
5. Layout components
6. UI components
7. Enhanced/Chart components
8. Sample pages
9. Documentation