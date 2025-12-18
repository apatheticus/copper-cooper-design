# Quickstart Guide: Copper Cooper React Skeleton

**Created**: 2025-12-10
**Plan**: [plan.md](./plan.md)

## Prerequisites

- Node.js 18+ (LTS recommended)
- npm 9+ or pnpm 8+
- Modern browser (Chrome, Firefox, Safari, Edge)

## Installation

### 1. Clone or Copy Skeleton

```bash
# Clone repository
git clone https://github.com/your-org/copper-cooper-skeleton.git my-project
cd my-project

# Remove git history for fresh start (optional)
rm -rf .git
git init
```

### 2. Install Dependencies

```bash
npm install
```

**Expected time**: < 60 seconds on standard hardware

### 3. Start Development Server

```bash
npm run dev
```

**Expected result**: Vite dev server starts at `http://localhost:5173`

### 4. Verify Installation

Open browser to `http://localhost:5173` - you should see the Style Guide page with all components rendered.

---

## Project Structure

```
src/
├── components/
│   ├── ui/           # Button, Card, Input, Modal, etc.
│   ├── charts/       # BarChart, LineChart, Sparkline, etc.
│   ├── layout/       # Navbar, Sidebar, Container
│   └── animations/   # FadeIn, ScrollReveal, Marquee, etc.
├── hooks/            # useTheme, useSmoothScroll, etc.
├── pages/            # StyleGuidePage, DashboardPage
├── lib/              # utils.ts, motionVariants.ts
├── context/          # ThemeContext.tsx
└── styles/           # globals.css
```

---

## Quick Usage Examples

### Using Components

```tsx
import { Button, Card, CardHeader, CardBody } from '@/components/ui'

function MyPage() {
  return (
    <Card variant="elevated">
      <CardHeader title="Welcome" subtitle="Get started" />
      <CardBody>
        <Button variant="primary" onClick={() => console.log('Clicked!')}>
          Click Me
        </Button>
      </CardBody>
    </Card>
  )
}
```

### Using Theme

```tsx
import { useTheme } from '@/hooks'

function ThemeToggle() {
  const { theme, toggleTheme } = useTheme()

  return (
    <button onClick={toggleTheme}>
      Current: {theme}
    </button>
  )
}
```

### Using Animations

```tsx
import { FadeIn, StaggerChildren } from '@/components/animations'

function AnimatedList() {
  return (
    <StaggerChildren staggerDelay={0.1}>
      <FadeIn direction="up">
        <div>Item 1</div>
      </FadeIn>
      <FadeIn direction="up">
        <div>Item 2</div>
      </FadeIn>
      <FadeIn direction="up">
        <div>Item 3</div>
      </FadeIn>
    </StaggerChildren>
  )
}
```

### Using Charts

```tsx
import { BarChart, Sparkline } from '@/components/charts'

function Dashboard() {
  const data = [
    { label: 'Jan', value: 100 },
    { label: 'Feb', value: 150 },
    { label: 'Mar', value: 120 },
  ]

  return (
    <>
      <BarChart data={data} height={300} />
      <Sparkline data={[100, 150, 120, 180, 160]} />
    </>
  )
}
```

---

## Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server with HMR |
| `npm run build` | Type-check and build for production |
| `npm run preview` | Preview production build locally |
| `npm run lint` | Run ESLint |
| `npm run typecheck` | Run TypeScript compiler check |
| `npm run format` | Format code with Prettier |

---

## Creating a New Page

### 1. Create Page Component

```tsx
// src/pages/MyPage.tsx
import { Container } from '@/components/layout'
import { FadeIn } from '@/components/animations'

export function MyPage() {
  return (
    <Container>
      <FadeIn>
        <h1 className="font-display text-4xl">My Page</h1>
        <p className="font-body text-lg">Content here...</p>
      </FadeIn>
    </Container>
  )
}
```

### 2. Add Route

```tsx
// src/App.tsx
import { MyPage } from '@/pages/MyPage'

// Add to routes
<Route path="/my-page" element={<MyPage />} />
```

---

## Design Token Reference

### Colors

```tsx
// Brand colors
className="bg-brand-copper"    // #694425
className="bg-brand-navy"      // #263643
className="bg-brand-slate"     // #1D2429

// Semantic colors
className="text-success"       // Green
className="text-warning"       // Amber
className="text-error"         // Red
className="text-info"          // Blue
```

### Typography

```tsx
// Font families
className="font-display"       // Syne (headings)
className="font-body"          // Plus Jakarta Sans (body)
className="font-mono"          // JetBrains Mono (code)

// Sizes
className="text-xs"            // 12px
className="text-sm"            // 14px
className="text-base"          // 16px
className="text-lg"            // 18px
className="text-xl"            // 20px
className="text-2xl"           // 24px
```

### Effects

```tsx
// Glass effects
className="shadow-glass"           // Standard glass shadow
className="shadow-glass-elevated"  // Stronger glass shadow

// Focus ring
className="focus:ring-2 focus:ring-brand-copper"
```

---

## Accessibility

All components respect `prefers-reduced-motion`. To test:

1. Open browser DevTools
2. Go to Rendering tab
3. Check "Emulate CSS media feature prefers-reduced-motion"

Keyboard navigation:

- `Tab` to navigate interactive elements
- `Enter/Space` to activate buttons
- `Escape` to close modals/dropdowns
- Arrow keys for menus/tabs

---

## Troubleshooting

### Build Fails with Type Errors

```bash
npm run typecheck
```

Fix any TypeScript errors before building.

### Styles Not Loading

Ensure `globals.css` is imported in `main.tsx`:

```tsx
import './styles/globals.css'
```

### Animations Not Working

Check if reduced motion is enabled in your OS or browser. Animations are disabled when `prefers-reduced-motion: reduce` is set.

### HMR Not Updating

Try restarting the dev server:

```bash
# Stop server (Ctrl+C)
npm run dev
```

---

## Next Steps

1. Explore the Style Guide page to see all available components
2. Review component props in [contracts/components-api.md](./contracts/components-api.md)
3. Check [data-model.md](./data-model.md) for TypeScript interfaces
4. Read the constitution at `.specify/memory/constitution.md` for coding standards
