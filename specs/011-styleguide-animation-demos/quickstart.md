# Quickstart: Styleguide Animation Demos

**Feature**: 011-styleguide-animation-demos
**Date**: 2025-12-17

## Overview

This feature adds AreaChart examples and animation effect demonstrations to the StyleGuidePage and DashboardPage. No new components are created - only existing pages are modified.

## Files to Modify

| File | Changes |
|------|---------|
| `src/pages/StyleGuidePage.tsx` | Add AreaChart, expand animation grid, add 9 demo cards |
| `src/pages/DashboardPage.tsx` | Add AreaChart to charts row |

## Implementation Steps

### Step 1: StyleGuidePage Imports

Add to existing imports:

```tsx
// Add AreaChart to chart imports (line ~25)
import { BarChart, LineChart, DonutChart, GaugeChart, PieChart, AreaChart } from '@/components/charts'

// Add ScaleIn, SlideIn to animation imports (line ~13-24)
import {
  FadeIn,
  ScrollReveal,
  StaggerChildren,
  StaggerItem,
  TextReveal,
  GradientBorder,
  MagneticButton,
  Marquee,
  ParallaxLayer,
  ScrollCenterReveal,
  ScaleIn,
  SlideIn,
} from '@/components/animations'
```

### Step 2: Add AreaChart Sample Data

Add after `horizontalBarData` (around line 118):

```tsx
const areaChartData = [
  { label: 'Mon', value: 120 },
  { label: 'Tue', value: 145 },
  { label: 'Wed', value: 132 },
  { label: 'Thu', value: 178 },
  { label: 'Fri', value: 165 },
  { label: 'Sat', value: 198 },
  { label: 'Sun', value: 210 },
]
```

### Step 3: Add AreaChart to Charts Section

Insert after Gauge Chart card (around line 1212):

```tsx
{/* Area Chart */}
<FadeIn delay={0.35}>
  <div className={sectionCard}>
    <div className="border-b border-white/10 p-4">
      <h4 className="font-semibold">Weekly Activity</h4>
      <p className="text-sm text-fg-subtle">Session duration trend</p>
    </div>
    <div className="p-4">
      <AreaChart
        data={areaChartData}
        height={200}
        gradientColor="#694425"
        showDots
      />
    </div>
  </div>
</FadeIn>
```

### Step 4: Update Animation Components Grid

Change grid classes and add components (around line 1484):

```tsx
<StaggerChildren className="mb-12 grid grid-cols-2 gap-4 md:grid-cols-4 lg:grid-cols-5">
  {[
    'FadeIn',
    'ScrollReveal',
    'StaggerChildren',
    'TextReveal',
    'Marquee',
    'MagneticButton',
    'GradientBorder',
    'ParallaxLayer',
    'ScaleIn',
    'SlideIn',
  ].map((name) => (
    <StaggerItem key={name}>
      <div className="rounded-lg border border-white/10 bg-white/5 p-4 text-center">
        <code className="text-sm text-brand-copper-light">&lt;{name}&gt;</code>
      </div>
    </StaggerItem>
  ))}
</StaggerChildren>
```

### Step 5: Add Animation Effect Demos

Insert in the Continuous Animation Effects section (around line 1526):

```tsx
{/* Animation Component Demos */}
<ParallaxLayer speed={STYLEGUIDE_PARALLAX_SPEED}>
  <ScrollCenterReveal>
    <div className="mt-8 grid grid-cols-2 gap-6 md:grid-cols-3">
      {/* FadeIn Demo */}
      <div className={card}>
        <div className="mb-4 flex justify-center">
          <FadeIn>
            <div className="flex items-center gap-2 text-lg font-semibold">
              <span>✨</span>
              <span>Welcome</span>
            </div>
          </FadeIn>
        </div>
        <p className="text-center text-sm text-fg-subtle">FadeIn</p>
      </div>

      {/* ScrollReveal Demo */}
      <div className={card}>
        <div className="mb-4 flex justify-center">
          <ScrollReveal>
            <div className="rounded-lg bg-brand-copper/20 px-4 py-2 text-sm">
              Feature Highlight
            </div>
          </ScrollReveal>
        </div>
        <p className="text-center text-sm text-fg-subtle">ScrollReveal</p>
      </div>

      {/* StaggerChildren Demo */}
      <div className={card}>
        <div className="mb-4 flex justify-center">
          <StaggerChildren className="flex gap-2">
            {[1, 2, 3, 4].map((i) => (
              <StaggerItem key={i}>
                <div className="h-8 w-8 rounded bg-brand-copper" />
              </StaggerItem>
            ))}
          </StaggerChildren>
        </div>
        <p className="text-center text-sm text-fg-subtle">StaggerChildren</p>
      </div>

      {/* TextReveal Demo */}
      <div className={card}>
        <div className="mb-4 flex justify-center">
          <TextReveal>
            <span className="text-xl font-bold">Innovation</span>
          </TextReveal>
        </div>
        <p className="text-center text-sm text-fg-subtle">TextReveal</p>
      </div>

      {/* MagneticButton Demo */}
      <div className={card}>
        <div className="mb-4 flex justify-center">
          <MagneticButton>
            <Button size="sm">Get Started</Button>
          </MagneticButton>
        </div>
        <p className="text-center text-sm text-fg-subtle">MagneticButton</p>
      </div>

      {/* GradientBorder Demo */}
      <div className={card}>
        <div className="mb-4 flex justify-center">
          <GradientBorder>
            <div className="rounded-lg bg-bg px-4 py-2 text-sm">
              Premium
            </div>
          </GradientBorder>
        </div>
        <p className="text-center text-sm text-fg-subtle">GradientBorder</p>
      </div>

      {/* ParallaxLayer Demo */}
      <div className={card}>
        <div className="mb-4 flex h-16 justify-center">
          <ParallaxLayer speed={0.1}>
            <div className="flex gap-2">
              <div className="h-8 w-8 rounded-full bg-brand-navy" />
              <div className="h-6 w-6 rounded-full bg-brand-copper" />
            </div>
          </ParallaxLayer>
        </div>
        <p className="text-center text-sm text-fg-subtle">ParallaxLayer</p>
      </div>

      {/* ScaleIn Demo */}
      <div className={card}>
        <div className="mb-4 flex justify-center">
          <ScaleIn>
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-success/20">
              <span>⭐</span>
            </div>
          </ScaleIn>
        </div>
        <p className="text-center text-sm text-fg-subtle">ScaleIn</p>
      </div>

      {/* SlideIn Demo */}
      <div className={card}>
        <div className="mb-4 flex justify-center overflow-hidden">
          <SlideIn direction="right">
            <div className="rounded-lg bg-info/20 px-3 py-1 text-sm">
              Notification
            </div>
          </SlideIn>
        </div>
        <p className="text-center text-sm text-fg-subtle">SlideIn</p>
      </div>
    </div>
  </ScrollCenterReveal>
</ParallaxLayer>
```

### Step 6: DashboardPage Changes

Add to imports:

```tsx
import { BarChart, LineChart, DonutChart, GaugeChart, AreaChart } from '@/components/charts'
```

Add sample data:

```tsx
const pageViewsData = [
  { label: 'Mon', value: 2100 },
  { label: 'Tue', value: 2450 },
  { label: 'Wed', value: 2200 },
  { label: 'Thu', value: 2800 },
  { label: 'Fri', value: 2650 },
  { label: 'Sat', value: 1900 },
  { label: 'Sun', value: 1750 },
]
```

Add AreaChart card in charts row (after User Growth chart):

```tsx
{/* Page Views Chart */}
<FadeIn delay={0.15}>
  <Card>
    <CardHeader
      title="Page Views"
      action={
        <Badge variant="soft" color="warning">
          Daily
        </Badge>
      }
    />
    <CardBody>
      <AreaChart data={pageViewsData} height={220} showDots />
    </CardBody>
  </Card>
</FadeIn>
```

## Verification Checklist

- [ ] AreaChart appears in StyleGuidePage charts section
- [ ] AreaChart appears in DashboardPage charts row
- [ ] Animation grid shows 10 components in 5×2 layout on desktop
- [ ] All 9 animation demos render correctly
- [ ] `npm run typecheck` passes
- [ ] `npm run lint` passes
- [ ] Animations respect prefers-reduced-motion
- [ ] Both dark and light themes work correctly
