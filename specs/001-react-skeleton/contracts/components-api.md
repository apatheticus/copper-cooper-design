# Component API Contracts

**Created**: 2025-12-10
**Data Model**: [../data-model.md](../data-model.md)

## Overview

This document defines the public API contracts for all design system components. Each component specifies its props interface, default values, and behavioral requirements.

---

## UI Components

### Button

**Import**: `import { Button } from '@/components/ui'`

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `variant` | `'primary' \| 'secondary' \| 'ghost' \| 'outline'` | `'primary'` | Visual style |
| `size` | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'` | `'md'` | Button size |
| `disabled` | `boolean` | `false` | Disable interactions |
| `loading` | `boolean` | `false` | Show loading spinner |
| `leftIcon` | `ReactNode` | - | Icon before text |
| `rightIcon` | `ReactNode` | - | Icon after text |
| `type` | `'button' \| 'submit' \| 'reset'` | `'button'` | HTML type |
| `onClick` | `() => void` | - | Click handler |

**Behavior**:

- Renders copper glow focus ring on focus
- Shows loading spinner replacing leftIcon when `loading=true`
- Disables click handling when `disabled` or `loading`

---

### Card

**Import**: `import { Card, CardHeader, CardBody, CardFooter } from '@/components/ui'`

#### Card

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `variant` | `'default' \| 'elevated' \| 'interactive'` | `'default'` | Visual style |
| `padding` | `ComponentSize` | `'md'` | Internal padding |

#### CardHeader

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `title` | `string` | - | Header title |
| `subtitle` | `string` | - | Header subtitle |
| `action` | `ReactNode` | - | Action element |

#### CardFooter

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `align` | `'left' \| 'center' \| 'right' \| 'between'` | `'right'` | Content alignment |

**Behavior**:

- `interactive` variant scales on hover with shadow transition
- `elevated` variant has stronger glass shadow
- Supports composition: `<Card><CardHeader/><CardBody/><CardFooter/></Card>`

---

### Badge

**Import**: `import { Badge } from '@/components/ui'`

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `variant` | `'success' \| 'warning' \| 'error' \| 'info' \| 'copper' \| 'navy' \| 'default'` | `'default'` | Color variant |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | Badge size |
| `dot` | `boolean` | `false` | Show status dot |

---

### Alert

**Import**: `import { Alert } from '@/components/ui'`

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `variant` | `'success' \| 'warning' \| 'error' \| 'info'` | `'info'` | Alert type |
| `title` | `string` | - | Alert title |
| `dismissible` | `boolean` | `false` | Show close button |
| `onDismiss` | `() => void` | - | Close handler |
| `icon` | `ReactNode` | - | Custom icon |

**Behavior**:

- Default icons per variant (checkmark, warning, error, info)
- Animated exit when dismissed

---

### Input

**Import**: `import { Input } from '@/components/ui'`

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `type` | `'text' \| 'email' \| 'password' \| 'number' \| 'tel' \| 'url' \| 'search'` | `'text'` | Input type |
| `size` | `ComponentSize` | `'md'` | Input size |
| `label` | `string` | - | Field label |
| `helperText` | `string` | - | Helper text |
| `error` | `string` | - | Error message |
| `leftAddon` | `ReactNode` | - | Left addon |
| `rightAddon` | `ReactNode` | - | Right addon |
| `disabled` | `boolean` | `false` | Disabled state |
| `required` | `boolean` | `false` | Required indicator |

**Behavior**:

- Copper glow focus ring on focus
- Error state shows red border and error message
- Label floats or positions based on design

---

### Select

**Import**: `import { Select } from '@/components/ui'`

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `options` | `SelectOption[]` | Required | Available options |
| `placeholder` | `string` | `'Select...'` | Placeholder text |
| `size` | `ComponentSize` | `'md'` | Select size |
| `label` | `string` | - | Field label |
| `error` | `string` | - | Error message |
| `disabled` | `boolean` | `false` | Disabled state |
| `onChange` | `(value: string) => void` | - | Change handler |

---

### Modal

**Import**: `import { Modal } from '@/components/ui'`

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `isOpen` | `boolean` | Required | Open state |
| `onClose` | `() => void` | Required | Close handler |
| `size` | `'sm' \| 'md' \| 'lg' \| 'xl' \| 'full'` | `'md'` | Modal size |
| `closeOnOverlayClick` | `boolean` | `true` | Close on backdrop click |
| `closeOnEsc` | `boolean` | `true` | Close on Escape key |
| `title` | `string` | - | Modal title |

**Behavior**:

- Focus trapped within modal (focus-trap-react)
- Backdrop blur effect
- Escape key dismisses (unless `closeOnEsc=false`)
- AnimatePresence for enter/exit animations
- Scroll locked on body when open

---

### Toast

**Import**: `import { toast } from '@/components/ui'`

**Function API**:

```typescript
toast(message: string, options?: ToastOptions): void
toast.success(message: string, options?: ToastOptions): void
toast.error(message: string, options?: ToastOptions): void
toast.warning(message: string, options?: ToastOptions): void
toast.info(message: string, options?: ToastOptions): void
```

| Option | Type | Default | Description |
|--------|------|---------|-------------|
| `duration` | `number` | `5000` | Auto-dismiss time (ms) |
| `position` | `'top-right' \| 'top-left' \| 'bottom-right' \| 'bottom-left' \| 'top-center' \| 'bottom-center'` | `'bottom-right'` | Toast position |
| `dismissible` | `boolean` | `true` | Show close button |

**Behavior**:

- Stacks multiple toasts
- Escape key dismisses focused toast
- Animated enter/exit

---

### Tabs

**Import**: `import { Tabs, TabList, Tab, TabPanels, TabPanel } from '@/components/ui'`

| Prop (Tabs) | Type | Default | Description |
|-------------|------|---------|-------------|
| `defaultIndex` | `number` | `0` | Initially active tab |
| `index` | `number` | - | Controlled active tab |
| `onChange` | `(index: number) => void` | - | Change handler |

**Behavior**:

- Animated indicator bar follows active tab
- Arrow keys navigate between tabs
- Home/End for first/last tab
- Panel content crossfades on change

---

### Dropdown

**Import**: `import { Dropdown, DropdownTrigger, DropdownMenu, DropdownItem } from '@/components/ui'`

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `placement` | `'bottom-start' \| 'bottom-end' \| 'top-start' \| 'top-end'` | `'bottom-start'` | Menu position |

**Behavior**:

- Enter/Space opens menu
- Arrow keys navigate items
- Escape closes menu
- Home/End for first/last item
- Click outside closes menu

---

## Layout Components

### Navbar

**Import**: `import { Navbar } from '@/components/layout'`

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `logo` | `ReactNode` | - | Logo element |
| `sticky` | `boolean` | `true` | Stick to top |
| `hideOnScroll` | `boolean` | `false` | Hide when scrolling down |
| `glass` | `boolean` | `true` | Glass effect background |

**Behavior**:

- Glass effect with backdrop blur
- Hides on scroll down, shows on scroll up (when `hideOnScroll=true`)
- Mobile responsive with hamburger menu

---

### Sidebar

**Import**: `import { Sidebar, SidebarSection, SidebarItem } from '@/components/layout'`

| Prop (Sidebar) | Type | Default | Description |
|----------------|------|---------|-------------|
| `collapsed` | `boolean` | `false` | Collapsed state |
| `onCollapse` | `(collapsed: boolean) => void` | - | Collapse handler |

**Behavior**:

- Active item highlighted with copper accent
- Collapse/expand animation
- Icon-only mode when collapsed

---

### Container

**Import**: `import { Container } from '@/components/layout'`

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `size` | `'sm' \| 'md' \| 'lg' \| 'xl' \| 'full'` | `'lg'` | Max width |
| `padding` | `boolean` | `true` | Horizontal padding |

**Max Widths**:

- `sm`: 640px
- `md`: 768px
- `lg`: 1024px
- `xl`: 1280px
- `full`: 100%

---

### PageTransition

**Import**: `import { PageTransition } from '@/components/layout'`

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `variant` | `'fade' \| 'slide' \| 'scale'` | `'fade'` | Transition type |

**Behavior**:

- Wraps route content for AnimatePresence
- Respects reduced motion preference

---

## Animation Components

### FadeIn

**Import**: `import { FadeIn } from '@/components/animations'`

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `direction` | `'up' \| 'down' \| 'left' \| 'right'` | `'up'` | Animation direction |
| `duration` | `number` | `0.4` | Duration in seconds |
| `delay` | `number` | `0` | Delay in seconds |
| `distance` | `number` | `20` | Travel distance (px) |
| `triggerOnce` | `boolean` | `true` | Animate only once |

---

### StaggerChildren

**Import**: `import { StaggerChildren } from '@/components/animations'`

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `staggerDelay` | `number` | `0.1` | Delay between children (s) |
| `direction` | `'forward' \| 'reverse'` | `'forward'` | Stagger direction |

---

### ScrollReveal

**Import**: `import { ScrollReveal } from '@/components/animations'`

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `threshold` | `number` | `0.1` | Viewport threshold (0-1) |
| `once` | `boolean` | `true` | Animate only once |
| `rootMargin` | `string` | `'0px'` | Intersection observer margin |

---

### Marquee

**Import**: `import { Marquee } from '@/components/animations'`

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `speed` | `number` | `50` | Pixels per second |
| `direction` | `'left' \| 'right'` | `'left'` | Scroll direction |
| `pauseOnHover` | `boolean` | `true` | Pause on hover |
| `gap` | `number` | `20` | Gap between repeats (px) |

---

## Chart Components

### BarChart

**Import**: `import { BarChart } from '@/components/charts'`

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `data` | `ChartData` | Required | Chart data |
| `orientation` | `'vertical' \| 'horizontal'` | `'vertical'` | Bar orientation |
| `barGap` | `number` | `0.1` | Gap ratio (0-1) |
| `height` | `number` | `300` | Chart height (px) |

---

### LineChart

**Import**: `import { LineChart } from '@/components/charts'`

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `data` | `ChartData` | Required | Chart data |
| `showArea` | `boolean` | `false` | Fill area under line |
| `curve` | `'linear' \| 'smooth' \| 'step'` | `'smooth'` | Line curve type |
| `showDots` | `boolean` | `true` | Show data points |

---

### Sparkline

**Import**: `import { Sparkline } from '@/components/charts'`

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `data` | `number[]` | Required | Data values |
| `width` | `number` | `100` | Width (px) |
| `height` | `number` | `30` | Height (px) |
| `color` | `string` | `'currentColor'` | Line color |
| `showArea` | `boolean` | `false` | Fill area |

---

## Hooks

### useTheme

**Import**: `import { useTheme } from '@/hooks'`

**Returns**: `{ theme, toggleTheme, setTheme, isInitialized }`

---

### useReducedMotion

**Import**: `import { useReducedMotion } from '@/hooks'`

**Returns**: `boolean` - Whether user prefers reduced motion

---

### useScrollProgress

**Import**: `import { useScrollProgress } from '@/hooks'`

**Returns**: `{ progress, scrollY, documentHeight }`

- `progress`: 0-1 normalized scroll position
- `scrollY`: Raw scroll position in pixels
- `documentHeight`: Total scrollable height

---

### useSmoothScroll

**Import**: `import { useSmoothScroll } from '@/hooks'`

**Returns**: `{ scrollTo, stop, start, scroll }`

- `scrollTo(target, options)`: Scroll to element/position
- `stop()`: Pause smooth scrolling
- `start()`: Resume smooth scrolling
- `scroll`: Current scroll position
