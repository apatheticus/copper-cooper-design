# Data Model: Card Parallax Effects

**Feature**: 004-card-parallax-effects
**Date**: 2025-12-12
**Status**: Complete

## Overview

This feature is a client-side UI enhancement with no data persistence requirements. The "data model" describes the component interfaces and configuration entities used in the implementation.

## Entities

### ParallaxLayerProps (Existing)

The existing component interface from `src/components/animations/ParallaxLayer.tsx`:

```typescript
interface ParallaxLayerProps {
  /** Content to apply parallax effect to */
  children: ReactNode

  /** Speed factor (-1 to 1, negative = opposite direction) */
  speed?: number  // Default: 0.5

  /** Parallax axis */
  axis?: 'y' | 'x' | 'both'  // Default: 'y'

  /** Additional CSS classes */
  className?: string
}
```

### Target Section Configuration

Conceptual model for the five target sections:

| Section ID | Section Name | Location in StyleGuidePage | Card Selector Pattern |
|------------|--------------|---------------------------|----------------------|
| typography | Type System | `#typography` section | Font family demo cards |
| spacing | Spacing & Layout | `#spacing` section | Token/shadow/radius demo cards |
| loading | Progress & Loading | `#loading` section | Progress/skeleton demo cards |
| borders | Gradient Borders | `#borders` section | GradientBorder demo cards |
| animations | Continuous Animations | `#animations` section | Animation demo cards |

### Parallax Configuration Constants

Recommended configuration values for this feature:

```typescript
// Parallax configuration for card effects
const CARD_PARALLAX_CONFIG = {
  speed: 0.15,      // Subtle movement (15px total)
  axis: 'y',        // Vertical only (matches scroll)
} as const
```

## Relationships

```
StyleGuidePage
    └── Section (5 target sections)
            └── Grid Container
                    └── ParallaxLayer (wrapper)
                            └── Card (content)
```

## State Management

No state management required. The parallax effect is purely reactive to scroll position:

- **Input**: Window scroll position (via Framer Motion's `useScroll`)
- **Transform**: Scroll progress mapped to Y offset (via `useTransform`)
- **Output**: CSS transform applied to card wrapper

## Validation Rules

| Rule | Constraint | Enforced By |
|------|------------|-------------|
| Speed range | 0.1 ≤ speed ≤ 0.3 | Code review / implementation |
| Axis | Must be 'y' | FR-008 requirement |
| Reduced motion | Must disable when OS setting enabled | ParallaxLayer component |

## No Persistent Data

This feature:

- Does not create, read, update, or delete any stored data
- Does not interact with localStorage, sessionStorage, or any API
- Is purely a visual enhancement applied at render time
- Has no user preferences to persist (follows OS prefers-reduced-motion)
