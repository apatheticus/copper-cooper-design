# Constitution Instructions: Copper Cooper Concept

## Project Context
We're building a React/TypeScript skeleton application that implements the Copper Cooper Design System with advanced Framer Motion animations. This project serves as both a reusable foundation for new applications AND a reference implementation.

## Source Materials
- **Style Guide Reference**: `/ref/style/` - Contains the complete Copper Cooper design system (CSS files for design tokens, components, typography, layout, utilities, and v5 enhancements including charts, skeletons, and gradient borders; JavaScript for theme management and chart rendering; HTML examples)
- **Setup Reference**: `/ref/setup/` - Contains development environment configuration and conversion instructions for React/TypeScript/Framer Motion
- **Supplemental Context Reference**: `/ref/dev/constituion-instructions.md` - Informs process of generating constitution, but does not supercede. Contains supplemental design requirements and development instructions to add additional clarity and address gaps in specifications.

## Project Goals (All Three Required)
1. **Specifications & Documentation**: Define design system rules, component APIs, animation patterns, and implementation standards
2. **Foundational Template Code**: Reusable components, hooks, utilities, and configurations that developers can copy to bootstrap new applications with built-in design system compliance
3. **Sample Application**: Working demonstration pages (Style Guide + Dashboard) showing complete implementation of all specifications

## Core Technology Stack
- React 19 + Vite (using @vitejs/plugin-react, NOT SWC)
- TypeScript (strict mode)
- Tailwind CSS v3 with TypeScript config (tailwind.config.ts)
- Framer Motion for all animations
- Lenis for smooth scrolling
- react-intersection-observer for scroll triggers
- react-router-dom v7
- lucide-react for icons
- ESLint flat config in TypeScript (eslint.config.ts)

## Guiding Principles
Create a constitution that establishes:

1. **Design System Fidelity**: All implementations must match the Copper Cooper specifications (colors, typography, spacing, shadows, glass effects)

2. **Animation Standards**: All animations must use Framer Motion, respect `prefers-reduced-motion`, and follow consistent timing/easing patterns from the motion variants library

3. **Accessibility First**: WCAG 2.1 AA compliance, keyboard navigation, screen reader support, reduced motion alternatives

4. **TypeScript Strictness**: No implicit any, all components with typed props interfaces, proper generic typing

5. **Component Reusability**: Components should be self-contained, well-documented, and easy to copy to new projects

6. **Theme Support**: Full dark/light theme support with CSS custom properties and proper persistence

7. **Performance**: GPU-accelerated animations (transform/opacity only), lazy loading, minimal bundle size

8. **Separation of Concerns**: Clear distinction between foundational code (reusable) and sample application code (demonstration)