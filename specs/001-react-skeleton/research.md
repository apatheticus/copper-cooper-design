# Research: Copper Cooper React Skeleton

**Created**: 2025-12-10
**Plan**: [plan.md](./plan.md)

## Overview

This document resolves technical unknowns identified during plan.md creation. Each section provides a decision, rationale, and alternatives considered.

---

## R1: Testing Framework

### Question

What testing framework and approach is appropriate for a React component library with animations?

### Decision

**Vitest + React Testing Library + Playwright**

- **Unit Tests**: Vitest with React Testing Library for component behavior
- **Integration Tests**: Vitest for hooks and context providers
- **E2E Tests**: Playwright for visual regression and animation verification

### Rationale

1. **Vitest**: Native ESM support, fast HMR, excellent Vite integration, compatible with Jest APIs
2. **React Testing Library**: Tests user behavior not implementation details, aligns with accessibility-first principle
3. **Playwright**: Cross-browser E2E testing, visual comparison for animation states, supports reduced motion testing

### Test Coverage Strategy

| Category | Coverage Target | Focus |
|----------|-----------------|-------|
| UI Components | 80% | Props, variants, accessibility |
| Hooks | 90% | State transitions, side effects |
| Animation Components | 60% | Renders, reduced motion |
| Charts | 70% | Data rendering, interactions |
| E2E | Critical paths | Theme toggle, navigation |

### Alternatives Considered

| Alternative | Rejected Because |
|-------------|------------------|
| Jest | Slower, requires more configuration with ESM/Vite |
| Cypress | Heavier weight than Playwright, slower execution |
| Testing Library only | Need E2E for animation visual verification |

---

## R2: Chart Implementation

### Question

Should chart components use SVG or Canvas rendering? How should animations be implemented?

### Decision

**SVG with Framer Motion animations**

- All chart components render using SVG elements
- Animations use Framer Motion's `motion.path`, `motion.rect`, etc.
- SVG allows per-element animation and CSS styling

### Rationale

1. **SVG Advantages**:
   - DOM accessibility (elements can have ARIA attributes)
   - CSS styling and theming support
   - Framer Motion animates SVG properties natively
   - Resolution independent, looks crisp at any scale
   - Each element can be individually animated

2. **Framer Motion SVG Support**:
   - `pathLength` animation for line drawing effects
   - `motion.rect`, `motion.circle` for bar/pie segments
   - `useInView` triggers scroll-based reveals
   - Spring physics for natural chart transitions

3. **Performance**: For the expected data scale (<1000 data points per chart), SVG performs well and maintains 60fps

### Implementation Pattern

```typescript
// Example: Animated bar
<motion.rect
  initial={{ scaleY: 0 }}
  animate={{ scaleY: 1 }}
  transition={{ type: "spring", stiffness: 100 }}
  style={{ originY: 1 }}
/>

// Example: Line drawing
<motion.path
  d={linePath}
  initial={{ pathLength: 0 }}
  animate={{ pathLength: 1 }}
  transition={{ duration: 1.5, ease: "easeInOut" }}
/>
```

### Alternatives Considered

| Alternative | Rejected Because |
|-------------|------------------|
| Canvas | No DOM accessibility, harder to animate with Framer Motion |
| D3.js | Large bundle size, own animation system conflicts with Framer Motion |
| Chart.js | Canvas-based, limited animation customization |
| Recharts | Uses its own animation system, not pure Framer Motion |
| Nivo | Large bundle, more than needed for skeleton |

---

## R3: Lenis + Framer Motion Scroll Sync

### Question

How should Lenis smooth scrolling integrate with Framer Motion scroll hooks?

### Decision

**Lenis as scroll provider with RAF sync to Framer Motion**

### Implementation Pattern

```typescript
// useSmoothScroll.ts
import Lenis from '@studio-freight/lenis'
import { useFrame } from 'framer-motion'

export function useSmoothScroll() {
  const lenisRef = useRef<Lenis | null>(null)

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      direction: 'vertical',
      gestureDirection: 'vertical',
      smooth: true,
      smoothTouch: false,
      touchMultiplier: 2,
    })

    lenisRef.current = lenis

    // RAF loop synced with Framer Motion
    function raf(time: number) {
      lenis.raf(time)
      requestAnimationFrame(raf)
    }
    requestAnimationFrame(raf)

    return () => lenis.destroy()
  }, [])

  return lenisRef
}
```

### Framer Motion Scroll Hook Usage

```typescript
// ScrollReveal.tsx - works with Lenis
import { useScroll, useTransform } from 'framer-motion'

export function ScrollReveal({ children }) {
  const ref = useRef(null)

  // Framer Motion reads scroll position from window
  // Lenis handles smooth interpolation
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  })

  const opacity = useTransform(scrollYProgress, [0, 0.5], [0, 1])

  return (
    <motion.div ref={ref} style={{ opacity }}>
      {children}
    </motion.div>
  )
}
```

### Key Integration Points

1. **Reduced Motion**: Check `prefers-reduced-motion` and disable Lenis smooth scrolling
2. **Scroll Lock**: Lenis provides `lenis.stop()` / `lenis.start()` for modal overlays
3. **Anchor Links**: Use `lenis.scrollTo('#section')` for smooth anchor navigation

### Rationale

- Lenis handles momentum/easing smoothing at browser level
- Framer Motion scroll hooks read actual scroll position
- No conflict because Lenis modifies scroll behavior, not scroll values
- Both libraries respect reduced motion preference

### Alternatives Considered

| Alternative | Rejected Because |
|-------------|------------------|
| locomotive-scroll | Heavier, more features than needed |
| CSS scroll-behavior: smooth | Limited easing control, not as smooth |
| Framer Motion scroll only | No momentum scrolling feel |

---

## R4: Focus Trap Implementation

### Question

Should Modal focus management use a library or custom implementation?

### Decision

**Use focus-trap-react library**

### Rationale

1. **Proven Solution**: 10+ years of accessibility edge cases handled
2. **Small Bundle**: ~3KB gzipped
3. **Features Needed**:
   - Initial focus on first focusable element
   - Tab cycling within modal
   - Focus return on close
   - Escape key handling
   - Multiple trap support (nested modals)

### Implementation Pattern

```typescript
// Modal.tsx
import FocusTrap from 'focus-trap-react'

export function Modal({ isOpen, onClose, children }) {
  return (
    <AnimatePresence>
      {isOpen && (
        <FocusTrap
          focusTrapOptions={{
            initialFocus: false,
            allowOutsideClick: true,
            escapeDeactivates: true,
            onDeactivate: onClose,
          }}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            {children}
          </motion.div>
        </FocusTrap>
      )}
    </AnimatePresence>
  )
}
```

### Alternatives Considered

| Alternative | Rejected Because |
|-------------|------------------|
| Custom implementation | Too many edge cases (shadow DOM, iframe, dynamic content) |
| react-aria FocusScope | Larger bundle, part of bigger library |
| No focus trap | Fails WCAG 2.1 AA keyboard accessibility |

---

## R5: Additional Research - Motion Variants Architecture

### Question

How should the shared motion variants library be structured?

### Decision

**Typed constant exports with composable variants**

### Implementation Pattern

```typescript
// lib/motionVariants.ts
import type { Variants, Transition } from 'framer-motion'

// Typed easing curves
export const easings = {
  smooth: [0.25, 0.1, 0.25, 1] as const,
  spring: { type: 'spring', stiffness: 100, damping: 15 } as const,
  glass: [0.4, 0, 0.2, 1] as const,
} as const

// Duration constants
export const durations = {
  fast: 0.1,
  normal: 0.2,
  slow: 0.3,
  slower: 0.4,
} as const

// Reusable variants
export const fadeInUp: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: durations.normal, ease: easings.smooth }
  }
}

export const staggerContainer: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 }
  }
}

// Factory functions for customization
export function createFadeIn(
  direction: 'up' | 'down' | 'left' | 'right' = 'up',
  distance: number = 20
): Variants {
  const axis = direction === 'up' || direction === 'down' ? 'y' : 'x'
  const sign = direction === 'up' || direction === 'left' ? 1 : -1

  return {
    hidden: { opacity: 0, [axis]: distance * sign },
    visible: { opacity: 0, [axis]: 0 }
  }
}
```

### Rationale

- Typed exports ensure TypeScript safety
- Constants prevent magic numbers
- Factory functions enable customization without duplication
- Follows constitution's shared variants requirement

---

## Summary

| Research Item | Decision | Confidence |
|---------------|----------|------------|
| Testing Framework | Vitest + RTL + Playwright | High |
| Chart Implementation | SVG + Framer Motion | High |
| Lenis Integration | RAF sync pattern | High |
| Focus Trap | focus-trap-react | High |
| Motion Variants | Typed constants + factories | High |

All NEEDS CLARIFICATION items resolved. Proceed to Phase 1.
