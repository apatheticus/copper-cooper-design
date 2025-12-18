# Spec Kit Specification Instructions: Copper Cooper React Skeleton

## Specification Scope & Organization

Generate comprehensive specifications organized into three categories aligned with project goals:

1. **Foundation Specifications**: Reusable code that forms the skeleton template
2. **Documentation Specifications**: Design system rules, API references, usage guides
3. **Sample Application Specifications**: Demo pages showing implementation

Each specification should clearly indicate its category and include all details needed for implementation.

---

## Part 1: Foundation Specifications

These specifications define reusable code that developers will copy when starting new projects.

---

### Module F1: Configuration Files

#### F1.1 Tailwind Configuration (`tailwind.config.ts`)
**Category**: Foundation
**Purpose**: Extend Tailwind with all Copper Cooper design tokens

**Specification Requirements**:
- TypeScript configuration using `satisfies Config`
- Content paths for src directory
- Theme extensions for ALL tokens from style guide:

**Colors** (complete palette):
```typescript
colors: {
  // Brand
  brand: {
    slate: { DEFAULT, light, dark, glow },
    copper: { DEFAULT, light, dark, glow },
    navy: { DEFAULT, light, dark, glow }
  },
  // Scales
  slate: { 50, 100, 200, 300, 400, 500, 600, 700, 800, 900 },
  warm: { 50, 100, 200, 300, 400, 500, 600, 700, 800, 900 },
  // Semantic
  success: { 400, 500, 600, bg, border },
  warning: { 400, 500, 600, bg, border },
  error: { 400, 500, 600, bg, border },
  info: { 400, 500, 600, bg, border },
  // Chart
  chart: { 1, 2, 3, 4, 5, 6, 7, 8 },
  // Theme-aware (CSS variables)
  background: { primary, secondary, tertiary, elevated, surface, overlay },
  foreground: { primary, secondary, tertiary, muted },
  border: { subtle, default, strong, focus },
  glass: { bg, 'bg-light', 'bg-medium', 'bg-strong', border, 'border-light' }
}
```

**Typography**:
```typescript
fontFamily: {
  display: ['Syne', 'system-ui', 'sans-serif'],
  body: ['Plus Jakarta Sans', 'system-ui', 'sans-serif'],
  mono: ['JetBrains Mono', 'monospace']
},
fontSize: {
  // All sizes with clamp() values from style guide
  xs: 'clamp(0.69rem, 0.66rem + 0.18vw, 0.75rem)',
  // ... through 7xl
},
fontWeight: { light: 300, regular: 400, medium: 500, semibold: 600, bold: 700, extrabold: 800 },
lineHeight: { none: 1, tight: 1.15, snug: 1.3, normal: 1.5, relaxed: 1.625, loose: 2 },
letterSpacing: { tighter: '-0.05em', tight: '-0.025em', normal: '0', wide: '0.025em', wider: '0.05em', widest: '0.1em' }
```

**Spacing**: 8px grid (0, 0.5, 1, 1.5, 2, 2.5, 3, 3.5, 4, 5, 6, 7, 8, 9, 10, 11, 12, 14, 16, 20, 24, 28, 32, 36, 40)

**Border Radius**: none, sm (4px), md (6px), lg (8px), xl (12px), 2xl (16px), 3xl (24px), 4xl (32px), full (9999px)

**Box Shadow**: xs, sm, md, lg, xl, 2xl, inner, glass, glass-elevated, glass-inset, glow-copper, glow-copper-intense, glow-navy, glow-navy-intense, glow-focus

**Z-Index**: behind (-1), base (0), raised (10), dropdown (100), sticky (200), banner (300), overlay (400), modal (500), popover (600), tooltip (700), notification (800), max (999)

**Transition Timing**: Custom easing functions (linear, in, out, in-out, spring, bounce, smooth, glass)

**Container**: xs through full with values from style guide

**Plugins**: None required initially

---

#### F1.2 Vite Configuration (`vite.config.ts`)
**Category**: Foundation
**Purpose**: Build configuration with React plugin and path aliases

**Specification**:
- Use `@vitejs/plugin-react` (NOT SWC)
- Configure alias: `@` → `./src`
- Default port 5173
- Build output to `dist`

---

#### F1.3 TypeScript Configuration (`tsconfig.json`)
**Category**: Foundation
**Purpose**: Strict TypeScript settings with path aliases

**Specification**:
- `strict: true`
- `noImplicitAny: true`
- `strictNullChecks: true`
- Path alias: `@/*` → `src/*`
- Include: `src`
- JSX: `react-jsx`
- Module: `ESNext`
- Target: `ES2022`

---

#### F1.4 ESLint Configuration (`eslint.config.ts`)
**Category**: Foundation
**Purpose**: Flat config with TypeScript and React rules

**Specification**:
- Flat config format (ESLint 9+)
- Extends: `@eslint/js`, `typescript-eslint`
- Plugins: `eslint-plugin-react`, `eslint-plugin-react-hooks`
- Ignores: `ref/**`, `dist/**`, `node_modules/**`
- React version auto-detect
- Hooks rules: warn on exhaustive-deps

---

#### F1.5 Global Styles (`src/styles/globals.css`)
**Category**: Foundation
**Purpose**: Tailwind imports and CSS custom properties for theming

**Specification**:
- Tailwind directives (@tailwind base, components, utilities)
- CSS custom properties for theme-aware colors (dark/light)
- Base element resets matching style guide
- Font imports via @font-face or Google Fonts link
- Scrollbar styling
- Selection styling
- Focus-visible defaults
- Reduced motion media query base styles
- Print styles

---

### Module F2: Core Hooks

#### F2.1 Theme Hook (`src/hooks/useTheme.ts`)
**Category**: Foundation
**Purpose**: Access and control theme state

**Props/API**:
```typescript
interface UseThemeReturn {
  theme: 'dark' | 'light';
  setTheme: (theme: 'dark' | 'light') => void;
  toggleTheme: () => void;
  systemTheme: 'dark' | 'light';
  resolvedTheme: 'dark' | 'light'; // actual applied theme
}
```

**Behavior**:
- Reads from ThemeContext
- Throws if used outside ThemeProvider
- Memoized return value

---

#### F2.2 Theme Context (`src/contexts/ThemeContext.tsx`)
**Category**: Foundation
**Purpose**: Provide theme state to component tree

**Specification**:
```typescript
interface ThemeContextValue {
  theme: 'dark' | 'light';
  setTheme: (theme: 'dark' | 'light') => void;
  toggleTheme: () => void;
  systemTheme: 'dark' | 'light';
}

interface ThemeProviderProps {
  children: React.ReactNode;
  defaultTheme?: 'dark' | 'light' | 'system';
  storageKey?: string;
}
```

**Behavior**:
- Initialize from localStorage → system preference → defaultTheme → 'dark'
- Persist to localStorage on change
- Apply `data-theme` attribute to document.documentElement
- Listen for system preference changes via matchMedia
- Storage key default: `copper-cooper-theme`

---

#### F2.3 Smooth Scroll Hook (`src/hooks/useSmoothScroll.ts`)
**Category**: Foundation
**Purpose**: Initialize and control Lenis smooth scrolling

**Props/API**:
```typescript
interface UseSmoothScrollOptions {
  duration?: number;        // default: 1.2
  easing?: (t: number) => number;
  orientation?: 'vertical' | 'horizontal';
  smoothWheel?: boolean;    // default: true
  enabled?: boolean;        // default: true
}

interface UseSmoothScrollReturn {
  lenis: Lenis | null;
  scrollTo: (target: string | number | HTMLElement, options?: ScrollToOptions) => void;
  stop: () => void;
  start: () => void;
}
```

**Behavior**:
- Initialize Lenis on mount
- Set up RAF loop for Lenis
- Disable if `prefers-reduced-motion` is set (check via useReducedMotion)
- Cleanup on unmount
- Expose scrollTo for programmatic scrolling

---

#### F2.4 Reduced Motion Hook (`src/hooks/useReducedMotion.ts`)
**Category**: Foundation
**Purpose**: Detect user's motion preference

**Props/API**:
```typescript
function useReducedMotion(): boolean;
```

**Behavior**:
- Query `matchMedia('(prefers-reduced-motion: reduce)')`
- Return true if user prefers reduced motion
- Listen for changes and update
- Memoize listener cleanup

---

#### F2.5 Scroll Progress Hook (`src/hooks/useScrollProgress.ts`)
**Category**: Foundation
**Purpose**: Track scroll progress as 0-1 value

**Props/API**:
```typescript
interface UseScrollProgressOptions {
  target?: RefObject<HTMLElement>; // if omitted, tracks page scroll
  offset?: [string, string];       // Framer Motion offset format
}

function useScrollProgress(options?: UseScrollProgressOptions): MotionValue<number>;
```

**Behavior**:
- Use Framer Motion's `useScroll` internally
- Return progress as MotionValue for direct animation binding
- Default tracks full page scroll

---

#### F2.6 Mouse Position Hook (`src/hooks/useMousePosition.ts`)
**Category**: Foundation
**Purpose**: Track mouse position for interactive effects

**Props/API**:
```typescript
interface MousePosition {
  x: number;  // 0-1 normalized or pixel value
  y: number;
  clientX: number;  // raw pixel values
  clientY: number;
}

interface UseMousePositionOptions {
  normalized?: boolean;  // return 0-1 values based on viewport
  throttleMs?: number;   // throttle updates, default 16 (60fps)
}

function useMousePosition(options?: UseMousePositionOptions): MousePosition;
```

**Behavior**:
- Track mousemove on window
- Throttle updates for performance
- Return both normalized and raw coordinates
- Cleanup listener on unmount

---

### Module F3: Motion Variants Library

#### F3.1 Motion Variants (`src/lib/motionVariants.ts`)
**Category**: Foundation
**Purpose**: Centralized, typed animation definitions

**Specification**:
```typescript
// Easing curves as typed tuples
export const easings = {
  smooth: [0.25, 0.1, 0.25, 1] as const,
  spring: [0.175, 0.885, 0.32, 1.275] as const,
  glass: [0.22, 0.61, 0.36, 1] as const,
  bounce: [0.68, -0.55, 0.265, 1.55] as const,
  easeIn: [0.4, 0, 1, 1] as const,
  easeOut: [0, 0, 0.2, 1] as const,
  easeInOut: [0.4, 0, 0.2, 1] as const,
} as const;

export type EasingName = keyof typeof easings;

// Durations in seconds
export const durations = {
  instant: 0.05,
  fast: 0.1,
  normal: 0.2,
  slow: 0.3,
  slower: 0.4,
  slowest: 0.5,
} as const;

// Variant factory functions
export const fadeIn = (direction?: 'up' | 'down' | 'left' | 'right', distance?: number): Variants;
export const slideUp: Variants;
export const slideDown: Variants;
export const slideLeft: Variants;
export const slideRight: Variants;
export const scaleIn: Variants;
export const scaleOut: Variants;
export const blurIn: Variants;

// Container variants for staggering
export const staggerContainer = (staggerChildren?: number, delayChildren?: number): Variants;
export const staggerItem: Variants;

// Reduced motion helper
export const withReducedMotion = (variants: Variants, reducedMotion: boolean): Variants;

// Spring configurations
export const springConfigs = {
  gentle: { stiffness: 120, damping: 14 },
  snappy: { stiffness: 400, damping: 30 },
  bouncy: { stiffness: 300, damping: 10 },
} as const;
```

**Each variant must define**:
- `initial` state
- `animate` (or `enter`) state
- `exit` state where applicable
- Transition configuration with easing and duration

---

#### F3.2 Utility Functions (`src/lib/utils.ts`)
**Category**: Foundation
**Purpose**: Common utility functions

**Specification**:
```typescript
// Class name merge utility (re-export or implement clsx + tailwind-merge)
export function cn(...inputs: ClassValue[]): string;

// Format number with commas
export function formatNumber(value: number): string;

// Clamp value between min and max
export function clamp(value: number, min: number, max: number): number;

// Linear interpolation
export function lerp(start: number, end: number, progress: number): number;

// Map range
export function mapRange(value: number, inMin: number, inMax: number, outMin: number, outMax: number): number;
```

---

### Module F4: Animation Wrapper Components

#### F4.1 FadeIn Component (`src/components/animations/FadeIn.tsx`)
**Category**: Foundation
**Purpose**: Animate children with fade and optional directional movement

**Props Interface**:
```typescript
interface FadeInProps {
  children: React.ReactNode;
  direction?: 'up' | 'down' | 'left' | 'right' | 'none';
  delay?: number;
  duration?: number;
  distance?: number;  // pixels to travel, default 20
  once?: boolean;     // only animate once, default true
  threshold?: number; // intersection threshold, default 0.1
  className?: string;
  as?: React.ElementType; // wrapper element, default 'div'
}
```

**Behavior**:
- Uses react-intersection-observer to detect visibility
- Applies fadeIn variant from motionVariants
- Respects useReducedMotion (instant transition if true)
- Supports custom delay and duration overrides
- `once` prop controls whether animation replays on re-entry

**Accessibility**:
- No motion when reduced motion preferred
- No impact on screen reader experience

---

#### F4.2 StaggerChildren Component (`src/components/animations/StaggerChildren.tsx`)
**Category**: Foundation
**Purpose**: Stagger animations of direct children

**Props Interface**:
```typescript
interface StaggerChildrenProps {
  children: React.ReactNode;
  staggerDelay?: number;    // delay between each child, default 0.1
  delayChildren?: number;   // delay before first child, default 0
  once?: boolean;
  threshold?: number;
  className?: string;
  as?: React.ElementType;
}
```

**Behavior**:
- Wraps children in motion container with staggerContainer variant
- Each direct child wrapped in motion.div with staggerItem variant
- Uses intersection observer for scroll triggering
- Respects reduced motion preference

---

#### F4.3 ScrollReveal Component (`src/components/animations/ScrollReveal.tsx`)
**Category**: Foundation
**Purpose**: Generic scroll-triggered animation wrapper

**Props Interface**:
```typescript
interface ScrollRevealProps {
  children: React.ReactNode;
  variant?: 'fadeIn' | 'slideUp' | 'slideDown' | 'scaleIn' | 'blurIn' | Variants;
  delay?: number;
  duration?: number;
  threshold?: number;
  once?: boolean;
  className?: string;
  as?: React.ElementType;
}
```

**Behavior**:
- Accept preset variant names or custom Variants object
- Trigger animation when threshold intersection met
- Configurable timing
- Reduced motion: instant reveal

---

#### F4.4 ParallaxLayer Component (`src/components/animations/ParallaxLayer.tsx`)
**Category**: Foundation
**Purpose**: Create parallax scrolling effect

**Props Interface**:
```typescript
interface ParallaxLayerProps {
  children: React.ReactNode;
  speed?: number;           // multiplier, negative = opposite direction
  direction?: 'vertical' | 'horizontal';
  className?: string;
}
```

**Behavior**:
- Uses Framer's useScroll and useTransform
- Calculates offset: `scrollProgress * speed * baseDistance`
- Applies transform via motion.div style
- GPU-accelerated (transform only)
- Disabled when reduced motion preferred

---

#### F4.5 MagneticButton Component (`src/components/animations/MagneticButton.tsx`)
**Category**: Foundation
**Purpose**: Button that subtly follows cursor

**Props Interface**:
```typescript
interface MagneticButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
  strength?: number;  // magnetic pull intensity, default 0.3
  radius?: number;    // activation distance in pixels, default 100
  className?: string;
  as?: React.ElementType; // 'button' | 'a' | etc.
}
```

**Behavior**:
- Track mouse position relative to button center
- When cursor within radius, calculate offset vector
- Apply transform using useMotionValue and useSpring
- Spring back to origin on mouse leave
- Disabled when reduced motion preferred

**Accessibility**:
- Maintains all button accessibility features
- Transform doesn't affect focus indicators

---

#### F4.6 TextReveal Component (`src/components/animations/TextReveal.tsx`)
**Category**: Foundation
**Purpose**: Animated text reveal by character, word, or line

**Props Interface**:
```typescript
interface TextRevealProps {
  children: string;  // text content
  as?: 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6' | 'p' | 'span' | 'div';
  type?: 'character' | 'word' | 'line';
  staggerDelay?: number;
  variant?: 'fadeIn' | 'slideUp' | 'blurIn';
  once?: boolean;
  threshold?: number;
  className?: string;
}
```

**Behavior**:
- Split text into spans based on type
- Wrap in stagger container
- Each segment animates with staggered delay
- Preserve whitespace for words (use `&nbsp;` or inline-block)
- Support for gradient text styling via className

**Accessibility**:
- Use `aria-label` on container with full text
- Individual spans have `aria-hidden="true"`

---

#### F4.7 Marquee Component (`src/components/animations/Marquee.tsx`)
**Category**: Foundation
**Purpose**: Infinite scrolling ticker

**Props Interface**:
```typescript
interface MarqueeProps {
  children: React.ReactNode;
  speed?: number;           // pixels per second, default 50
  direction?: 'left' | 'right';
  pauseOnHover?: boolean;   // default true
  gap?: number;             // gap between items, default 40
  className?: string;
}
```

**Behavior**:
- Duplicate children for seamless loop
- CSS animation with translateX
- Pause animation on hover via animation-play-state
- Calculate animation duration from content width and speed
- Restart animation when content changes

**Accessibility**:
- `aria-live="off"` to prevent screen reader repetition
- Respects reduced motion (stop animation, show static)

---

### Module F5: Layout Components

#### F5.1 Navbar Component (`src/components/layout/Navbar.tsx`)
**Category**: Foundation
**Purpose**: Fixed navigation header

**Props Interface**:
```typescript
interface NavLink {
  label: string;
  href: string;
  active?: boolean;
}

interface NavbarProps {
  logo?: React.ReactNode;
  brand?: string;
  links?: NavLink[];
  actions?: React.ReactNode;  // right-side content (buttons, theme toggle)
  sticky?: boolean;           // default true
  transparent?: boolean;      // initial transparent, solid on scroll
  className?: string;
}
```

**Behavior**:
- Fixed positioning with z-index sticky
- Glass effect background
- Scroll detection: add solid background and shadow after 50px scroll
- Optional hide on scroll down, show on scroll up
- Mobile: hamburger menu triggering slide-in navigation
- Smooth transitions between states

**Subcomponents**:
- `Navbar.Brand` - Logo and brand text
- `Navbar.Links` - Navigation links
- `Navbar.Actions` - Right side actions

---

#### F5.2 Sidebar Component (`src/components/layout/Sidebar.tsx`)
**Category**: Foundation
**Purpose**: Fixed side navigation

**Props Interface**:
```typescript
interface SidebarSection {
  title?: string;
  links: {
    label: string;
    href: string;
    icon?: React.ReactNode;
    badge?: string | number;
    active?: boolean;
  }[];
}

interface SidebarProps {
  sections: SidebarSection[];
  header?: React.ReactNode;
  footer?: React.ReactNode;
  collapsed?: boolean;
  onCollapsedChange?: (collapsed: boolean) => void;
  width?: number;           // default 260
  collapsedWidth?: number;  // default 72
  className?: string;
}
```

**Behavior**:
- Fixed position, full height minus navbar
- Section groupings with optional titles
- Active link highlighting
- Collapse/expand with animation
- Mobile: overlay with backdrop, slide in from left
- Store collapsed state preference

---

#### F5.3 Container Component (`src/components/layout/Container.tsx`)
**Category**: Foundation
**Purpose**: Responsive content container

**Props Interface**:
```typescript
interface ContainerProps {
  children: React.ReactNode;
  size?: 'sm' | 'md' | 'lg' | 'xl' | '2xl' | '3xl' | '4xl' | '5xl' | '6xl' | '7xl' | 'full';
  className?: string;
  as?: React.ElementType;
}
```

**Behavior**:
- Max-width based on size prop
- Responsive horizontal padding
- Centered with auto margins

---

#### F5.4 Footer Component (`src/components/layout/Footer.tsx`)
**Category**: Foundation
**Purpose**: Page footer with links and branding

**Props Interface**:
```typescript
interface FooterLinkGroup {
  title: string;
  links: { label: string; href: string }[];
}

interface FooterProps {
  brand?: React.ReactNode;
  tagline?: string;
  linkGroups?: FooterLinkGroup[];
  copyright?: string;
  className?: string;
}
```

**Behavior**:
- Multi-column link layout on desktop
- Stack on mobile
- Brand section with logo
- Copyright notice

---

#### F5.5 PageTransition Component (`src/components/layout/PageTransition.tsx`)
**Category**: Foundation
**Purpose**: Animate route transitions

**Props Interface**:
```typescript
interface PageTransitionProps {
  children: React.ReactNode;
  variant?: 'fade' | 'slideUp' | 'slideLeft' | 'scale';
  duration?: number;
  className?: string;
}
```

**Behavior**:
- Wrap with AnimatePresence (mode="wait")
- Apply motion.div with selected variant
- Key by route location for proper exit/enter
- Scroll to top after transition

---

### Module F6: Core UI Components

#### F6.1 Button Component (`src/components/ui/Button.tsx`)
**Category**: Foundation
**Purpose**: Primary interactive element

**Props Interface**:
```typescript
interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost' | 'outline';
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  disabled?: boolean;
  loading?: boolean;
  icon?: React.ReactNode;
  iconPosition?: 'left' | 'right';
  ripple?: boolean;
  magnetic?: boolean;
  fullWidth?: boolean;
  asChild?: boolean;  // render as child element (for links)
  className?: string;
}
```

**Styling by variant**:
- Primary: gradient background (copper), white text, glow on hover
- Secondary: glass background, border, backdrop blur
- Ghost: transparent, text color on hover background
- Outline: transparent with border, fill on hover

**Behavior**:
- Loading: show spinner, disable interaction
- Ripple: expanding circle animation from click point
- Magnetic: use MagneticButton wrapper internally
- Focus: visible outline with brand color

**Accessibility**:
- Proper disabled state (aria-disabled if needed)
- Loading announced via aria-busy
- Focus visible styling

---

#### F6.2 Card Component (`src/components/ui/Card.tsx`)
**Category**: Foundation
**Purpose**: Container for grouped content

**Props Interface**:
```typescript
interface CardProps {
  children: React.ReactNode;
  variant?: 'default' | 'elevated' | 'interactive';
  padding?: 'none' | 'sm' | 'md' | 'lg';
  className?: string;
  onClick?: () => void;  // makes it interactive
}

// Compound components
Card.Header: FC<{ children: ReactNode; className?: string }>
Card.Title: FC<{ children: ReactNode; as?: 'h2'|'h3'|'h4'; className?: string }>
Card.Body: FC<{ children: ReactNode; className?: string }>
Card.Footer: FC<{ children: ReactNode; className?: string }>
```

**Styling**:
- Glass background with border
- Elevated: additional shadow
- Interactive: cursor pointer, hover lift and shadow increase
- Border color change on hover

---

#### F6.3 Badge Component (`src/components/ui/Badge.tsx`)
**Category**: Foundation

**Props Interface**:
```typescript
interface BadgeProps {
  children: React.ReactNode;
  variant?: 'default' | 'copper' | 'navy' | 'success' | 'warning' | 'error' | 'info';
  size?: 'sm' | 'md' | 'lg';
  pill?: boolean;
  icon?: React.ReactNode;
  className?: string;
}
```

---

#### F6.4 Alert Component (`src/components/ui/Alert.tsx`)
**Category**: Foundation

**Props Interface**:
```typescript
interface AlertProps {
  children: React.ReactNode;
  variant?: 'success' | 'warning' | 'error' | 'info';
  title?: string;
  icon?: React.ReactNode;  // custom icon, default based on variant
  dismissible?: boolean;
  onDismiss?: () => void;
  className?: string;
}
```

**Behavior**:
- Default icons: ✓ success, ⚠ warning, ✕ error, ℹ info
- Dismiss button with exit animation
- Entry animation when mounted

---

#### F6.5 Input Component (`src/components/ui/Input.tsx`)
**Category**: Foundation

**Props Interface**:
```typescript
interface InputProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'size'> {
  label?: string;
  error?: string;
  hint?: string;
  size?: 'sm' | 'md' | 'lg';
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  className?: string;
  inputClassName?: string;
}
```

**Behavior**:
- Glass background with inset shadow
- Focus: brand color border with glow
- Error: error color border, show error message
- Icons positioned absolutely within input container

---

#### F6.6 Select Component (`src/components/ui/Select.tsx`)
**Category**: Foundation

**Props Interface**:
```typescript
interface SelectOption {
  value: string;
  label: string;
  disabled?: boolean;
}

interface SelectProps {
  options: SelectOption[];
  value?: string;
  onChange?: (value: string) => void;
  label?: string;
  error?: string;
  hint?: string;
  placeholder?: string;
  size?: 'sm' | 'md' | 'lg';
  disabled?: boolean;
  className?: string;
}
```

---

#### F6.7 Textarea Component (`src/components/ui/Textarea.tsx`)
**Category**: Foundation

**Props Interface**:
```typescript
interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  error?: string;
  hint?: string;
  resize?: 'none' | 'vertical' | 'horizontal' | 'both';
  className?: string;
}
```

---

#### F6.8 Checkbox Component (`src/components/ui/Checkbox.tsx`)
**Category**: Foundation

**Props Interface**:
```typescript
interface CheckboxProps {
  checked?: boolean;
  onChange?: (checked: boolean) => void;
  label?: React.ReactNode;
  disabled?: boolean;
  indeterminate?: boolean;
  id?: string;
  className?: string;
}
```

**Behavior**:
- Custom styled checkbox (hidden native, styled div)
- Animated checkmark on check (draw-in effect)
- Indeterminate shows dash instead of check

---

#### F6.9 Radio Component (`src/components/ui/Radio.tsx`)
**Category**: Foundation

**Props Interface**:
```typescript
interface RadioProps {
  checked?: boolean;
  onChange?: (checked: boolean) => void;
  label?: React.ReactNode;
  disabled?: boolean;
  name?: string;
  value?: string;
  id?: string;
  className?: string;
}

// RadioGroup for managing group state
interface RadioGroupProps {
  value?: string;
  onChange?: (value: string) => void;
  name: string;
  children: React.ReactNode;
  className?: string;
}
```

---

#### F6.10 Toggle/Switch Component (`src/components/ui/Toggle.tsx`)
**Category**: Foundation

**Props Interface**:
```typescript
interface ToggleProps {
  checked?: boolean;
  onChange?: (checked: boolean) => void;
  disabled?: boolean;
  size?: 'sm' | 'md' | 'lg';
  label?: React.ReactNode;
  labelPosition?: 'left' | 'right';
  id?: string;
  className?: string;
}
```

**Behavior**:
- Track and thumb with spring animation
- Brand color when active
- Disabled state styling

---

#### F6.11 Avatar Component (`src/components/ui/Avatar.tsx`)
**Category**: Foundation

**Props Interface**:
```typescript
interface AvatarProps {
  src?: string;
  alt?: string;
  fallback?: string;  // initials
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl';
  status?: 'online' | 'offline' | 'busy' | 'away';
  className?: string;
}

// AvatarGroup for stacked avatars
interface AvatarGroupProps {
  children: React.ReactNode;  // Avatar components
  max?: number;               // show +N for overflow
  className?: string;
}
```

---

#### F6.12 Modal Component (`src/components/ui/Modal.tsx`)
**Category**: Foundation

**Props Interface**:
```typescript
interface ModalProps {
  open: boolean;
  onClose: () => void;
  size?: 'sm' | 'md' | 'lg' | 'xl' | 'full';
  closeOnOverlay?: boolean;   // default true
  closeOnEscape?: boolean;    // default true
  initialFocus?: RefObject<HTMLElement>;
  className?: string;
  children: React.ReactNode;
}

// Compound components
Modal.Header: FC<{ children: ReactNode; className?: string }>
Modal.Title: FC<{ children: ReactNode; className?: string }>
Modal.Body: FC<{ children: ReactNode; className?: string }>
Modal.Footer: FC<{ children: ReactNode; className?: string }>
Modal.Close: FC<{ className?: string }>  // X button
```

**Behavior**:
- AnimatePresence for enter/exit
- Backdrop with blur
- Focus trap (trap focus within modal)
- Body scroll lock
- Portal render to body

**Accessibility**:
- role="dialog"
- aria-modal="true"
- aria-labelledby pointing to title
- Return focus to trigger on close

---

#### F6.13 Toast System (`src/components/ui/Toast.tsx`)
**Category**: Foundation

**Specification**:
```typescript
// Provider
interface ToastProviderProps {
  children: React.ReactNode;
  position?: 'top-right' | 'top-left' | 'bottom-right' | 'bottom-left' | 'top-center' | 'bottom-center';
  maxToasts?: number;  // default 5
}

// Hook
interface ToastOptions {
  title?: string;
  message: string;
  variant?: 'success' | 'error' | 'warning' | 'info';
  duration?: number;  // ms, default 5000, 0 for persistent
  action?: { label: string; onClick: () => void };
}

interface UseToastReturn {
  toast: (options: ToastOptions) => string;  // returns toast id
  dismiss: (id: string) => void;
  dismissAll: () => void;
}

function useToast(): UseToastReturn;
```

**Behavior**:
- Toasts stack with newest on top (or bottom)
- Staggered entry animation
- Auto-dismiss with timer
- Pause timer on hover
- Manual dismiss with exit animation
- Maximum toasts limit (oldest removed)

---

#### F6.14 Tabs Component (`src/components/ui/Tabs.tsx`)
**Category**: Foundation

**Props Interface**:
```typescript
interface TabsProps {
  defaultValue?: string;
  value?: string;
  onChange?: (value: string) => void;
  variant?: 'default' | 'pills';
  className?: string;
  children: React.ReactNode;
}

// Compound components
Tabs.List: FC<{ children: ReactNode; className?: string }>
Tabs.Trigger: FC<{ value: string; children: ReactNode; disabled?: boolean; className?: string }>
Tabs.Content: FC<{ value: string; children: ReactNode; className?: string }>
```

**Behavior**:
- Animated indicator (underline or pill background)
- Content crossfade animation
- Keyboard: arrow keys navigate triggers
- Only active content rendered (or all with display:none)

**Accessibility**:
- role="tablist" on List
- role="tab" on Triggers with aria-selected
- role="tabpanel" on Content with aria-labelledby

---

#### F6.15 Dropdown Component (`src/components/ui/Dropdown.tsx`)
**Category**: Foundation

**Props Interface**:
```typescript
interface DropdownProps {
  children: React.ReactNode;
  className?: string;
}

// Compound components
Dropdown.Trigger: FC<{ children: ReactNode; asChild?: boolean; className?: string }>
Dropdown.Menu: FC<{ children: ReactNode; align?: 'start'|'center'|'end'; side?: 'top'|'bottom'; className?: string }>
Dropdown.Item: FC<{ children: ReactNode; onClick?: () => void; disabled?: boolean; className?: string }>
Dropdown.Separator: FC<{ className?: string }>
```

**Behavior**:
- Toggle menu on trigger click
- AnimatePresence for menu animation
- Close on click outside
- Close on Escape
- Close on item click (unless prevented)

**Accessibility**:
- aria-haspopup on trigger
- aria-expanded on trigger
- role="menu" on menu
- role="menuitem" on items
- Arrow key navigation

---

#### F6.16 Table Component (`src/components/ui/Table.tsx`)
**Category**: Foundation

**Props Interface**:
```typescript
interface Column<T> {
  key: keyof T | string;
  header: React.ReactNode;
  render?: (value: any, row: T, index: number) => React.ReactNode;
  sortable?: boolean;
  width?: string | number;
  align?: 'left' | 'center' | 'right';
}

interface TableProps<T> {
  data: T[];
  columns: Column<T>[];
  sortColumn?: string;
  sortDirection?: 'asc' | 'desc';
  onSort?: (column: string) => void;
  compact?: boolean;
  striped?: boolean;
  hoverable?: boolean;  // default true
  className?: string;
}
```

**Behavior**:
- Sort icons on sortable columns
- Click header to sort
- Hover highlighting on rows
- Horizontal scroll wrapper for overflow

---

#### F6.17 Tooltip Component (`src/components/ui/Tooltip.tsx`)
**Category**: Foundation

**Props Interface**:
```typescript
interface TooltipProps {
  content: React.ReactNode;
  children: React.ReactNode;
  side?: 'top' | 'bottom' | 'left' | 'right';
  align?: 'start' | 'center' | 'end';
  delay?: number;  // ms before showing, default 200
  className?: string;
}
```

**Behavior**:
- Show after delay on hover
- AnimatePresence for enter/exit
- Portal render to avoid clipping
- Arrow pointing to trigger

---

#### F6.18 Progress Component (`src/components/ui/Progress.tsx`)
**Category**: Foundation

**Props Interface**:
```typescript
interface ProgressProps {
  value?: number;  // 0-100, omit for indeterminate
  variant?: 'default' | 'success' | 'warning' | 'error';
  size?: 'sm' | 'md' | 'lg' | 'xl';
  showLabel?: boolean;
  label?: string;  // custom label, default is percentage
  className?: string;
}
```

**Behavior**:
- Determinate: animated width based on value
- Indeterminate: sliding gradient animation
- Label positioned above or inside bar

---

#### F6.19 CircularProgress Component (`src/components/ui/CircularProgress.tsx`)
**Category**: Foundation

**Props Interface**:
```typescript
interface CircularProgressProps {
  value?: number;  // 0-100
  size?: 'sm' | 'md' | 'lg' | number;
  strokeWidth?: number;
  showValue?: boolean;
  className?: string;
}
```

**Behavior**:
- SVG circle with stroke-dasharray/dashoffset
- Animated stroke on value change
- Value displayed in center

---

#### F6.20 Spinner Component (`src/components/ui/Spinner.tsx`)
**Category**: Foundation

**Props Interface**:
```typescript
interface SpinnerProps {
  size?: 'sm' | 'md' | 'lg' | 'xl';
  className?: string;
}
```

**Behavior**:
- CSS rotation animation
- Respects reduced motion (slower or static)

---

#### F6.21 Skeleton Component (`src/components/ui/Skeleton.tsx`)
**Category**: Foundation

**Props Interface**:
```typescript
interface SkeletonProps {
  variant?: 'text' | 'circular' | 'rectangular';
  width?: string | number;
  height?: string | number;
  lines?: number;  // for text variant
  className?: string;
}
```

**Behavior**:
- Shimmer animation (gradient sweep)
- Text variant: multiple lines, last line shorter
- Reduced motion: pulse instead of shimmer

---

### Module F7: Enhanced Components

#### F7.1 GradientBorder Component (`src/components/ui/GradientBorder.tsx`)
**Category**: Foundation

**Props Interface**:
```typescript
interface GradientBorderProps {
  children: React.ReactNode;
  variant?: 'default' | 'copper' | 'navy' | 'warm';
  animated?: boolean;
  speed?: 'slow' | 'normal' | 'fast';
  borderWidth?: number;  // default 1
  className?: string;
}
```

**Behavior**:
- CSS mask technique for gradient border
- Animated: conic-gradient rotation
- Speed controls animation duration

---

#### F7.2 StatCard Component (`src/components/ui/StatCard.tsx`)
**Category**: Foundation

**Props Interface**:
```typescript
interface StatCardProps {
  title: string;
  value: string | number;
  icon?: React.ReactNode;
  trend?: {
    value: number;
    direction: 'up' | 'down';
  };
  sparklineData?: number[];
  animateValue?: boolean;  // counter animation
  className?: string;
}
```

**Behavior**:
- Icon with colored background
- Large value with optional counter animation
- Trend badge (green up, red down)
- Sparkline chart if data provided

---

### Module F8: Chart Components

#### F8.1 BarChart (`src/components/charts/BarChart.tsx`)
**Category**: Foundation

**Props Interface**:
```typescript
interface BarChartData {
  label: string;
  value: number;
  color?: string;
}

interface BarChartProps {
  data: BarChartData[];
  horizontal?: boolean;
  animated?: boolean;
  showValues?: boolean;
  showLabels?: boolean;
  height?: number;
  className?: string;
}
```

---

#### F8.2 LineChart (`src/components/charts/LineChart.tsx`)
**Category**: Foundation

**Props Interface**:
```typescript
interface LineChartData {
  label: string;
  value: number;
}

interface LineChartProps {
  data: LineChartData[];
  showArea?: boolean;
  showPoints?: boolean;
  showGrid?: boolean;
  curved?: boolean;  // bezier vs linear
  animated?: boolean;
  height?: number;
  className?: string;
}
```

---

#### F8.3 PieChart (`src/components/charts/PieChart.tsx`)
**Category**: Foundation

**Props Interface**:
```typescript
interface PieChartData {
  label: string;
  value: number;
  color?: string;
}

interface PieChartProps {
  data: PieChartData[];
  showLabels?: boolean;
  showLegend?: boolean;
  animated?: boolean;
  size?: number;
  className?: string;
}
```

---

#### F8.4 DonutChart (`src/components/charts/DonutChart.tsx`)
**Category**: Foundation

**Props Interface**:
```typescript
interface DonutChartProps extends Omit<PieChartProps, 'size'> {
  thickness?: number;  // stroke width
  centerContent?: React.ReactNode;
  size?: number;
}
```

---

#### F8.5 GaugeChart (`src/components/charts/GaugeChart.tsx`)
**Category**: Foundation

**Props Interface**:
```typescript
interface GaugeChartProps {
  value: number;
  min?: number;
  max?: number;
  label?: string;
  animated?: boolean;
  size?: number;
  className?: string;
}
```

---

#### F8.6 Sparkline (`src/components/charts/Sparkline.tsx`)
**Category**: Foundation

**Props Interface**:
```typescript
interface SparklineProps {
  data: number[];
  width?: number;
  height?: number;
  color?: string;
  showArea?: boolean;
  className?: string;
}
```

---

## Part 2: Documentation Specifications

### Module D1: Design System Documentation

#### D1.1 Getting Started Guide (`docs/getting-started.md`)
**Category**: Documentation
**Purpose**: How to use the skeleton for new projects

**Content Requirements**:
- Prerequisites (Node, npm/pnpm)
- Installation steps
- Project structure explanation
- How to copy template for new project
- Configuration overview
- Running dev server
- Building for production

---

#### D1.2 Design Tokens Reference (`docs/design-tokens.md`)
**Category**: Documentation
**Purpose**: Complete reference of all design tokens

**Content Requirements**:
- Color palette with hex values and usage guidelines
- Typography scale with examples
- Spacing scale explanation
- Border radius options
- Shadow options
- Z-index layers
- Transition/animation timing

---

#### D1.3 Component API Documentation (`docs/components.md`)
**Category**: Documentation
**Purpose**: API reference for all components

**Content Requirements**:
- Each component with:
  - Description
  - Props table with types and defaults
  - Usage example code
  - Variants/states
  - Accessibility notes

---

#### D1.4 Animation Guide (`docs/animations.md`)
**Category**: Documentation
**Purpose**: How to use animation system

**Content Requirements**:
- Motion variants reference
- Animation wrapper components usage
- Creating custom animations
- Performance guidelines
- Accessibility (reduced motion)
- Integration with scroll/mouse hooks

---

## Part 3: Sample Application Specifications

### Module S1: Sample Pages

#### S1.1 StyleGuidePage (`src/pages/StyleGuidePage.tsx`)
**Category**: Sample Application
**Purpose**: Interactive documentation demonstrating all components

**Sections**:
1. **Hero**: Animated headline with TextReveal, gradient text, floating decorative elements
2. **What's New**: Feature cards highlighting v5 additions
3. **Design Tokens**: Color swatches, typography samples, spacing visualization
4. **Typography**: Font samples, type scale demonstration
5. **Components**: All UI components with live examples
6. **Charts**: All chart types with sample data
7. **Progress & Loading**: Progress bars, spinners, skeletons
8. **Gradient Borders**: Static and animated examples
9. **Animations**: Blob morphs, shimmer text, float effects
10. **Footer**

**Requirements**:
- Each section uses ScrollReveal for entry animation
- Interactive examples (buttons work, modals open, etc.)
- Theme toggle affects entire page
- Smooth scroll navigation to sections
- Code snippets where helpful

---

#### S1.2 DashboardPage (`src/pages/DashboardPage.tsx`)
**Category**: Sample Application
**Purpose**: Real application example

**Layout**:
- Sidebar (collapsible) with navigation sections
- Header with search, notifications, theme toggle
- Main content area

**Content Sections**:
1. **Metrics Row**: 4 StatCards with counter animations, sparklines
2. **Charts Row**: LineChart (revenue) and DonutChart (traffic)
3. **Quick Actions**: Grid of action buttons
4. **Two Column**: Activity feed + System health gauge
5. **Data Table**: Recent orders with sorting
6. **Loading Demo**: Skeleton states

**Requirements**:
- All components use design system
- Page transition on navigation
- Staggered card entrance animations
- Charts animate on scroll into view
- Micro-interactions on all buttons
- Toast triggered by actions
- Loading states demonstrated

---

### Module S2: Application Shell

#### S2.1 App.tsx
**Category**: Sample Application
**Purpose**: Router and providers setup

**Specification**:
```typescript
// Routes
- "/" -> StyleGuidePage
- "/dashboard" -> DashboardPage

// Structure
<ThemeProvider>
  <RouterProvider>
    <Routes with PageTransition wrapper>
  </RouterProvider>
</ThemeProvider>
```

---

#### S2.2 main.tsx
**Category**: Sample Application (but pattern is Foundation)
**Purpose**: Application entry point

**Specification**:
```typescript
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App'
import './styles/globals.css'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>
)
```

---

## Specification Output Requirements

For each specification, provide:

1. **Metadata**
   - Category: Foundation | Documentation | Sample Application
   - File path
   - Dependencies (other specs required first)

2. **Interface/API**
   - Complete TypeScript interfaces
   - All props with types, descriptions, defaults

3. **Behavior**
   - Detailed interaction descriptions
   - State management approach
   - Animation triggers and variants

4. **Styling**
   - Tailwind classes to use
   - CSS custom properties referenced
   - Theme-aware considerations

5. **Accessibility**
   - Required ARIA attributes
   - Keyboard navigation
   - Screen reader considerations
   - Reduced motion handling

6. **Usage Example**
   - Code snippet showing typical usage
   - Multiple variants if applicable

7. **Implementation Notes**
   - Key implementation details
   - Edge cases to handle
   - Performance considerations