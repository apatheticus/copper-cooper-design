# Data Model: Themed Static Page Backgrounds

**Feature**: 003-page-backgrounds
**Date**: 2025-12-11

## Overview

This feature is CSS/component-focused with no persistent data model. This document captures the component props interface and CSS token structure.

## Component Interface

### PageBackground

```typescript
interface PageBackgroundProps {
  /** Optional additional className for the container */
  className?: string
}
```

**State Dependencies**:
- `theme` from `useThemeContext()` - determines which background variant to display
- `prefersReducedMotion` from `useReducedMotion()` - controls transition animation

## CSS Token Structure

### Theme Tokens (src/styles/index.css)

| Token | Dark Mode Value | Light Mode Value | Purpose |
|-------|----------------|------------------|---------|
| `--bg-gradient-base` | `#1D2429` | `#FBF8F4` | Base background color |
| `--bg-gradient-glow-1` | `rgba(105, 68, 37, 0.35)` | `rgba(201, 160, 125, 0.25)` | Primary glow color |
| `--bg-gradient-glow-2` | `rgba(105, 68, 37, 0.15)` | `rgba(153, 168, 182, 0.18)` | Secondary glow color |

### Gradient Composition

**Dark Mode**:
```css
background:
  radial-gradient(ellipse 60% 50% at 85% 20%, var(--bg-gradient-glow-1), transparent),
  radial-gradient(ellipse 40% 40% at 70% 60%, var(--bg-gradient-glow-2), transparent),
  var(--bg-gradient-base);
```

**Light Mode**:
```css
background:
  radial-gradient(ellipse 50% 45% at 70% 35%, var(--bg-gradient-glow-1), transparent),
  radial-gradient(ellipse 45% 40% at 30% 25%, var(--bg-gradient-glow-2), transparent),
  var(--bg-gradient-base);
```

## Relationships

```
ThemeContext (existing)
    │
    └──► PageBackground (new)
             │
             ├──► useThemeContext() - theme detection
             └──► useReducedMotion() - accessibility
```

## Validation Rules

- Background must render at z-index 0
- Content must render at z-index 10+
- `pointer-events: none` required on background
- Theme transition duration: 300ms (or 0ms if reduced motion)
