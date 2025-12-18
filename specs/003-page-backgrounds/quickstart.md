# Quickstart: Themed Static Page Backgrounds

**Feature**: 003-page-backgrounds
**Estimated Implementation**: ~2-3 hours

## Prerequisites

- Existing pages: Landing.tsx, StyleGuidePage.tsx, DashboardPage.tsx
- ThemeContext and useTheme hook functional
- useReducedMotion hook available
- Reference images: `ref/style/landing-dark.jpg`, `ref/style/landing-light.jpg`

## Implementation Order

### Step 1: Add CSS Tokens (~15 min)

Update `src/styles/index.css` with gradient color tokens.

> **Note**: These tokens centralize color definitions and are consumed by `.bg-dark-gradient` and `.bg-light-gradient` classes in Step 3. The opacity crossfade animation pattern (two layers, theme-based opacity) means theme switching happens via JavaScript, but CSS vars keep colors maintainable in one place.

```css
/* Page Background Gradient Tokens */
:root,
[data-theme='dark'] {
  --bg-gradient-base: #1d2429;
  --bg-gradient-glow-1: rgba(105, 68, 37, 0.35);
  --bg-gradient-glow-2: rgba(105, 68, 37, 0.15);
}

[data-theme='light'] {
  --bg-gradient-base: #fbf8f4;
  --bg-gradient-glow-1: rgba(201, 160, 125, 0.25);
  --bg-gradient-glow-2: rgba(153, 168, 182, 0.18);
}
```

### Step 2: Create PageBackground Component (~45 min)

Create `src/components/layout/PageBackground.tsx`:

```tsx
/**
 * PageBackground - Themed static gradient background
 * Per Constitution Principle VI: Theme Support
 * Per Constitution Principle VII: Performance
 */

import { motion } from 'framer-motion'

import { useThemeContext } from '@/context/ThemeContext'
import { useReducedMotion } from '@/hooks'
import { durations, easings } from '@/lib/motionVariants'
import { cn } from '@/lib/utils'

import type { JSX } from 'react'

export interface PageBackgroundProps {
  /** Optional additional className */
  className?: string
}

export function PageBackground({ className }: PageBackgroundProps): JSX.Element {
  const { theme } = useThemeContext()
  const prefersReducedMotion = useReducedMotion()

  const transitionDuration = prefersReducedMotion ? 0 : durations.slow

  return (
    <div
      className={cn('pointer-events-none fixed inset-0 z-0', className)}
      aria-hidden="true"
    >
      {/* Dark theme background */}
      <motion.div
        className="absolute inset-0 bg-dark-gradient"
        initial={false}
        animate={{ opacity: theme === 'dark' ? 1 : 0 }}
        transition={{ duration: transitionDuration, ease: easings.glass }}
      />
      {/* Light theme background */}
      <motion.div
        className="absolute inset-0 bg-light-gradient"
        initial={false}
        animate={{ opacity: theme === 'light' ? 1 : 0 }}
        transition={{ duration: transitionDuration, ease: easings.glass }}
      />
    </div>
  )
}
```

### Step 3: Add Gradient Classes to CSS (~15 min)

Add to `src/styles/index.css`:

```css
/* Page Background Gradients - Uses CSS vars from Step 1 for centralized color management */
.bg-dark-gradient {
  background:
    radial-gradient(ellipse 60% 50% at 85% 20%, var(--bg-gradient-glow-1), transparent),
    radial-gradient(ellipse 40% 40% at 70% 60%, var(--bg-gradient-glow-2), transparent),
    var(--bg-gradient-base);
}

.bg-light-gradient {
  background:
    radial-gradient(ellipse 50% 45% at 70% 35%, var(--bg-gradient-glow-1), transparent),
    radial-gradient(ellipse 45% 40% at 30% 25%, var(--bg-gradient-glow-2), transparent),
    var(--bg-gradient-base);
}
```

### Step 4: Update Layout Index (~5 min)

Update `src/components/layout/index.ts`:

```ts
export { PageBackground } from './PageBackground'
export type { PageBackgroundProps } from './PageBackground'
```

### Step 5: Add to Pages (~30 min)

Update each page to include `<PageBackground />`:

```tsx
// Landing.tsx, StyleGuidePage.tsx, DashboardPage.tsx
import { PageBackground } from '@/components/layout'

export default function Landing(): JSX.Element {
  return (
    <>
      <PageBackground />
      <div className="relative z-10 min-h-screen">
        {/* existing content */}
      </div>
    </>
  )
}
```

### Step 6: Visual QA (~30 min)

1. Compare dark mode against `ref/style/landing-dark.jpg`
2. Compare light mode against `ref/style/landing-light.jpg`
3. Test theme toggle transitions
4. Verify scroll behavior (background fixed)
5. Test with `prefers-reduced-motion: reduce`
6. Check all three pages have identical backgrounds

## Verification Checklist

- [ ] Dark mode matches reference (copper glow upper-right)
- [ ] Light mode matches reference (peachy-copper + blue-gray blurs)
- [ ] Background stays fixed during scroll
- [ ] Theme toggle transition is smooth (300ms)
- [ ] Reduced motion disables transition
- [ ] All three pages display identical backgrounds
- [ ] Content remains clickable (pointer-events pass through)
- [ ] No console errors
- [ ] TypeScript compiles without errors

## Common Issues

**Issue**: Background covers content
**Fix**: Ensure content wrapper has `relative z-10`

**Issue**: Transition jerky/flashy
**Fix**: Use `initial={false}` on motion.div to prevent mount animation

**Issue**: Colors don't match reference
**Fix**: Adjust gradient opacity values and radii in CSS

**Issue**: Click events blocked
**Fix**: Verify `pointer-events-none` on background container
