/**
 * Landing Page - Demonstrates Phase 5 & 7 components
 * Per Constitution Principle II: Animation Standards
 */

import { Link } from 'react-router-dom'

import {
  FadeIn,
  StaggerChildren,
  StaggerItem,
  ScrollReveal,
  TextReveal,
  Marquee,
  MagneticButton,
  GradientBorder,
} from '@/components/animations'
import { BarChart, LineChart, DonutChart, GaugeChart } from '@/components/charts'
import { PageBackground } from '@/components/layout'
import { ThemeToggle, StatCard } from '@/components/ui'
import { cn } from '@/lib/utils'

import type { JSX } from 'react'

const card = 'rounded-2xl border border-border/10 bg-overlay/[0.04] backdrop-blur-md shadow-glass'

const features = [
  {
    title: 'Strict TypeScript',
    description: 'Full type safety with noUncheckedIndexedAccess and strict mode enabled.',
  },
  {
    title: 'Motion Ready',
    description: 'Framer Motion presets with reduced-motion support baked in.',
  },
  {
    title: 'Theme Aware',
    description: 'Dark/light toggle with system preference detection and persistence.',
  },
]

const techStack = [
  'React 19',
  'TypeScript',
  'Vite',
  'Tailwind CSS',
  'Framer Motion',
  'Lucide Icons',
]

// Sample chart data
const barChartData = [
  { label: 'Jan', value: 65 },
  { label: 'Feb', value: 85 },
  { label: 'Mar', value: 45 },
  { label: 'Apr', value: 95 },
  { label: 'May', value: 75 },
]

const lineChartData = [
  { label: 'Mon', value: 30 },
  { label: 'Tue', value: 45 },
  { label: 'Wed', value: 35 },
  { label: 'Thu', value: 60 },
  { label: 'Fri', value: 55 },
  { label: 'Sat', value: 80 },
  { label: 'Sun', value: 70 },
]

const donutChartData = [
  { label: 'Desktop', value: 45 },
  { label: 'Mobile', value: 35 },
  { label: 'Tablet', value: 20 },
]

export default function Landing(): JSX.Element {
  return (
    <>
      {/* T012: PageBackground for themed static gradient */}
      <PageBackground />

      <div
        className={cn('relative z-10 min-h-screen px-6 py-10 text-fg')}
      >
        {/* Header with FadeIn */}
        <FadeIn direction="down" delay={0.1}>
          <header className="mx-auto mb-10 max-w-5xl">
            <nav
              className="flex items-center justify-between"
              aria-label="Main navigation"
            >
              <div>
                <p className="text-sm font-semibold text-brand-copper-light">Zerø Effort</p>
                <h1 className="gradient-text font-display text-4xl font-extrabold">
                  Inspired Designs
                </h1>
              </div>
              <div className="flex items-center gap-4">
                <Link
                  to="/style-guide"
                  className="text-sm font-medium text-fg-muted transition-colors hover:text-fg"
                >
                  Style Guide
                </Link>
                <Link
                  to="/dashboard"
                  className="text-sm font-medium text-fg-muted transition-colors hover:text-fg"
                >
                  Dashboard
                </Link>
                <ThemeToggle size="lg" />
              </div>
            </nav>
          </header>
        </FadeIn>

        <main className="mx-auto max-w-5xl space-y-16">
          {/* Hero Section with TextReveal */}
          <section className={cn(card, 'p-10 text-center')}>
            <FadeIn delay={0.2}>
              <p className="mb-4 text-sm uppercase tracking-[0.2em] text-brand-copper-light">
                Zerø Effort Presents
              </p>
            </FadeIn>

            <TextReveal className="gradient-text mb-4 font-display text-5xl font-bold" delay={0.3}>
              Copper Cooper
            </TextReveal>

            <FadeIn delay={0.5}>
              <p className="mx-auto max-w-2xl text-lg text-fg-muted">
                A strict TypeScript Vite starter styled with the Copper Cooper system - smooth motion,
                glassmorphism, and ready-to-ship defaults.
              </p>
            </FadeIn>

            <FadeIn delay={0.6}>
              <div className="mt-8 flex flex-wrap justify-center gap-4">
                <MagneticButton strength={0.3}>
                  <Link
                    to="/style-guide"
                    className="inline-block rounded-xl bg-gradient-to-r from-brand-copper to-brand-copper-dark px-6 py-3 font-semibold text-white"
                  >
                    Get Started
                  </Link>
                </MagneticButton>

                <GradientBorder
                  borderWidth={1}
                  className="rounded-xl"
                  colors={['#694425', '#C9A07D', '#694425']}
                >
                  <Link
                    to="/style-guide"
                    className="inline-block rounded-xl bg-brand-slate px-6 py-3 font-semibold text-white"
                  >
                    View Docs
                  </Link>
                </GradientBorder>
              </div>
            </FadeIn>
          </section>

          {/* Features with StaggerChildren */}
          <ScrollReveal>
            <section>
              <FadeIn>
                <h2 className="mb-8 text-center font-display text-2xl font-bold">Features</h2>
              </FadeIn>

              <StaggerChildren className="grid grid-cols-1 gap-6 md:grid-cols-3">
                {features.map((feature) => (
                  <StaggerItem key={feature.title}>
                    <div className={cn(card, 'h-full p-6')}>
                      <p className="mb-2 text-sm font-semibold text-brand-copper-light">
                        {feature.title}
                      </p>
                      <p className="text-fg-muted">{feature.description}</p>
                    </div>
                  </StaggerItem>
                ))}
              </StaggerChildren>
            </section>
          </ScrollReveal>

          {/* Data Visualization - Phase 7 Charts */}
          <ScrollReveal>
            <section>
              <FadeIn>
                <h2 className="mb-2 text-center font-display text-2xl font-bold">
                  Data Visualization
                </h2>
                <p className="mb-8 text-center text-fg-subtle">
                  6 animated chart components with scroll-triggered reveals
                </p>
              </FadeIn>

              {/* StatCards Row */}
              <div className="mb-8 grid grid-cols-1 gap-4 md:grid-cols-3">
                <FadeIn delay={0.1}>
                  <StatCard
                    title="Total Revenue"
                    value="$48,250"
                    trend={{ value: 12.5, direction: 'up' }}
                    sparklineData={[30, 45, 35, 50, 40, 60, 55]}
                    variant="default"
                  />
                </FadeIn>
                <FadeIn delay={0.2}>
                  <StatCard
                    title="Active Users"
                    value="2,847"
                    trend={{ value: 8.2, direction: 'up' }}
                    sparklineData={[20, 35, 45, 40, 55, 50, 65]}
                    variant="default"
                  />
                </FadeIn>
                <FadeIn delay={0.3}>
                  <StatCard
                    title="Bounce Rate"
                    value="24.5%"
                    trend={{ value: 3.1, direction: 'down' }}
                    sparklineData={[40, 35, 45, 30, 35, 25, 28]}
                    variant="default"
                  />
                </FadeIn>
              </div>

              {/* Charts Grid */}
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                {/* Bar Chart */}
                <FadeIn delay={0.2}>
                  <div className={cn(card, 'min-h-[280px] p-6')}>
                    <h3 className="mb-4 text-sm font-semibold text-brand-copper-light">
                      Monthly Sales
                    </h3>
                    <BarChart data={barChartData} height={200} showValues />
                  </div>
                </FadeIn>

                {/* Line Chart */}
                <FadeIn delay={0.3}>
                  <div className={cn(card, 'min-h-[280px] p-6')}>
                    <h3 className="mb-4 text-sm font-semibold text-brand-copper-light">
                      Weekly Traffic
                    </h3>
                    <LineChart data={lineChartData} height={200} showArea showDots />
                  </div>
                </FadeIn>

                {/* Donut Chart */}
                <FadeIn delay={0.4}>
                  <div className={cn(card, 'flex min-h-[280px] flex-col items-center p-6')}>
                    <h3 className="mb-4 text-sm font-semibold text-brand-copper-light">
                      Device Breakdown
                    </h3>
                    <DonutChart data={donutChartData} size={180} showLabels>
                      <div className="text-center">
                        <span className="block text-2xl font-bold">100%</span>
                        <span className="text-xs text-fg-muted">Total</span>
                      </div>
                    </DonutChart>
                  </div>
                </FadeIn>

                {/* Gauge Chart */}
                <FadeIn delay={0.5}>
                  <div className={cn(card, 'flex min-h-[280px] flex-col items-center p-6')}>
                    <h3 className="mb-4 text-sm font-semibold text-brand-copper-light">
                      Performance Score
                    </h3>
                    <GaugeChart
                      value={78}
                      max={100}
                      size={180}
                      label="Score"
                      color="var(--chart-1)"
                    />
                  </div>
                </FadeIn>
              </div>
            </section>
          </ScrollReveal>

          {/* Tech Stack Marquee */}
          <ScrollReveal>
            <section>
              <FadeIn>
                <h2 className="mb-6 text-center font-display text-2xl font-bold">Tech Stack</h2>
              </FadeIn>

              <Marquee speed={30} pauseOnHover className="py-4">
                {techStack.map((tech) => (
                  <span
                    key={tech}
                    className="mx-8 rounded-full border border-border/10 bg-overlay/5 px-4 py-2 text-sm font-medium"
                  >
                    {tech}
                  </span>
                ))}
              </Marquee>
            </section>
          </ScrollReveal>

          {/* Animation Showcase */}
          <ScrollReveal>
            <section className={cn(card, 'p-8')}>
              <FadeIn>
                <h2 className="mb-6 text-center font-display text-2xl font-bold">
                  Animation Components
                </h2>
                <p className="mb-8 text-center text-fg-muted">
                  8 reusable animation wrappers with reduced-motion support
                </p>
              </FadeIn>

              <StaggerChildren className="grid grid-cols-2 gap-4 md:grid-cols-4">
                {[
                  'FadeIn',
                  'ScrollReveal',
                  'StaggerChildren',
                  'TextReveal',
                  'Marquee',
                  'MagneticButton',
                  'GradientBorder',
                  'ParallaxLayer',
                ].map((name) => (
                  <StaggerItem key={name}>
                    <div className="rounded-lg border border-border/10 bg-overlay/5 p-4 text-center">
                      <code className="text-sm text-brand-copper-light">&lt;{name}&gt;</code>
                    </div>
                  </StaggerItem>
                ))}
              </StaggerChildren>
            </section>
          </ScrollReveal>
        </main>

        <FadeIn delay={0.2}>
          <footer className="mx-auto mt-12 flex max-w-5xl justify-between text-sm text-fg-subtle">
            <span>© 2025 Zerø Effort</span>
            <span>Inspired Designs</span>
          </footer>
        </FadeIn>
      </div>
    </>
  )
}
