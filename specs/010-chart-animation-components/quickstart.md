# Quickstart: Chart and Animation Components

**Feature**: 010-chart-animation-components
**Date**: 2025-12-16

## Installation

Components will be available after implementation. Import from the respective directories:

```typescript
// Charts
import { AreaChart } from '@/components/charts'

// Animations
import { ScaleIn, SlideIn } from '@/components/animations'
```

## AreaChart Usage

### Basic Area Chart

```tsx
import { AreaChart } from '@/components/charts'

const data = [
  { month: 'Jan', revenue: 4000 },
  { month: 'Feb', revenue: 3000 },
  { month: 'Mar', revenue: 5000 },
  { month: 'Apr', revenue: 4500 },
  { month: 'May', revenue: 6000 },
]

function RevenueChart() {
  return (
    <AreaChart
      data={data}
      xKey="month"
      yKey="revenue"
      aria-label="Monthly revenue trends"
    />
  )
}
```

### Stacked Area Chart

```tsx
import { AreaChart } from '@/components/charts'

const trafficData = [
  { month: 'Jan', organic: 1000, paid: 500, referral: 300 },
  { month: 'Feb', organic: 1200, paid: 600, referral: 400 },
  { month: 'Mar', organic: 1100, paid: 700, referral: 350 },
]

function TrafficChart() {
  return (
    <AreaChart
      data={trafficData}
      xKey="month"
      areas={['organic', 'paid', 'referral']}
      stacked
      aria-label="Traffic sources by month"
    />
  )
}
```

### Custom Curve Types

```tsx
// Stepped chart for discrete data
<AreaChart
  data={data}
  xKey="month"
  yKey="count"
  curve="step"
/>

// Linear connections
<AreaChart
  data={data}
  xKey="month"
  yKey="value"
  curve="linear"
/>
```

### Custom Gradient Colors

```tsx
<AreaChart
  data={data}
  xKey="month"
  yKey="revenue"
  gradientFrom="var(--chart-2)"
  gradientTo="transparent"
/>
```

## ScaleIn Usage

### Basic Scale Animation

```tsx
import { ScaleIn } from '@/components/animations'
import { Card } from '@/components/ui'

function AnimatedCard() {
  return (
    <ScaleIn>
      <Card>
        <h3>Feature Card</h3>
        <p>This card scales in smoothly</p>
      </Card>
    </ScaleIn>
  )
}
```

### Scale Down Effect

```tsx
<ScaleIn direction="down">
  <Modal>
    <ModalContent />
  </Modal>
</ScaleIn>
```

### Custom Scale and Timing

```tsx
<ScaleIn
  initialScale={0.8}
  duration={0.4}
  delay={0.2}
>
  <Content />
</ScaleIn>
```

### Scale Without Fade

```tsx
<ScaleIn fadeIn={false}>
  <Content />
</ScaleIn>
```

## SlideIn Usage

### Basic Slide Animation

```tsx
import { SlideIn } from '@/components/animations'

function SlidingContent() {
  return (
    <SlideIn>
      <div>Slides in from the left</div>
    </SlideIn>
  )
}
```

### Different Directions

```tsx
// Slide from right
<SlideIn direction="right">
  <Sidebar />
</SlideIn>

// Slide from top
<SlideIn direction="up">
  <Notification />
</SlideIn>

// Slide from bottom
<SlideIn direction="down">
  <BottomSheet />
</SlideIn>
```

### Custom Distance and Timing

```tsx
<SlideIn
  direction="left"
  distance={40}
  duration={0.3}
  delay={0.1}
>
  <Content />
</SlideIn>
```

## Combining Animations

### Staggered List with SlideIn

```tsx
import { SlideIn } from '@/components/animations'

function AnimatedList({ items }) {
  return (
    <ul>
      {items.map((item, index) => (
        <SlideIn key={item.id} delay={index * 0.1}>
          <li>{item.name}</li>
        </SlideIn>
      ))}
    </ul>
  )
}
```

### Chart with Scale Animation

```tsx
import { ScaleIn } from '@/components/animations'
import { AreaChart } from '@/components/charts'

function AnimatedChart({ data }) {
  return (
    <ScaleIn triggerOnce>
      <AreaChart data={data} xKey="month" yKey="value" />
    </ScaleIn>
  )
}
```

## Accessibility Notes

All components automatically respect `prefers-reduced-motion`:

```tsx
// When reduced motion is preferred:
// - AreaChart renders without pathLength animation
// - ScaleIn renders children immediately at full scale
// - SlideIn renders children immediately at final position
```

Manual accessibility labels:

```tsx
<AreaChart
  data={data}
  xKey="month"
  yKey="revenue"
  aria-label="Monthly revenue chart showing upward trend"
/>
```

## Common Patterns

### Dashboard Card with Animation

```tsx
function DashboardMetric({ title, data }) {
  return (
    <ScaleIn triggerOnce>
      <Card className="p-4">
        <h3 className="text-lg font-medium">{title}</h3>
        <AreaChart
          data={data}
          xKey="date"
          yKey="value"
          height={200}
          className="mt-4"
        />
      </Card>
    </ScaleIn>
  )
}
```

### Notification with Slide

```tsx
function Toast({ message, onClose }) {
  return (
    <SlideIn direction="right" distance={300}>
      <div className="toast">
        {message}
        <button onClick={onClose}>Close</button>
      </div>
    </SlideIn>
  )
}
```
