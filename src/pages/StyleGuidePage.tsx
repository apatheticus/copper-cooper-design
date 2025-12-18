/**
 * StyleGuidePage - Comprehensive design system showcase
 * Per Constitution Principle I: Design System Fidelity
 *
 * Showcases all design tokens, components, charts, and animations
 * following the Copper Cooper v5 reference style guide.
 */

import { AnimatePresence, motion } from 'framer-motion'
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'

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
  ScaleIn,
  SlideIn,
  ScrollCenterReveal,
} from '@/components/animations'
import { BarChart, LineChart, DonutChart, GaugeChart, PieChart, AreaChart } from '@/components/charts'
import {
  Container,
  Navbar,
  NavbarBrand,
  NavbarNav,
  NavbarLink,
  NavbarActions,
  PageBackground,
} from '@/components/layout'
import {
  Badge,
  Button,
  Card,
  CardHeader,
  CardBody,
  CardFooter,
  Alert,
  Avatar,
  AvatarGroup,
  Input,
  Select,
  Textarea,
  Checkbox,
  Radio,
  Toggle,
  Progress,
  Spinner,
  Skeleton,
  Modal,
  ModalHeader,
  ModalBody,
  ModalFooter,
  Tabs,
  TabList,
  Tab,
  TabPanel,
  Tooltip,
  StatCard,
  ThemeToggle,
  Dropdown,
  DropdownTrigger,
  DropdownMenu,
  DropdownItem,
  DropdownSeparator,
  Table,
  TableHeader,
  TableBody,
  TableRow,
  TableHead,
  TableCell,
  Toast,
  ToastContainer,
} from '@/components/ui'
import { cn } from '@/lib/utils'

import type { JSX } from 'react'

// Sample chart data
const barChartData = [
  { label: 'Jan', value: 45 },
  { label: 'Feb', value: 62 },
  { label: 'Mar', value: 38 },
  { label: 'Apr', value: 74 },
  { label: 'May', value: 58 },
  { label: 'Jun', value: 89 },
]

const lineChartData = [
  { label: 'W1', value: 120 },
  { label: 'W2', value: 145 },
  { label: 'W3', value: 132 },
  { label: 'W4', value: 178 },
  { label: 'W5', value: 165 },
  { label: 'W6', value: 198 },
  { label: 'W7', value: 210 },
  { label: 'W8', value: 245 },
]

const donutChartData = [
  { label: 'Direct', value: 35 },
  { label: 'Organic', value: 28 },
  { label: 'Referral', value: 18 },
  { label: 'Social', value: 12 },
  { label: 'Email', value: 7 },
]

const horizontalBarData = [
  { label: 'North', value: 120 },
  { label: 'South', value: 95 },
  { label: 'East', value: 145 },
  { label: 'West', value: 80 },
  { label: 'Central', value: 110 },
]

const areaChartData = [
  { label: 'Mon', value: 120 },
  { label: 'Tue', value: 180 },
  { label: 'Wed', value: 150 },
  { label: 'Thu', value: 220 },
  { label: 'Fri', value: 190 },
  { label: 'Sat', value: 140 },
  { label: 'Sun', value: 160 },
]

// Brand colors data
const brandColors = [
  { name: 'Copper', hex: '#694425', className: 'bg-brand-copper' },
  { name: 'Copper Light', hex: '#8B5A2B', className: 'bg-brand-copper-light' },
  { name: 'Copper Dark', hex: '#4A2F1A', className: 'bg-brand-copper-dark' },
  { name: 'Navy', hex: '#263643', className: 'bg-brand-navy' },
  { name: 'Navy Light', hex: '#314A5C', className: 'bg-brand-navy-light' },
  { name: 'Slate', hex: '#1D2429', className: 'bg-brand-slate' },
]

// Extended palette - Slate scale
const slateScale = [
  { name: '50', hex: '#F4F5F7', className: 'bg-slate-50', textDark: true },
  { name: '100', hex: '#E8EBEE', className: 'bg-slate-100', textDark: true },
  { name: '200', hex: '#C4CDD4', className: 'bg-slate-200', textDark: true },
  { name: '300', hex: '#99A8B6', className: 'bg-slate-300', textDark: true },
  { name: '400', hex: '#6B8A9A', className: 'bg-slate-400', textDark: false },
  { name: '500', hex: '#4A6B7C', className: 'bg-slate-500', textDark: false },
  { name: '600', hex: '#385971', className: 'bg-slate-600', textDark: false },
  { name: '700', hex: '#314A5C', className: 'bg-slate-700', textDark: false },
  { name: '800', hex: '#263643', className: 'bg-slate-800', textDark: false },
  { name: '900', hex: '#1D2429', className: 'bg-slate-900', textDark: false },
]

// Extended palette - Warm scale
const warmScale = [
  { name: '50', hex: '#FBF8F4', className: 'bg-warm-50', textDark: true },
  { name: '100', hex: '#F5EDE1', className: 'bg-warm-100', textDark: true },
  { name: '200', hex: '#E8D6BE', className: 'bg-warm-200', textDark: true },
  { name: '300', hex: '#D9BB9B', className: 'bg-warm-300', textDark: true },
  { name: '400', hex: '#C9A07D', className: 'bg-warm-400', textDark: true },
  { name: '500', hex: '#B8855F', className: 'bg-warm-500', textDark: false },
  { name: '600', hex: '#A67341', className: 'bg-warm-600', textDark: false },
  { name: '700', hex: '#8B5A2B', className: 'bg-warm-700', textDark: false },
  { name: '800', hex: '#694425', className: 'bg-warm-800', textDark: false },
  { name: '900', hex: '#3D2817', className: 'bg-warm-900', textDark: false },
]

// Chart colors
const chartColors = [
  { name: 'Chart 1', hex: '#694425', className: 'bg-chart-1' },
  { name: 'Chart 2', hex: '#263643', className: 'bg-chart-2' },
  { name: 'Chart 3', hex: '#8B5A2B', className: 'bg-chart-3' },
  { name: 'Chart 4', hex: '#314A5C', className: 'bg-chart-4' },
  { name: 'Chart 5', hex: '#C9A07D', className: 'bg-chart-5' },
  { name: 'Chart 6', hex: '#6B8A9A', className: 'bg-chart-6' },
  { name: 'Chart 7', hex: '#A67341', className: 'bg-chart-7' },
  { name: 'Chart 8', hex: '#4A6B7C', className: 'bg-chart-8' },
]

// Card styling
const card = 'rounded-2xl border border-border/10 bg-overlay/[0.04] backdrop-blur-md shadow-glass p-6'
const sectionCard =
  'rounded-2xl border border-border/10 bg-overlay/[0.04] backdrop-blur-md shadow-glass'

// StyleGuide motion tuning (keep subtle to avoid disorientation)
const STYLEGUIDE_PARALLAX_SPEED = 0.08

/**
 * StyleGuidePage - Complete design system documentation
 */
export function StyleGuidePage(): JSX.Element {
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [selectedTab, setSelectedTab] = useState('tab1')
  const [toggleChecked, setToggleChecked] = useState(false)
  const [showToast, setShowToast] = useState(false)

  // Animation demo phase for entrance animations (FR-025, FR-026)
  const [animationPhase, setAnimationPhase] = useState<'forward' | 'reverse'>('forward')

  // Timer for alternating animation cycle (FR-028: 4s intervals)
  useEffect(() => {
    const timer = setInterval(() => {
      setAnimationPhase((prev) => (prev === 'forward' ? 'reverse' : 'forward'))
    }, 4000)
    return () => clearInterval(timer)
  }, [])

  return (
    <>
      {/* T013: PageBackground for themed static gradient */}
      <PageBackground />

      <div
        className={cn('relative z-10 min-h-screen text-fg')}
      >
        {/* Skip Link for Accessibility */}
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-brand-copper focus:px-4 focus:py-2 focus:text-white focus:outline-none focus:ring-2 focus:ring-brand-copper-light"
        >
          Skip to main content
        </a>

        {/* Navigation */}
        <Navbar>
          <NavbarBrand>Inspired Designs - Zerø Effort</NavbarBrand>
          <NavbarNav>
            <NavbarLink href="#overview">Overview</NavbarLink>
            <NavbarLink href="#colors">Colors</NavbarLink>
            <NavbarLink href="#typography">Typography</NavbarLink>
            <NavbarLink href="#components">Components</NavbarLink>
            <NavbarLink href="#charts">Charts</NavbarLink>
            <NavbarLink href="#animations">Animations</NavbarLink>
          </NavbarNav>
          <NavbarActions>
            <ThemeToggle />
          </NavbarActions>
        </Navbar>

        {/* Hero Section */}
        <section id="main-content" className="flex min-h-[80vh] items-center pt-20">
          <Container className="text-center">
            <FadeIn delay={0.1}>
              <p className="mb-4 text-sm uppercase tracking-[0.2em] text-brand-copper-light">
                Zerø Effort Presents
              </p>
            </FadeIn>

            <TextReveal className="gradient-text mb-6 w-full justify-center font-display text-5xl font-bold md:text-7xl">
              Copper Cooper
            </TextReveal>

            <FadeIn delay={0.4}>
              <p className="mx-auto mb-8 max-w-2xl text-lg text-fg-muted md:text-xl">
                A comprehensive, state-of-the-art design system featuring interactive charts,
                skeleton loading, gradient borders, morphing animations, and liquid glass
                aesthetics.
              </p>
            </FadeIn>

            <FadeIn delay={0.6}>
              <div className="flex flex-wrap justify-center gap-4">
                <MagneticButton strength={0.3}>
                  <a
                    href="#components"
                    className="inline-block rounded-xl bg-gradient-to-r from-brand-copper to-brand-copper-dark px-6 py-3 font-semibold text-white"
                  >
                    Explore Components
                  </a>
                </MagneticButton>
                <GradientBorder borderWidth={1} className="rounded-xl">
                  <Link
                    to="/"
                    className="inline-block rounded-xl bg-brand-slate px-6 py-3 font-semibold text-white"
                  >
                    View Landing Page
                  </Link>
                </GradientBorder>
                <GradientBorder
                  borderWidth={1}
                  colors={['#263643', '#314A5C', '#263643']}
                  className="rounded-xl"
                >
                  <Link
                    to="/dashboard"
                    className="inline-block rounded-xl bg-brand-navy px-6 py-3 font-semibold text-white"
                  >
                    View Example App
                  </Link>
                </GradientBorder>
              </div>
            </FadeIn>
          </Container>
        </section>

        {/* What's New Section */}
        <ScrollReveal>
          <section id="overview" className="py-20">
            <Container>
              <div className="mb-12 text-center">
                <p className="mb-2 text-sm uppercase tracking-[0.2em] text-brand-copper-light">
                  New version 5.0
                </p>
                <h2 className="mb-4 font-display text-3xl font-bold">What's New</h2>
                <p className="mx-auto max-w-2xl text-lg text-fg-subtle">
                  The latest Copper Cooper design system delivers components for data visualization, enhanced
                  loading states, and eye-catching animations.
                </p>
              </div>

              <StaggerChildren className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {[
                  {
                    icon: '📊',
                    title: 'Interactive Charts',
                    desc: 'Bar, line, pie, donut, and gauge charts with smooth animations.',
                    link: '#charts',
                  },
                  {
                    icon: '⏳',
                    title: 'Skeleton Loading',
                    desc: 'Elegant skeleton loaders for text, avatars, cards with shimmer.',
                    link: '#loading',
                  },
                  {
                    icon: '🎨',
                    title: 'Gradient Borders',
                    desc: 'Static and animated gradient borders for cards and containers.',
                    link: '#borders',
                  },
                  {
                    icon: '🔄',
                    title: 'Enhanced Progress',
                    desc: 'Indeterminate progress bars and circular progress indicators.',
                    link: '#loading',
                  },
                  {
                    icon: '💫',
                    title: 'Morph Animations',
                    desc: 'Organic blob morphing and shimmer text effects.',
                    link: '#animations',
                  },
                  {
                    icon: '🖥️',
                    title: 'Full Component Set',
                    desc: 'Buttons, cards, forms, modals, and more ready to use.',
                    link: '#components',
                  },
                ].map((item) => (
                  <StaggerItem key={item.title}>
                    <div className={cn(card, 'h-full')}>
                      <div className="mb-4 text-3xl">{item.icon}</div>
                      <h3 className="mb-2 font-display text-lg font-semibold">{item.title}</h3>
                      <p className="mb-4 text-sm text-fg-subtle">{item.desc}</p>
                      <a
                        href={item.link}
                        className="text-sm text-brand-copper-light hover:underline"
                      >
                        View →
                      </a>
                    </div>
                  </StaggerItem>
                ))}
              </StaggerChildren>
            </Container>
          </section>
        </ScrollReveal>

        {/* Colors Section */}
        <ScrollReveal>
          <section id="colors" className="bg-overlay/[0.03] py-20">
            <Container>
              <div className="mb-12 text-center">
                <p className="mb-2 text-sm uppercase tracking-[0.2em] text-brand-copper-light">
                  Design Tokens
                </p>
                <h2 className="mb-4 font-display text-3xl font-bold">Color System</h2>
                <p className="mx-auto max-w-2xl text-lg text-fg-subtle">
                  A carefully crafted color palette featuring brand colors, extended scales, and
                  semantic tokens.
                </p>
              </div>

              {/* Brand Colors */}
              <h3 className="mb-4 font-display text-xl font-semibold">Brand Colors</h3>
              <div className="mb-12 grid grid-cols-3 gap-4 md:grid-cols-6">
                {brandColors.map((color) => (
                  <FadeIn key={color.name}>
                    <div className="text-center">
                      <div
                        className="mb-2 aspect-square rounded-xl"
                        style={{ backgroundColor: color.hex }}
                      />
                      <p className="text-sm font-medium">{color.name}</p>
                      <p className="text-xs text-fg-subtle">{color.hex}</p>
                    </div>
                  </FadeIn>
                ))}
              </div>

              {/* Semantic Colors */}
              <h3 className="mb-4 font-display text-xl font-semibold">Semantic Colors</h3>
              <div className="mb-12 grid grid-cols-2 gap-4 md:grid-cols-4">
                <div className="rounded-xl border border-success/20 bg-success/10 p-4">
                  <div className="mb-2 h-8 w-8 rounded-lg bg-success" />
                  <p className="text-sm font-medium text-success">Success</p>
                  <p className="text-xs text-fg-subtle">#10B981</p>
                </div>
                <div className="rounded-xl border border-warning/20 bg-warning/10 p-4">
                  <div className="mb-2 h-8 w-8 rounded-lg bg-warning" />
                  <p className="text-sm font-medium text-warning">Warning</p>
                  <p className="text-xs text-fg-subtle">#F59E0B</p>
                </div>
                <div className="rounded-xl border border-error/20 bg-error/10 p-4">
                  <div className="mb-2 h-8 w-8 rounded-lg bg-error" />
                  <p className="text-sm font-medium text-error">Error</p>
                  <p className="text-xs text-fg-subtle">#EF4444</p>
                </div>
                <div className="rounded-xl border border-info/20 bg-info/10 p-4">
                  <div className="mb-2 h-8 w-8 rounded-lg bg-info" />
                  <p className="text-sm font-medium text-info">Info</p>
                  <p className="text-xs text-fg-subtle">#3B82F6</p>
                </div>
              </div>

              {/* Extended Palette - Slate Scale */}
              <h3 className="mb-4 font-display text-xl font-semibold">Extended Palette - Slate</h3>
              <div className="mb-12 grid grid-cols-5 gap-2 md:grid-cols-10">
                {slateScale.map((color) => (
                  <FadeIn key={color.name}>
                    <div className="text-center">
                      <div className={cn('mb-1 aspect-square rounded-lg', color.className)} />
                      <p
                        className={cn(
                          'text-xs font-medium',
                          color.textDark ? 'text-slate-600' : 'text-slate-300'
                        )}
                      >
                        {color.name}
                      </p>
                    </div>
                  </FadeIn>
                ))}
              </div>

              {/* Extended Palette - Warm Scale */}
              <h3 className="mb-4 font-display text-xl font-semibold">Extended Palette - Warm</h3>
              <div className="mb-12 grid grid-cols-5 gap-2 md:grid-cols-10">
                {warmScale.map((color) => (
                  <FadeIn key={color.name}>
                    <div className="text-center">
                      <div className={cn('mb-1 aspect-square rounded-lg', color.className)} />
                      <p
                        className={cn(
                          'text-xs font-medium',
                          color.textDark ? 'text-slate-600' : 'text-slate-300'
                        )}
                      >
                        {color.name}
                      </p>
                    </div>
                  </FadeIn>
                ))}
              </div>

              {/* Chart Colors */}
              <h3 className="mb-4 font-display text-xl font-semibold">Chart Colors</h3>
              <div className="grid grid-cols-4 gap-4 md:grid-cols-8">
                {chartColors.map((color) => (
                  <FadeIn key={color.name}>
                    <div className="text-center">
                      <div
                        className="mb-2 aspect-square rounded-xl"
                        style={{ backgroundColor: color.hex }}
                      />
                      <p className="text-xs font-medium">{color.name}</p>
                      <p className="text-xs text-fg-subtle">{color.hex}</p>
                    </div>
                  </FadeIn>
                ))}
              </div>
            </Container>
          </section>
        </ScrollReveal>

        {/* Typography Section */}
        <ScrollReveal>
          <section id="typography" className="py-20">
            <Container>
              <div className="mb-12 text-center">
                <p className="mb-2 text-sm uppercase tracking-[0.2em] text-brand-copper-light">
                  Typography
                </p>
                <h2 className="mb-4 font-display text-3xl font-bold">Type System</h2>
                <p className="mx-auto max-w-2xl text-lg text-fg-subtle">
                  Three carefully selected font families for display, body, and monospace text.
                </p>
              </div>

              <div className="mb-12 grid gap-8 md:grid-cols-3">
                <ParallaxLayer speed={STYLEGUIDE_PARALLAX_SPEED}>
                  <ScrollCenterReveal>
                    <div className={card}>
                      <p className="mb-2 text-xs uppercase tracking-widest text-brand-copper-light">
                        Display
                      </p>
                      <p className="mb-2 font-display text-4xl font-bold">Syne</p>
                      <p className="text-sm text-fg-subtle">Headers, titles, and display text</p>
                    </div>
                  </ScrollCenterReveal>
                </ParallaxLayer>
                <ParallaxLayer speed={STYLEGUIDE_PARALLAX_SPEED}>
                  <ScrollCenterReveal>
                    <div className={card}>
                      <p className="mb-2 text-xs uppercase tracking-widest text-brand-copper-light">
                        Body
                      </p>
                      <p className="mb-2 font-body text-4xl font-semibold">Plus Jakarta Sans</p>
                      <p className="text-sm text-fg-subtle">Body text and UI elements</p>
                    </div>
                  </ScrollCenterReveal>
                </ParallaxLayer>
                <ParallaxLayer speed={STYLEGUIDE_PARALLAX_SPEED}>
                  <ScrollCenterReveal>
                    <div className={card}>
                      <p className="mb-2 text-xs uppercase tracking-widest text-brand-copper-light">
                        Monospace
                      </p>
                      <p className="mb-2 font-mono text-3xl font-medium">JetBrains Mono</p>
                      <p className="text-sm text-fg-subtle">Code and technical content</p>
                    </div>
                  </ScrollCenterReveal>
                </ParallaxLayer>
              </div>

              {/* Type Scale */}
              <h3 className="mb-6 font-display text-xl font-semibold">Type Scale</h3>
              <div className={card}>
                <div className="space-y-4">
                  <p className="font-display text-7xl font-bold">Display 7xl</p>
                  <p className="font-display text-6xl font-bold">Heading 6xl</p>
                  <p className="font-display text-5xl font-bold">Heading 5xl</p>
                  <p className="font-display text-4xl font-semibold">Heading 4xl</p>
                  <p className="font-display text-3xl font-semibold">Heading 3xl</p>
                  <p className="text-2xl">Text 2xl</p>
                  <p className="text-xl">Text xl</p>
                  <p className="text-lg">Text lg</p>
                  <p className="text-base">Text base</p>
                  <p className="text-sm">Text sm</p>
                  <p className="text-xs">Text xs</p>
                </div>
              </div>
            </Container>
          </section>
        </ScrollReveal>

        {/* Spacing & Layout Section */}
        <ScrollReveal>
          <section id="spacing" className="bg-overlay/[0.03] py-20">
            <Container>
              <div className="mb-12 text-center">
                <p className="mb-2 text-sm uppercase tracking-[0.2em] text-brand-copper-light">
                  Design Tokens
                </p>
                <h2 className="mb-4 font-display text-3xl font-bold">Spacing & Layout</h2>
                <p className="mx-auto max-w-2xl text-lg text-fg-subtle">
                  Consistent spacing scale, border radii, shadows, and glass effects.
                </p>
              </div>

              {/* Spacing Scale */}
              <h3 className="mb-6 font-display text-xl font-semibold">Spacing Scale</h3>
              <ParallaxLayer speed={STYLEGUIDE_PARALLAX_SPEED}>
                <ScrollCenterReveal>
                  <div className={cn(card, 'mb-12')}>
                    <div className="flex flex-wrap items-end gap-2">
                      {[1, 2, 3, 4, 5, 6, 8, 10, 12, 16].map((size) => (
                        <div key={size} className="text-center">
                          <div
                            className="rounded bg-brand-copper"
                            style={{ width: `${size * 4}px`, height: `${size * 4}px` }}
                          />
                          <p className="mt-2 text-xs text-fg-subtle">{size}</p>
                          <p className="text-xs text-fg-subtle">{size * 4}px</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </ScrollCenterReveal>
              </ParallaxLayer>

              {/* Border Radius */}
              <h3 className="mb-6 font-display text-xl font-semibold">Border Radius</h3>
              <ParallaxLayer speed={STYLEGUIDE_PARALLAX_SPEED}>
                <ScrollCenterReveal>
                  <div className={cn(card, 'mb-12')}>
                    <div className="flex flex-wrap items-center gap-6">
                      {[
                        { name: 'rounded-sm', class: 'rounded-sm' },
                        { name: 'rounded', class: 'rounded' },
                        { name: 'rounded-md', class: 'rounded-md' },
                        { name: 'rounded-lg', class: 'rounded-lg' },
                        { name: 'rounded-xl', class: 'rounded-xl' },
                        { name: 'rounded-2xl', class: 'rounded-2xl' },
                        { name: 'rounded-full', class: 'rounded-full' },
                      ].map((radius) => (
                        <div key={radius.name} className="text-center">
                          <div className={cn('h-16 w-16 bg-brand-copper', radius.class)} />
                          <p className="mt-2 text-xs text-fg-subtle">{radius.name}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </ScrollCenterReveal>
              </ParallaxLayer>

              {/* Shadows */}
              <h3 className="mb-6 font-display text-xl font-semibold">Shadows</h3>
              <ParallaxLayer speed={STYLEGUIDE_PARALLAX_SPEED}>
                <ScrollCenterReveal>
                  <div className="mb-12 grid grid-cols-2 gap-6 md:grid-cols-5">
                    {[
                      { name: 'shadow-sm', class: 'shadow-sm' },
                      { name: 'shadow', class: 'shadow' },
                      { name: 'shadow-md', class: 'shadow-md' },
                      { name: 'shadow-lg', class: 'shadow-lg' },
                      { name: 'shadow-glass', class: 'shadow-glass' },
                    ].map((shadow) => (
                      <div key={shadow.name} className="text-center">
                        <div
                          className={cn(
                            'h-24 rounded-xl border border-white/10 bg-white/5',
                            shadow.class
                          )}
                        />
                        <p className="mt-2 text-xs text-fg-subtle">{shadow.name}</p>
                      </div>
                    ))}
                  </div>
                </ScrollCenterReveal>
              </ParallaxLayer>

              {/* Glass Effects */}
              <h3 className="mb-6 font-display text-xl font-semibold">Glass Effects</h3>
              <ParallaxLayer speed={STYLEGUIDE_PARALLAX_SPEED}>
                <ScrollCenterReveal>
                  <div className="grid gap-6 md:grid-cols-3">
                    <div className="rounded-xl border border-white/10 bg-white/[0.02] p-6 backdrop-blur-sm">
                      <h4 className="mb-2 font-semibold">Light Glass</h4>
                      <p className="text-sm text-fg-subtle">bg-white/[0.02] backdrop-blur-sm</p>
                    </div>
                    <div className="rounded-xl border border-white/10 bg-white/[0.04] p-6 shadow-glass backdrop-blur-md">
                      <h4 className="mb-2 font-semibold">Standard Glass</h4>
                      <p className="text-sm text-fg-subtle">
                        bg-white/[0.04] backdrop-blur-md shadow-glass
                      </p>
                    </div>
                    <div className="rounded-xl border border-white/15 bg-white/[0.08] p-6 shadow-glass-elevated backdrop-blur-lg">
                      <h4 className="mb-2 font-semibold">Elevated Glass</h4>
                      <p className="text-sm text-fg-subtle">
                        bg-white/[0.08] backdrop-blur-lg shadow-glass-elevated
                      </p>
                    </div>
                  </div>
                </ScrollCenterReveal>
              </ParallaxLayer>
            </Container>
          </section>
        </ScrollReveal>

        {/* Components Section */}
        <ScrollReveal>
          <section id="components" className="py-20">
            <Container>
              <div className="mb-12 text-center">
                <p className="mb-2 text-sm uppercase tracking-[0.2em] text-brand-copper-light">
                  UI Library
                </p>
                <h2 className="mb-4 font-display text-3xl font-bold">Components</h2>
                <p className="mx-auto max-w-2xl text-lg text-fg-subtle">
                  A comprehensive set of reusable UI components designed for modern web
                  applications.
                </p>
              </div>

              {/* Buttons */}
              <div className="mb-12">
                <h3 className="mb-6 font-display text-xl font-semibold">Buttons</h3>
                <div className={card}>
                  <div className="mb-6 flex flex-wrap gap-4">
                    <Button>Primary</Button>
                    <Button variant="secondary">Secondary</Button>
                    <Button variant="ghost">Ghost</Button>
                    <Button variant="outline">Outline</Button>
                    <Button disabled>Disabled</Button>
                    <Button loading>Loading</Button>
                  </div>
                  <div className="mb-6 flex flex-wrap items-center gap-4">
                    <Button size="xs">Extra Small</Button>
                    <Button size="sm">Small</Button>
                    <Button size="md">Medium</Button>
                    <Button size="lg">Large</Button>
                    <Button size="xl">Extra Large</Button>
                  </div>
                  <p className="mb-3 text-sm text-fg-subtle">Ripple Effect (click to see)</p>
                  <div className="flex flex-wrap gap-4">
                    <Button enableRipple>Primary Ripple</Button>
                    <Button variant="secondary" enableRipple>
                      Secondary Ripple
                    </Button>
                    <Button variant="ghost" enableRipple>
                      Ghost Ripple
                    </Button>
                    <Button variant="outline" enableRipple>
                      Outline Ripple
                    </Button>
                  </div>
                </div>
              </div>

              {/* Badges */}
              <div className="mb-12">
                <h3 className="mb-6 font-display text-xl font-semibold">Badges</h3>
                <div className={card}>
                  <p className="mb-3 text-sm text-fg-subtle">Variants</p>
                  <div className="mb-4 flex flex-wrap gap-3">
                    <Badge variant="solid">Solid</Badge>
                    <Badge variant="soft">Soft</Badge>
                    <Badge variant="outline">Outline</Badge>
                  </div>
                  <p className="mb-3 text-sm text-fg-subtle">Brand Colors</p>
                  <div className="mb-4 flex flex-wrap gap-3">
                    <Badge variant="solid" color="copper">
                      Copper
                    </Badge>
                    <Badge variant="soft" color="copper">
                      Copper Soft
                    </Badge>
                    <Badge variant="solid" color="navy">
                      Navy
                    </Badge>
                    <Badge variant="soft" color="navy">
                      Navy Soft
                    </Badge>
                  </div>
                  <p className="mb-3 text-sm text-fg-subtle">Semantic Colors</p>
                  <div className="mb-4 flex flex-wrap gap-3">
                    <Badge variant="solid" color="success">
                      Success
                    </Badge>
                    <Badge variant="solid" color="warning">
                      Warning
                    </Badge>
                    <Badge variant="solid" color="error">
                      Error
                    </Badge>
                    <Badge variant="solid" color="info">
                      Info
                    </Badge>
                  </div>
                  <p className="mb-3 text-sm text-fg-subtle">Sizes</p>
                  <div className="flex flex-wrap items-center gap-3">
                    <Badge size="xs">Extra Small</Badge>
                    <Badge size="sm">Small</Badge>
                    <Badge size="md">Medium</Badge>
                    <Badge size="lg">Large</Badge>
                  </div>
                </div>
              </div>

              {/* Alerts */}
              <div className="mb-12">
                <h3 className="mb-6 font-display text-xl font-semibold">Alerts</h3>
                <div className="space-y-4">
                  <Alert variant="success" title="Success" dismissible onDismiss={() => {}}>
                    Your changes have been saved successfully.
                  </Alert>
                  <Alert variant="warning" title="Warning" dismissible onDismiss={() => {}}>
                    Please review the highlighted fields.
                  </Alert>
                  <Alert variant="error" title="Error" dismissible onDismiss={() => {}}>
                    Something went wrong. Please try again.
                  </Alert>
                  <Alert variant="info" title="Information" dismissible onDismiss={() => {}}>
                    Here&apos;s some helpful information for you.
                  </Alert>
                </div>
              </div>

              {/* Form Elements */}
              <div className="mb-12">
                <h3 className="mb-6 font-display text-xl font-semibold">Form Elements</h3>
                <div className={card}>
                  <div className="mb-6 grid gap-6 md:grid-cols-2">
                    <Input label="Text Input" placeholder="Enter text..." />
                    <Input label="Required Field" placeholder="Required..." required />
                    <Select
                      label="Select"
                      options={[
                        { value: '1', label: 'Option 1' },
                        { value: '2', label: 'Option 2' },
                        { value: '3', label: 'Option 3' },
                      ]}
                    />
                    <Input
                      label="Error State"
                      placeholder="Invalid input"
                      error="This field has an error."
                    />
                  </div>
                  <Textarea
                    label="Textarea"
                    placeholder="Enter your message..."
                    helperText="Brief description of your message."
                  />
                  <div className="mt-6 flex flex-wrap items-center gap-6">
                    <Checkbox label="Checkbox option" />
                    <Radio name="demo" label="Radio option 1" value="1" />
                    <Radio name="demo" label="Radio option 2" value="2" />
                    <Toggle
                      label="Toggle switch"
                      checked={toggleChecked}
                      onCheckedChange={setToggleChecked}
                    />
                  </div>
                </div>
              </div>

              {/* Cards */}
              <div className="mb-12">
                <h3 className="mb-6 font-display text-xl font-semibold">Cards</h3>
                <div className="grid gap-6 md:grid-cols-3">
                  <Card>
                    <CardHeader title="Basic Card" />
                    <CardBody>
                      <p className="text-sm text-fg-subtle">
                        A simple card with glass effect background.
                      </p>
                    </CardBody>
                  </Card>
                  <Card variant="elevated">
                    <CardHeader title="Elevated Card" />
                    <CardBody>
                      <p className="text-sm text-fg-subtle">
                        Card with elevated shadow and hover effect.
                      </p>
                    </CardBody>
                  </Card>
                  <Card variant="elevated">
                    <CardHeader title="Card with Footer" action={<Badge>New</Badge>} />
                    <CardBody>
                      <p className="text-sm text-fg-subtle">
                        Card with action badge and footer buttons.
                      </p>
                    </CardBody>
                    <CardFooter>
                      <Button size="sm">Action</Button>
                    </CardFooter>
                  </Card>
                </div>
              </div>

              {/* Avatars */}
              <div className="mb-12">
                <h3 className="mb-6 font-display text-xl font-semibold">Avatars</h3>
                <div className={card}>
                  <p className="mb-4 text-sm text-fg-subtle">Sizes</p>
                  <div className="mb-6 flex items-center gap-4">
                    <Avatar size="xs" name="XS">
                      XS
                    </Avatar>
                    <Avatar size="sm" name="SM">
                      SM
                    </Avatar>
                    <Avatar size="md" name="MD">
                      MD
                    </Avatar>
                    <Avatar size="lg" name="LG">
                      LG
                    </Avatar>
                    <Avatar size="xl" name="XL">
                      XL
                    </Avatar>
                    <Avatar size="2xl" name="2XL">
                      2XL
                    </Avatar>
                  </div>
                  <p className="mb-4 text-sm text-fg-subtle">Status Indicators</p>
                  <div className="mb-6 flex items-center gap-4">
                    <Avatar status="online" name="John Doe">
                      JD
                    </Avatar>
                    <Avatar status="busy" name="Alice Brown">
                      AB
                    </Avatar>
                    <Avatar status="away" name="Carol Davis">
                      CD
                    </Avatar>
                    <Avatar status="offline" name="Edward Ford">
                      EF
                    </Avatar>
                  </div>
                  <p className="mb-4 text-sm text-fg-subtle">Avatar Group</p>
                  <div className="flex items-center gap-8">
                    <AvatarGroup max={4}>
                      <Avatar name="Alice">A</Avatar>
                      <Avatar name="Bob">B</Avatar>
                      <Avatar name="Carol">C</Avatar>
                      <Avatar name="David">D</Avatar>
                      <Avatar name="Eve">E</Avatar>
                      <Avatar name="Frank">F</Avatar>
                    </AvatarGroup>
                    <AvatarGroup max={3} size="lg">
                      <Avatar name="User 1" size="lg">
                        U1
                      </Avatar>
                      <Avatar name="User 2" size="lg">
                        U2
                      </Avatar>
                      <Avatar name="User 3" size="lg">
                        U3
                      </Avatar>
                      <Avatar name="User 4" size="lg">
                        U4
                      </Avatar>
                      <Avatar name="User 5" size="lg">
                        U5
                      </Avatar>
                    </AvatarGroup>
                  </div>
                </div>
              </div>

              {/* Tabs */}
              <div className="mb-12">
                <h3 className="mb-6 font-display text-xl font-semibold">Tabs</h3>
                <div className={card}>
                  <Tabs value={selectedTab} onChange={setSelectedTab}>
                    <TabList>
                      <Tab value="tab1">Overview</Tab>
                      <Tab value="tab2">Analytics</Tab>
                      <Tab value="tab3">Settings</Tab>
                    </TabList>
                    <TabPanel value="tab1">
                      <p>Overview tab content with details about the application.</p>
                    </TabPanel>
                    <TabPanel value="tab2">
                      <p>Analytics tab content showing metrics and data.</p>
                    </TabPanel>
                    <TabPanel value="tab3">
                      <p>Settings tab content for configuration options.</p>
                    </TabPanel>
                  </Tabs>
                </div>
              </div>

              {/* Tooltips */}
              <div className="mb-12">
                <h3 className="mb-6 font-display text-xl font-semibold">Tooltips</h3>
                <div className={card}>
                  <div className="flex flex-wrap gap-4">
                    <Tooltip content="Tooltip on top" position="top">
                      <Button size="sm">Top</Button>
                    </Tooltip>
                    <Tooltip content="Tooltip on bottom" position="bottom">
                      <Button size="sm">Bottom</Button>
                    </Tooltip>
                    <Tooltip content="Tooltip on left" position="left">
                      <Button size="sm">Left</Button>
                    </Tooltip>
                    <Tooltip content="Tooltip on right" position="right">
                      <Button size="sm">Right</Button>
                    </Tooltip>
                  </div>
                </div>
              </div>

              {/* Modal */}
              <div className="mb-12">
                <h3 className="mb-6 font-display text-xl font-semibold">Modal</h3>
                <div className={card}>
                  <Button onClick={() => setIsModalOpen(true)}>Open Modal</Button>
                </div>
                <Modal
                  isOpen={isModalOpen}
                  onClose={() => setIsModalOpen(false)}
                  aria-label="Example Modal"
                >
                  <ModalHeader showClose onClose={() => setIsModalOpen(false)}>
                    Example Modal
                  </ModalHeader>
                  <ModalBody>
                    <p className="mb-4 text-fg-subtle">
                      This is a modal dialog demonstrating the modal component styling. Modals
                      should be used for important actions that require user attention.
                    </p>
                    <Input label="Confirmation Input" placeholder="Type 'confirm' to proceed" />
                  </ModalBody>
                  <ModalFooter>
                    <Button variant="ghost" onClick={() => setIsModalOpen(false)}>
                      Cancel
                    </Button>
                    <Button onClick={() => setIsModalOpen(false)}>Confirm</Button>
                  </ModalFooter>
                </Modal>
              </div>

              {/* Dropdown */}
              <div className="mb-12">
                <h3 className="mb-6 font-display text-xl font-semibold">Dropdown</h3>
                <div className={card}>
                  <div className="flex flex-wrap gap-4">
                    <Dropdown>
                      <DropdownTrigger>
                        <Button>Actions Menu</Button>
                      </DropdownTrigger>
                      <DropdownMenu>
                        <DropdownItem onClick={() => {}}>Edit</DropdownItem>
                        <DropdownItem onClick={() => {}}>Duplicate</DropdownItem>
                        <DropdownSeparator />
                        <DropdownItem onClick={() => {}}>Archive</DropdownItem>
                        <DropdownItem onClick={() => {}} className="text-error">
                          Delete
                        </DropdownItem>
                      </DropdownMenu>
                    </Dropdown>
                    <Dropdown>
                      <DropdownTrigger>
                        <Button variant="outline">More Options</Button>
                      </DropdownTrigger>
                      <DropdownMenu>
                        <DropdownItem onClick={() => {}}>Download</DropdownItem>
                        <DropdownItem onClick={() => {}}>Share</DropdownItem>
                        <DropdownItem onClick={() => {}}>Report</DropdownItem>
                      </DropdownMenu>
                    </Dropdown>
                  </div>
                </div>
              </div>

              {/* Table */}
              <div className="mb-12">
                <h3 className="mb-6 font-display text-xl font-semibold">Table</h3>
                <div className={card}>
                  <Table striped>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Name</TableHead>
                        <TableHead>Email</TableHead>
                        <TableHead>Role</TableHead>
                        <TableHead>Status</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      <TableRow>
                        <TableCell>Alice Chen</TableCell>
                        <TableCell>alice@example.com</TableCell>
                        <TableCell>Admin</TableCell>
                        <TableCell>
                          <Badge variant="soft" color="success">
                            Active
                          </Badge>
                        </TableCell>
                      </TableRow>
                      <TableRow>
                        <TableCell>Bob Martinez</TableCell>
                        <TableCell>bob@example.com</TableCell>
                        <TableCell>Editor</TableCell>
                        <TableCell>
                          <Badge variant="soft" color="success">
                            Active
                          </Badge>
                        </TableCell>
                      </TableRow>
                      <TableRow>
                        <TableCell>Carol White</TableCell>
                        <TableCell>carol@example.com</TableCell>
                        <TableCell>Viewer</TableCell>
                        <TableCell>
                          <Badge variant="soft" color="warning">
                            Pending
                          </Badge>
                        </TableCell>
                      </TableRow>
                    </TableBody>
                  </Table>
                </div>
              </div>

              {/* Toast */}
              <div className="mb-12">
                <h3 className="mb-6 font-display text-xl font-semibold">Toast Notifications</h3>
                <div className={card}>
                  <Button onClick={() => setShowToast(true)}>Show Toast</Button>
                  <div className="mt-4 space-y-4">
                    <Toast variant="success" title="Success" duration={0}>
                      Your changes have been saved successfully.
                    </Toast>
                    <Toast variant="warning" title="Warning" duration={0}>
                      Please review the highlighted fields.
                    </Toast>
                    <Toast variant="error" title="Error" duration={0}>
                      Something went wrong. Please try again.
                    </Toast>
                    <Toast variant="info" title="Info" duration={0}>
                      New updates are available.
                    </Toast>
                  </div>
                </div>
                <ToastContainer position="bottom-right">
                  {showToast && (
                    <Toast variant="success" title="Toast Demo" onClose={() => setShowToast(false)}>
                      This toast will auto-dismiss in 5 seconds.
                    </Toast>
                  )}
                </ToastContainer>
              </div>
            </Container>
          </section>
        </ScrollReveal>

        {/* Charts Section */}
        <ScrollReveal>
          <section id="charts" className="py-20">
            <Container>
              <div className="mb-12 text-center">
                <p className="mb-2 text-sm uppercase tracking-[0.2em] text-brand-copper-light">
                  New in V5
                </p>
                <h2 className="mb-4 font-display text-3xl font-bold">Interactive Charts</h2>
                <p className="mx-auto max-w-2xl text-lg text-fg-subtle">
                  Beautiful, animated charts for data visualization in dashboards and reports.
                </p>
              </div>

              <div className="grid gap-8 md:grid-cols-2">
                {/* Bar Chart */}
                <FadeIn>
                  <div className={sectionCard}>
                    <div className="border-b border-white/10 p-4">
                      <h4 className="font-semibold">Revenue by Month</h4>
                      <p className="text-sm text-fg-subtle">Last 6 months performance</p>
                    </div>
                    <div className="p-4">
                      <BarChart data={barChartData} height={200} showValues />
                    </div>
                  </div>
                </FadeIn>

                {/* Horizontal Bar Chart */}
                <FadeIn delay={0.05}>
                  <div className={sectionCard}>
                    <div className="border-b border-white/10 p-4">
                      <h4 className="font-semibold">Sales by Region</h4>
                      <p className="text-sm text-fg-subtle">Regional performance breakdown</p>
                    </div>
                    <div className="p-4">
                      <BarChart
                        data={horizontalBarData}
                        height={220}
                        orientation="horizontal"
                        showValues
                      />
                    </div>
                  </div>
                </FadeIn>

                {/* Line Chart */}
                <FadeIn delay={0.1}>
                  <div className={sectionCard}>
                    <div className="border-b border-white/10 p-4">
                      <h4 className="font-semibold">User Growth</h4>
                      <p className="text-sm text-fg-subtle">Weekly active users</p>
                    </div>
                    <div className="p-4">
                      <LineChart data={lineChartData} height={200} showArea showDots />
                    </div>
                  </div>
                </FadeIn>

                {/* Donut Chart */}
                <FadeIn delay={0.2}>
                  <div className={sectionCard}>
                    <div className="border-b border-white/10 p-4">
                      <h4 className="font-semibold">Traffic Sources</h4>
                      <p className="text-sm text-fg-subtle">Monthly breakdown</p>
                    </div>
                    <div className="flex justify-center p-4">
                      <DonutChart data={donutChartData} size={200} showLabels showLegend>
                        <div className="text-center">
                          <span className="block text-2xl font-bold">100%</span>
                          <span className="text-xs text-fg-subtle">Sessions</span>
                        </div>
                      </DonutChart>
                    </div>
                  </div>
                </FadeIn>

                {/* Pie Chart */}
                <FadeIn delay={0.25}>
                  <div className={sectionCard}>
                    <div className="border-b border-white/10 p-4">
                      <h4 className="font-semibold">Market Share</h4>
                      <p className="text-sm text-fg-subtle">Industry distribution</p>
                    </div>
                    <div className="flex justify-center p-4">
                      <PieChart
                        data={[
                          { label: 'Enterprise', value: 45 },
                          { label: 'SMB', value: 30 },
                          { label: 'Startup', value: 15 },
                          { label: 'Consumer', value: 10 },
                        ]}
                        size={200}
                        showLabels
                        showPercentages
                      />
                    </div>
                  </div>
                </FadeIn>

                {/* Gauge Chart */}
                <FadeIn delay={0.3}>
                  <div className={sectionCard}>
                    <div className="border-b border-white/10 p-4">
                      <h4 className="font-semibold">System Health</h4>
                      <p className="text-sm text-fg-subtle">Current performance score</p>
                    </div>
                    <div className="flex justify-center p-4">
                      <GaugeChart value={78} max={100} size={200} label="Health Score" />
                    </div>
                  </div>
                </FadeIn>

                {/* Area Chart */}
                <FadeIn delay={0.35}>
                  <div className={sectionCard}>
                    <div className="border-b border-white/10 p-4">
                      <h4 className="font-semibold">Weekly Activity</h4>
                      <p className="text-sm text-fg-subtle">Session duration trend</p>
                    </div>
                    <div className="p-4">
                      <AreaChart data={areaChartData} xKey="label" yKey="value" height={200} />
                    </div>
                  </div>
                </FadeIn>

                {/* Stat Cards */}
                <FadeIn delay={0.4} className="md:col-span-2">
                  <div className={sectionCard}>
                    <div className="border-b border-white/10 p-4">
                      <h4 className="font-semibold">Key Metrics</h4>
                      <p className="text-sm text-fg-subtle">
                        Real-time dashboard with animated counters
                      </p>
                    </div>
                    <div className="grid grid-cols-1 gap-4 p-4 md:grid-cols-3">
                      <StatCard
                        title="Total Users"
                        value={24589}
                        animateValue
                        trend={{ value: 12.5, direction: 'up' }}
                        sparklineData={[30, 45, 35, 50, 40, 60, 55]}
                      />
                      <StatCard
                        title="Revenue"
                        value={127450}
                        valuePrefix="$"
                        animateValue
                        trend={{ value: 8.2, direction: 'up' }}
                        sparklineData={[40, 55, 45, 60, 50, 70, 65]}
                      />
                      <StatCard
                        title="Conversion"
                        value="3.24%"
                        trend={{ value: 2.1, direction: 'down' }}
                        sparklineData={[50, 45, 55, 40, 45, 35, 38]}
                      />
                    </div>
                  </div>
                </FadeIn>
              </div>
            </Container>
          </section>
        </ScrollReveal>

        {/* Progress & Loading Section */}
        <ScrollReveal>
          <section id="loading" className="bg-overlay/[0.03] py-20">
            <Container>
              <div className="mb-12 text-center">
                <p className="mb-2 text-sm uppercase tracking-[0.2em] text-brand-copper-light">
                  New in V5
                </p>
                <h2 className="mb-4 font-display text-3xl font-bold">Progress & Loading</h2>
                <p className="mx-auto max-w-2xl text-lg text-fg-subtle">
                  Enhanced progress indicators and loading states for better user feedback.
                </p>
              </div>

              <div className="grid gap-8 md:grid-cols-2">
                {/* Progress Bars */}
                <ParallaxLayer speed={STYLEGUIDE_PARALLAX_SPEED}>
                  <ScrollCenterReveal>
                    <div className={card}>
                      <h3 className="mb-4 font-semibold">Linear Progress</h3>
                      <div className="space-y-6">
                        <div>
                          <p className="mb-2 text-sm text-fg-subtle">Progress 25%</p>
                          <Progress value={25} showLabel />
                        </div>
                        <div>
                          <p className="mb-2 text-sm text-fg-subtle">Progress 60% (Large)</p>
                          <Progress value={60} size="lg" showLabel />
                        </div>
                        <div>
                          <p className="mb-2 text-sm text-fg-subtle">Progress 85%</p>
                          <Progress value={85} showLabel />
                        </div>
                        <div>
                          <p className="mb-2 text-sm text-fg-subtle">Indeterminate</p>
                          <Progress variant="indeterminate" />
                        </div>
                      </div>
                    </div>
                  </ScrollCenterReveal>
                </ParallaxLayer>

                {/* Circular Progress */}
                <ParallaxLayer speed={STYLEGUIDE_PARALLAX_SPEED}>
                  <ScrollCenterReveal>
                    <div className={card}>
                      <h3 className="mb-4 font-semibold">Circular Progress</h3>
                      <div className="flex flex-wrap items-center gap-6">
                        <div className="text-center">
                          <Progress variant="circular" value={25} size="sm" showLabel />
                          <p className="mt-2 text-xs text-fg-subtle">Small</p>
                        </div>
                        <div className="text-center">
                          <Progress variant="circular" value={60} size="md" showLabel />
                          <p className="mt-2 text-xs text-fg-subtle">Medium</p>
                        </div>
                        <div className="text-center">
                          <Progress variant="circular" value={85} size="lg" showLabel />
                          <p className="mt-2 text-xs text-fg-subtle">Large</p>
                        </div>
                        <div className="text-center">
                          <Progress variant="circular" value={92} size="xl" showLabel />
                          <p className="mt-2 text-xs text-fg-subtle">XL</p>
                        </div>
                      </div>
                    </div>
                  </ScrollCenterReveal>
                </ParallaxLayer>

                {/* Spinners */}
                <ParallaxLayer speed={STYLEGUIDE_PARALLAX_SPEED}>
                  <ScrollCenterReveal>
                    <div className={card}>
                      <h3 className="mb-4 font-semibold">Spinners</h3>
                      <div className="flex items-center gap-6">
                        <Spinner size="sm" />
                        <Spinner size="md" />
                        <Spinner size="lg" />
                        <Spinner size="xl" />
                      </div>
                    </div>
                  </ScrollCenterReveal>
                </ParallaxLayer>

                {/* Skeleton Loading */}
                <ParallaxLayer speed={STYLEGUIDE_PARALLAX_SPEED}>
                  <ScrollCenterReveal>
                    <div className={card}>
                      <h3 className="mb-4 font-semibold">Skeleton Loading</h3>
                      <div className="flex gap-4">
                        <Skeleton variant="circular" width={48} height={48} />
                        <div className="flex-1 space-y-2">
                          <Skeleton variant="text" width="60%" />
                          <Skeleton variant="text" width="80%" />
                          <Skeleton variant="text" width="40%" />
                        </div>
                      </div>
                    </div>
                  </ScrollCenterReveal>
                </ParallaxLayer>

                {/* Skeleton Card */}
                <ParallaxLayer speed={STYLEGUIDE_PARALLAX_SPEED}>
                  <ScrollCenterReveal>
                    <div className={card}>
                      <h3 className="mb-4 font-semibold">Skeleton Card</h3>
                      <Skeleton variant="rectangular" height={120} className="mb-4" />
                      <Skeleton variant="text" width="70%" className="mb-2" />
                      <Skeleton variant="text" width="90%" />
                    </div>
                  </ScrollCenterReveal>
                </ParallaxLayer>
              </div>
            </Container>
          </section>
        </ScrollReveal>

        {/* Gradient Borders Section */}
        <ScrollReveal>
          <section id="borders" className="py-20">
            <Container>
              <div className="mb-12 text-center">
                <p className="mb-2 text-sm uppercase tracking-[0.2em] text-brand-copper-light">
                  New in V5
                </p>
                <h2 className="mb-4 font-display text-3xl font-bold">Gradient Borders</h2>
                <p className="mx-auto max-w-2xl text-lg text-fg-subtle">
                  Eye-catching gradient borders for cards and containers.
                </p>
              </div>

              <div className="grid gap-8 md:grid-cols-3">
                <ParallaxLayer speed={STYLEGUIDE_PARALLAX_SPEED}>
                  <ScrollCenterReveal>
                    <GradientBorder className="rounded-xl">
                      <div className="rounded-xl bg-brand-slate p-6">
                        <h4 className="mb-2 font-semibold">Static Gradient</h4>
                        <p className="text-sm text-fg-subtle">
                          A subtle gradient border using brand colors.
                        </p>
                      </div>
                    </GradientBorder>
                  </ScrollCenterReveal>
                </ParallaxLayer>

                <ParallaxLayer speed={STYLEGUIDE_PARALLAX_SPEED}>
                  <ScrollCenterReveal>
                    <GradientBorder
                      colors={['#694425', '#C9A07D', '#694425']}
                      className="rounded-xl"
                    >
                      <div className="rounded-xl bg-brand-slate p-6">
                        <h4 className="mb-2 font-semibold">Copper Gradient</h4>
                        <p className="text-sm text-fg-subtle">Warm copper tones gradient border.</p>
                      </div>
                    </GradientBorder>
                  </ScrollCenterReveal>
                </ParallaxLayer>

                <ParallaxLayer speed={STYLEGUIDE_PARALLAX_SPEED}>
                  <ScrollCenterReveal>
                    <GradientBorder
                      colors={['#263643', '#4A6B7C', '#263643']}
                      className="rounded-xl"
                    >
                      <div className="rounded-xl bg-brand-slate p-6">
                        <h4 className="mb-2 font-semibold">Navy Gradient</h4>
                        <p className="text-sm text-fg-subtle">Cool navy tones gradient border.</p>
                      </div>
                    </GradientBorder>
                  </ScrollCenterReveal>
                </ParallaxLayer>

                <ParallaxLayer speed={STYLEGUIDE_PARALLAX_SPEED}>
                  <ScrollCenterReveal>
                    <GradientBorder rotating duration={3} borderRadius="xl" className="rounded-xl">
                      <div className="rounded-xl bg-brand-slate p-6">
                        <h4 className="mb-2 font-semibold">Animated Border</h4>
                        <p className="text-sm text-fg-subtle">Rotating conic gradient animation.</p>
                      </div>
                    </GradientBorder>
                  </ScrollCenterReveal>
                </ParallaxLayer>

                <ParallaxLayer speed={STYLEGUIDE_PARALLAX_SPEED}>
                  <ScrollCenterReveal>
                    <GradientBorder rotating duration={6} borderRadius="xl" className="rounded-xl">
                      <div className="rounded-xl bg-brand-slate p-6">
                        <h4 className="mb-2 font-semibold">Slow Animation</h4>
                        <p className="text-sm text-fg-subtle">Slower rotation for subtle effect.</p>
                      </div>
                    </GradientBorder>
                  </ScrollCenterReveal>
                </ParallaxLayer>

                <ParallaxLayer speed={STYLEGUIDE_PARALLAX_SPEED}>
                  <ScrollCenterReveal>
                    <GradientBorder
                      rotating
                      duration={1.5}
                      borderRadius="xl"
                      className="rounded-xl"
                    >
                      <div className="rounded-xl bg-brand-slate p-6">
                        <h4 className="mb-2 font-semibold">Fast Animation</h4>
                        <p className="text-sm text-fg-subtle">
                          Faster rotation for dynamic effect.
                        </p>
                      </div>
                    </GradientBorder>
                  </ScrollCenterReveal>
                </ParallaxLayer>
              </div>
            </Container>
          </section>
        </ScrollReveal>

        {/* Animations Section */}
        <ScrollReveal>
          <section id="animations" className="bg-overlay/[0.03] py-20">
            <Container>
              <div className="mb-12 text-center">
                <p className="mb-2 text-sm uppercase tracking-[0.2em] text-brand-copper-light">
                  New in V5
                </p>
                <h2 className="mb-4 font-display text-3xl font-bold">Continuous Animations</h2>
                <p className="mx-auto max-w-2xl text-lg text-fg-subtle">
                  Organic animations and effects for visual interest.
                </p>
              </div>

              {/* Animation Components Grid (FR-006 through FR-011) */}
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

              {/* Marquee Demo */}
              <ParallaxLayer speed={STYLEGUIDE_PARALLAX_SPEED}>
                <ScrollCenterReveal>
                  <div className={card}>
                    <h3 className="mb-4 font-semibold">Marquee Animation</h3>
                    <Marquee speed={30} pauseOnHover>
                      {['React', 'TypeScript', 'Vite', 'Tailwind', 'Framer Motion', 'Lucide'].map(
                        (tech) => (
                          <span
                            key={tech}
                            className="mx-4 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm font-medium"
                          >
                            {tech}
                          </span>
                        )
                      )}
                    </Marquee>
                  </div>
                </ScrollCenterReveal>
              </ParallaxLayer>

              {/* Animation Effect Demonstrations (FR-012 through FR-020, FR-024 through FR-030) */}
              <div className="mt-8">
                <h3 className="mb-6 font-semibold">Animation Effect Demonstrations</h3>
                <p className="mb-6 text-sm text-fg-subtle">
                  Entrance animations cycle every 4 seconds: forward → visible → reverse → hidden
                </p>

                <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                  {/* FadeIn Demo (FR-012) */}
                  <div className={cn(card, 'min-h-[160px]')}>
                    <p className="mb-3 text-sm font-medium text-brand-copper-light">FadeIn</p>
                    <div className="flex h-20 items-center justify-center">
                      <AnimatePresence mode="wait">
                        {animationPhase === 'forward' && (
                          <FadeIn key="fadein-demo" duration={1}>
                            <div className="text-center">
                              <p className="text-lg font-semibold">Welcome!</p>
                              <p className="text-sm text-fg-subtle">Content fades in smoothly</p>
                            </div>
                          </FadeIn>
                        )}
                      </AnimatePresence>
                    </div>
                  </div>

                  {/* ScrollReveal Demo (FR-013) - Timer-based, not scroll */}
                  <div className={cn(card, 'min-h-[160px]')}>
                    <p className="mb-3 text-sm font-medium text-brand-copper-light">ScrollReveal</p>
                    <div className="flex h-20 items-center justify-center">
                      <AnimatePresence mode="wait">
                        {animationPhase === 'forward' && (
                          <ScrollReveal key="scrollreveal-demo" duration={1} once={false}>
                            <div className="rounded-lg border border-brand-copper/30 bg-brand-copper/10 px-4 py-2">
                              <p className="text-sm font-medium">✨ Feature Highlight</p>
                            </div>
                          </ScrollReveal>
                        )}
                      </AnimatePresence>
                    </div>
                  </div>

                  {/* StaggerChildren Demo (FR-014) */}
                  <div className={cn(card, 'min-h-[160px]')}>
                    <p className="mb-3 text-sm font-medium text-brand-copper-light">StaggerChildren</p>
                    <div className="flex h-20 items-center justify-center">
                      <AnimatePresence mode="wait">
                        {animationPhase === 'forward' && (
                          <StaggerChildren key="stagger-demo" className="flex gap-2" staggerDelay={0.15}>
                            {[1, 2, 3, 4].map((i) => (
                              <StaggerItem key={i}>
                                <div className="h-8 w-8 rounded-lg bg-brand-copper/80" />
                              </StaggerItem>
                            ))}
                          </StaggerChildren>
                        )}
                      </AnimatePresence>
                    </div>
                  </div>

                  {/* TextReveal Demo (FR-015) */}
                  <div className={cn(card, 'min-h-[160px]')}>
                    <p className="mb-3 text-sm font-medium text-brand-copper-light">TextReveal</p>
                    <div className="flex h-20 items-center justify-center">
                      <AnimatePresence mode="wait">
                        {animationPhase === 'forward' && (
                          <TextReveal key="textreveal-demo" className="text-xl font-bold" duration={1}>
                            Hello World
                          </TextReveal>
                        )}
                      </AnimatePresence>
                    </div>
                  </div>

                  {/* ScaleIn Demo (FR-019) */}
                  <div className={cn(card, 'min-h-[160px]')}>
                    <p className="mb-3 text-sm font-medium text-brand-copper-light">ScaleIn</p>
                    <div className="flex h-20 items-center justify-center">
                      <AnimatePresence mode="wait">
                        {animationPhase === 'forward' && (
                          <ScaleIn key="scalein-demo" duration={1}>
                            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-brand-navy text-xl">
                              🎯
                            </div>
                          </ScaleIn>
                        )}
                      </AnimatePresence>
                    </div>
                  </div>

                  {/* SlideIn Demo (FR-020) */}
                  <div className={cn(card, 'min-h-[160px] overflow-hidden')}>
                    <p className="mb-3 text-sm font-medium text-brand-copper-light">SlideIn</p>
                    <div className="flex h-20 items-center justify-center">
                      <AnimatePresence mode="wait">
                        {animationPhase === 'forward' && (
                          <SlideIn key="slidein-demo" direction="right" duration={1}>
                            <div className="rounded-lg border border-success/30 bg-success/10 px-4 py-2">
                              <p className="text-sm font-medium text-success">✓ Notification</p>
                            </div>
                          </SlideIn>
                        )}
                      </AnimatePresence>
                    </div>
                  </div>

                  {/* MagneticButton Demo (FR-016) - Continuous, exempt */}
                  <div className={cn(card, 'min-h-[160px]')}>
                    <p className="mb-3 text-sm font-medium text-brand-copper-light">MagneticButton</p>
                    <div className="flex h-20 items-center justify-center">
                      <MagneticButton strength={0.4}>
                        <button type="button" className="rounded-lg bg-brand-copper px-4 py-2 font-medium text-white">
                          Hover Me
                        </button>
                      </MagneticButton>
                    </div>
                    <p className="mt-2 text-center text-xs text-fg-subtle">Continuous hover effect</p>
                  </div>

                  {/* GradientBorder Demo (FR-017) - Continuous, exempt */}
                  <div className={cn(card, 'min-h-[160px]')}>
                    <p className="mb-3 text-sm font-medium text-brand-copper-light">GradientBorder</p>
                    <div className="flex h-20 items-center justify-center">
                      <GradientBorder rotating duration={3} borderRadius="lg">
                        <div className="rounded-lg bg-brand-slate px-4 py-2">
                          <p className="text-sm font-medium">Premium</p>
                        </div>
                      </GradientBorder>
                    </div>
                    <p className="mt-2 text-center text-xs text-fg-subtle">Continuous rotation</p>
                  </div>

                  {/* ParallaxLayer Demo (FR-018) - Continuous, exempt */}
                  <div className={cn(card, 'min-h-[160px] overflow-hidden')}>
                    <p className="mb-3 text-sm font-medium text-brand-copper-light">ParallaxLayer</p>
                    <div className="relative flex h-20 items-center justify-center">
                      <ParallaxLayer speed={0.3} className="absolute inset-0 flex items-center justify-center">
                        <div className="h-16 w-16 rounded-full bg-brand-navy/30" />
                      </ParallaxLayer>
                      <ParallaxLayer speed={0.6} className="absolute inset-0 flex items-center justify-center">
                        <div className="h-10 w-10 rounded-full bg-brand-copper/50" />
                      </ParallaxLayer>
                    </div>
                    <p className="mt-2 text-center text-xs text-fg-subtle">Scroll to see effect</p>
                  </div>
                </div>
              </div>

              {/* Continuous Animation Demos */}
              <div className="mt-8">
                <h3 className="mb-6 font-semibold">Continuous Animation Effects</h3>

                {/* Blob Morph Variants */}
                <ParallaxLayer speed={STYLEGUIDE_PARALLAX_SPEED}>
                  <ScrollCenterReveal>
                    <div className="mb-8 grid grid-cols-3 gap-6">
                      {/* Blob Gradient */}
                      <div className={card}>
                        <div className="mb-4 flex justify-center">
                          <motion.div
                            className="h-16 w-16 bg-gradient-to-br from-warm-400 via-brand-copper to-brand-copper-dark"
                            animate={{
                              borderRadius: [
                                '30% 70% 70% 30% / 30% 30% 70% 70%',
                                '58% 42% 75% 25% / 76% 46% 54% 24%',
                                '50% 50% 33% 67% / 55% 27% 73% 45%',
                                '33% 67% 58% 42% / 63% 68% 32% 37%',
                                '30% 70% 70% 30% / 30% 30% 70% 70%',
                              ],
                            }}
                            transition={{
                              duration: 8,
                              ease: 'easeInOut',
                              repeat: Infinity,
                            }}
                          />
                        </div>
                        <p className="text-center text-sm text-fg-subtle">Gradient Blob</p>
                      </div>

                      {/* Blob Navy Slow */}
                      <div className={card}>
                        <div className="mb-4 flex justify-center">
                          <motion.div
                            className="h-16 w-16 bg-brand-navy"
                            animate={{
                              borderRadius: [
                                '30% 70% 70% 30% / 30% 30% 70% 70%',
                                '58% 42% 75% 25% / 76% 46% 54% 24%',
                                '50% 50% 33% 67% / 55% 27% 73% 45%',
                                '33% 67% 58% 42% / 63% 68% 32% 37%',
                                '30% 70% 70% 30% / 30% 30% 70% 70%',
                              ],
                            }}
                            transition={{
                              duration: 12,
                              ease: 'easeInOut',
                              repeat: Infinity,
                            }}
                          />
                        </div>
                        <p className="text-center text-sm text-fg-subtle">Navy Slow</p>
                      </div>

                      {/* Blob Copper Fast */}
                      <div className={card}>
                        <div className="mb-4 flex justify-center">
                          <motion.div
                            className="h-16 w-16 bg-gradient-to-tr from-brand-copper-dark via-warm-600 to-warm-400"
                            animate={{
                              borderRadius: [
                                '30% 70% 70% 30% / 30% 30% 70% 70%',
                                '58% 42% 75% 25% / 76% 46% 54% 24%',
                                '50% 50% 33% 67% / 55% 27% 73% 45%',
                                '33% 67% 58% 42% / 63% 68% 32% 37%',
                                '30% 70% 70% 30% / 30% 30% 70% 70%',
                              ],
                            }}
                            transition={{
                              duration: 4,
                              ease: 'easeInOut',
                              repeat: Infinity,
                            }}
                          />
                        </div>
                        <p className="text-center text-sm text-fg-subtle">Copper Fast</p>
                      </div>
                    </div>
                  </ScrollCenterReveal>
                </ParallaxLayer>

                <ParallaxLayer speed={STYLEGUIDE_PARALLAX_SPEED}>
                  <ScrollCenterReveal>
                    <div className="grid grid-cols-2 gap-6 md:grid-cols-4">
                      {/* Shimmer Text */}
                      <div className={card}>
                        <div className="mb-4 flex flex-col items-center justify-center">
                          <motion.span
                            className="bg-gradient-to-r from-brand-copper via-white to-brand-copper bg-[length:200%_100%] bg-clip-text text-3xl font-bold text-transparent"
                            animate={{
                              backgroundPosition: ['200% 0', '-200% 0'],
                            }}
                            transition={{
                              duration: 2,
                              ease: 'linear',
                              repeat: Infinity,
                            }}
                          >
                            Shimmer Effect
                          </motion.span>
                          <motion.span
                            className="bg-gradient-to-r from-brand-copper via-white to-brand-copper bg-[length:200%_100%] bg-clip-text text-lg font-medium text-transparent"
                            animate={{
                              backgroundPosition: ['200% 0', '-200% 0'],
                            }}
                            transition={{
                              duration: 2,
                              ease: 'linear',
                              repeat: Infinity,
                              delay: 0.3,
                            }}
                          >
                            Beautiful animated text
                          </motion.span>
                        </div>
                        <p className="text-center text-sm text-fg-subtle">Shimmer Text</p>
                      </div>

                      {/* Float Animation */}
                      <div className={card}>
                        <div className="mb-4 flex h-16 items-end justify-center gap-4">
                          {[
                            { emoji: '🚀', delay: 0, bg: 'bg-brand-copper/20' },
                            { emoji: '⭐', delay: 1, bg: 'bg-warning/20' },
                            { emoji: '🎨', delay: 2, bg: 'bg-info/20' },
                          ].map(({ emoji, delay, bg }) => (
                            <motion.div
                              key={emoji}
                              className={`h-10 w-10 rounded-xl ${bg} flex items-center justify-center text-xl`}
                              animate={{
                                y: [0, -12, 0],
                              }}
                              transition={{
                                duration: 3,
                                ease: 'easeInOut',
                                repeat: Infinity,
                                delay,
                              }}
                            >
                              {emoji}
                            </motion.div>
                          ))}
                        </div>
                        <p className="text-center text-sm text-fg-subtle">Float</p>
                      </div>

                      {/* Pulse Animation */}
                      <div className={card}>
                        <div className="mb-4 flex justify-center gap-6">
                          {/* Copper Pulse */}
                          <div className="relative">
                            <div className="h-12 w-12 rounded-full bg-brand-copper" />
                            <motion.div
                              className="absolute inset-0 rounded-full bg-brand-copper"
                              animate={{
                                scale: [1, 1.8],
                                opacity: [0, 0.8, 0],
                              }}
                              transition={{
                                duration: 1.5,
                                ease: [0.4, 0, 0.6, 1],
                                repeat: Infinity,
                              }}
                            />
                          </div>
                          {/* Navy Pulse */}
                          <div className="relative">
                            <div className="h-12 w-12 rounded-full bg-brand-navy" />
                            <motion.div
                              className="absolute inset-0 rounded-full bg-brand-navy"
                              animate={{
                                scale: [1, 1.8],
                                opacity: [0, 0.8, 0],
                              }}
                              transition={{
                                duration: 1.5,
                                ease: [0.4, 0, 0.6, 1],
                                repeat: Infinity,
                                delay: 0.5,
                              }}
                            />
                          </div>
                        </div>
                        <p className="text-center text-sm text-fg-subtle">Pulse</p>
                      </div>
                    </div>
                  </ScrollCenterReveal>
                </ParallaxLayer>
              </div>

              {/* CSS Keyframes Styles */}
              <style>{`
              @keyframes blobMorph {
                0%, 100% { border-radius: 30% 70% 70% 30% / 30% 30% 70% 70%; }
                25% { border-radius: 58% 42% 75% 25% / 76% 46% 54% 24%; }
                50% { border-radius: 50% 50% 33% 67% / 55% 27% 73% 45%; }
                75% { border-radius: 33% 67% 58% 42% / 63% 68% 32% 37%; }
              }
              @keyframes shimmer {
                0% { background-position: 200% 0; }
                100% { background-position: -200% 0; }
              }
              @keyframes float {
                0%, 100% { transform: translateY(0); }
                50% { transform: translateY(-10px); }
              }
              @keyframes pulse-ring {
                0% { transform: scale(1); opacity: 0.8; }
                100% { transform: scale(1.8); opacity: 0; }
              }
            `}</style>
            </Container>
          </section>
        </ScrollReveal>

        {/* Footer */}
        <footer className="border-t border-border/10 py-12">
          <Container>
            <div className="flex flex-col items-center justify-between gap-4 md:flex-row">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-brand-copper font-display font-bold">
                  CC
                </span>
                <span className="font-display font-bold">Copper Cooper</span>
                <Badge>v5.0</Badge>
              </div>
              <div className="flex items-center gap-4">
                <Link to="/" className="text-sm text-fg-subtle hover:text-fg">
                  Landing Page
                </Link>
                <ThemeToggle />
              </div>
            </div>
            <div className="mt-8 border-t border-border/10 pt-6 text-center">
              <p className="text-sm text-fg-subtle">© 2025 Zerø Effort</p>
            </div>
          </Container>
        </footer>
      </div>
    </>
  )
}

export default StyleGuidePage
