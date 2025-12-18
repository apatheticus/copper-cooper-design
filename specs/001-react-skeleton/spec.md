# Feature Specification: Copper Cooper React Skeleton

**Feature Branch**: `001-react-skeleton`
**Created**: 2025-12-10
**Status**: Draft
**Input**: User description: "React design system skeleton implementing the Liquid Glass aesthetic with Framer Motion animations"

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Developer Creates New Project from Skeleton (Priority: P1)

A developer wants to start a new project using the Copper Cooper design system. They clone/copy the skeleton, install dependencies, and immediately have access to all design tokens, components, and animation patterns without additional configuration.

**Why this priority**: This is the core value proposition - providing a ready-to-use foundation that saves weeks of setup time.

**Independent Test**: Can be fully tested by cloning the skeleton, running `npm install && npm run dev`, and verifying the style guide page loads with all components rendered correctly.

**Acceptance Scenarios**:

1. **Given** a fresh clone of the skeleton, **When** developer runs `npm install && npm run dev`, **Then** the development server starts within 30 seconds and displays the style guide page
2. **Given** the development server is running, **When** developer modifies a component file, **Then** hot module replacement updates the browser within 2 seconds
3. **Given** the skeleton is installed, **When** developer runs `npm run build`, **Then** the production build completes without errors

---

### User Story 2 - Developer Uses UI Components with Consistent Styling (Priority: P1)

A developer building a feature needs to use buttons, cards, inputs, and other UI elements. They import components from the skeleton and get consistent Liquid Glass styling with proper dark/light theme support automatically.

**Why this priority**: UI components are the most frequently used part of any design system.

**Independent Test**: Can be tested by importing any UI component into a new page and verifying it renders with correct styling in both themes.

**Acceptance Scenarios**:

1. **Given** a component is imported, **When** it renders on the page, **Then** it displays with the correct Liquid Glass styling matching the design tokens
2. **Given** the theme is set to dark mode, **When** a component renders, **Then** it uses dark theme color tokens (dark backgrounds, light text)
3. **Given** the theme is set to light mode, **When** a component renders, **Then** it uses light theme color tokens (light backgrounds, dark text)
4. **Given** a form input receives focus, **When** the user interacts with it, **Then** it displays the copper glow focus ring

---

### User Story 3 - Developer Adds Animations to Content (Priority: P2)

A developer wants to add scroll-triggered animations to page sections. They wrap content in animation components like `<FadeIn>`, `<ScrollReveal>`, or `<StaggerChildren>` and get professional animations without writing custom motion code.

**Why this priority**: Animations differentiate the design system and create the "Liquid Glass" experience.

**Independent Test**: Can be tested by wrapping any element in an animation component and scrolling it into view.

**Acceptance Scenarios**:

1. **Given** content wrapped in `<FadeIn>`, **When** it enters the viewport, **Then** it animates in with a smooth fade and optional directional movement
2. **Given** multiple children in `<StaggerChildren>`, **When** the container enters viewport, **Then** children animate in sequence with configurable delays
3. **Given** `prefers-reduced-motion` is enabled in the OS, **When** any animation would trigger, **Then** the animation is skipped and content appears instantly
4. **Given** content wrapped in an animation component, **When** it leaves the viewport, **Then** the animation plays in reverse
5. **Given** content wrapped in an animation component with `triggerOnce={false}` (default), **When** it re-enters the viewport, **Then** the animation triggers again

---

### User Story 4 - Developer Implements Theme Toggle (Priority: P2)

A developer needs to add a theme toggle to their application. They use the `useTheme` hook to access current theme state and toggle function, with user preference automatically persisted.

**Why this priority**: Theme support is expected in modern applications and affects all components.

**Independent Test**: Can be tested by rendering the theme toggle, clicking it, and verifying the theme changes and persists across page reloads.

**Acceptance Scenarios**:

1. **Given** the application loads for the first time, **When** theme hook initializes, **Then** it respects the user's OS color scheme preference
2. **Given** the user toggles the theme, **When** theme changes, **Then** all components update to the new color scheme within 200ms
3. **Given** the user has previously selected a theme, **When** they return to the application, **Then** their preference is restored

---

### User Story 5 - Developer Displays Data with Charts (Priority: P3)

A developer needs to visualize data using charts. They import chart components (Bar, Line, Pie, Donut, Gauge, Sparkline) and pass data as props, getting animated, interactive charts with consistent styling.

**Why this priority**: Charts are important for dashboards but not all projects need them.

**Independent Test**: Can be tested by rendering a chart component with sample data and verifying it animates in and responds to hover interactions.

**Acceptance Scenarios**:

1. **Given** a chart component with data, **When** it enters the viewport, **Then** it animates in with staggered element reveals
2. **Given** a rendered chart, **When** user hovers over data points, **Then** tooltips display with smooth transitions
3. **Given** a sparkline component, **When** rendered inline with text, **Then** it displays at appropriate size without layout disruption

---

### User Story 6 - Developer Views Component Documentation (Priority: P3)

A developer needs to understand component APIs and usage patterns. They navigate to the Style Guide page and see live examples of all components with their available props and variants.

**Why this priority**: Documentation improves developer experience but the skeleton works without it.

**Independent Test**: Can be tested by navigating to the style guide page and verifying all component sections are present with interactive examples.

**Acceptance Scenarios**:

1. **Given** the style guide page loads, **When** user views a component section, **Then** they see live examples in both themes
2. **Given** a component has variants (sizes, colors), **When** user views its section, **Then** all variants are displayed
3. **Given** the style guide page, **When** user scrolls through sections, **Then** animations demonstrate each animation wrapper component

---

### Edge Cases

- What happens when a component receives invalid props? Components display with sensible defaults and log warnings in development mode.
- How does the system handle missing design tokens? Build fails with clear error messages indicating which tokens are missing.
- What happens if Lenis smooth scroll fails to initialize? Fallback to native scrolling with no errors; animations still work.
- How do animations behave when rapidly scrolling? Animations complete or skip gracefully without visual glitches.

## Requirements *(mandatory)*

### Functional Requirements

**Configuration & Foundation:**

- **FR-001**: System MUST provide a Tailwind configuration with all design tokens from the Copper Cooper v5 style guide (colors, typography, spacing, shadows, radii, transitions)
- **FR-002**: System MUST support both dark and light themes with semantic token mapping (bg-primary, text-primary, etc.)
- **FR-003**: System MUST include TypeScript configurations with strict mode, path aliases (`@/*`), and proper type checking
- **FR-004**: System MUST provide ESLint configuration in flat config format with React and hooks plugins

**Hooks:**

- **FR-005**: System MUST provide `useTheme` hook with theme state, toggle function, and localStorage persistence
- **FR-006**: System MUST provide `useSmoothScroll` hook integrating Lenis for momentum scrolling
- **FR-007**: System MUST provide `useReducedMotion` hook that detects OS accessibility preferences
- **FR-008**: System MUST provide `useScrollProgress` hook returning normalized scroll position (0-1)

**Animation System:**

- **FR-009**: System MUST provide typed motion variants library with easing curves, durations, and reusable animation definitions
- **FR-010**: System MUST provide `<FadeIn>` component with configurable direction, duration, and delay
- **FR-011**: System MUST provide `<StaggerChildren>` component that animates children with configurable stagger delay
- **FR-012**: System MUST provide `<ScrollReveal>` component that triggers animations when entering viewport
- **FR-013**: System MUST provide `<ParallaxLayer>` component for scroll-linked parallax effects
- **FR-014**: System MUST provide `<MagneticButton>` component that follows cursor on hover
- **FR-015**: System MUST provide `<TextReveal>` component for character/word reveal animations
- **FR-016**: System MUST provide `<Marquee>` component for infinite scrolling content
- **FR-016a**: Animation wrapper components MUST support bidirectional animations (animate on enter AND exit) by default, with `triggerOnce` prop to opt into single-trigger behavior

**Layout Components:**

- **FR-017**: System MUST provide `<Navbar>` component with glass effect, scroll-linked visibility, and mobile responsiveness
- **FR-018**: System MUST provide `<Sidebar>` component with navigation sections and active state styling
- **FR-019**: System MUST provide `<Container>` component with responsive max-width constraints
- **FR-020**: System MUST provide `<PageTransition>` wrapper for route transition animations

**UI Components:**

- **FR-021**: System MUST provide `<Button>` component with variants (primary, secondary, ghost, outline), sizes (xs, sm, md, lg, xl), and icon support
- **FR-022**: System MUST provide `<Card>` component with variants (default, elevated, interactive) and header/body/footer sections
- **FR-023**: System MUST provide `<Badge>` component with semantic colors (success, warning, error, info, copper, navy) and size variants
- **FR-024**: System MUST provide `<Alert>` component with semantic variants and dismissible option
- **FR-025**: System MUST provide form components: `<Input>`, `<Select>`, `<Textarea>` with consistent styling and error states
- **FR-026**: System MUST provide toggle components: `<Checkbox>`, `<Radio>`, `<Toggle>` with accessibility support
- **FR-027**: System MUST provide `<Avatar>` component with size variants, status indicators, and group composition
- **FR-028**: System MUST provide `<Modal>` component with backdrop blur, size variants, and keyboard dismissal
- **FR-029**: System MUST provide `<Toast>` component with position options and auto-dismiss
- **FR-030**: System MUST provide `<Tabs>` component with animated indicator and panel transitions
- **FR-031**: System MUST provide `<Dropdown>` component with keyboard navigation and animation
- **FR-032**: System MUST provide `<Table>` component with sorting, striped, and compact variants
- **FR-033**: System MUST provide `<Tooltip>` component with positioning options
- **FR-034**: System MUST provide `<Progress>` component with determinate, indeterminate, and circular variants
- **FR-035**: System MUST provide `<Spinner>` component with size variants
- **FR-036**: System MUST provide `<Skeleton>` component with shimmer animation for loading states

**Enhanced V5 Components:**

- **FR-037**: System MUST provide `<GradientBorder>` component with static and animated rotating variants
- **FR-038**: System MUST provide `<StatCard>` component with trend indicator and sparkline integration

**Chart Components:**

All chart components accept data as an array of objects with flexible property mapping via `data`, `xKey`, and `yKey` props.

- **FR-039**: System MUST provide `<BarChart>` component with vertical and horizontal orientations and scroll-triggered animation
- **FR-040**: System MUST provide `<LineChart>` component with area fill option and animated line drawing
- **FR-041**: System MUST provide `<PieChart>` component with animated segment reveals
- **FR-042**: System MUST provide `<DonutChart>` component with center content slot
- **FR-043**: System MUST provide `<GaugeChart>` component with animated fill
- **FR-044**: System MUST provide `<Sparkline>` component for inline data visualization

**Sample Pages:**

- **FR-045**: System MUST provide StyleGuidePage demonstrating all components with interactive examples
- **FR-046**: System MUST provide DashboardPage demonstrating real-world component composition
- **FR-047**: System MUST provide App shell with router setup, theme provider, and page transitions

**Accessibility:**

- **FR-048**: All interactive components MUST support keyboard navigation following WAI-ARIA APG patterns:
  - Dropdown: `Enter/Space` toggle, `↑/↓` navigate, `Escape` close, `Home/End` first/last
  - Modal: `Escape` close, `Tab` focus trap within modal
  - Tabs: `←/→` switch tabs, `Home/End` first/last tab
  - Toast: `Escape` dismiss
- **FR-049**: All components MUST include appropriate ARIA attributes
- **FR-050**: All animations MUST respect `prefers-reduced-motion` preference

**StyleGuidePage Requirements:**

- **FR-051**: StyleGuidePage MUST display complete color palette including extended scales (slate-50 through slate-900, warm-50 through warm-900) and chart colors (chart-1 through chart-8)
- **FR-052**: StyleGuidePage MUST include Spacing & Layout section demonstrating spacing scale, border radii, shadows, and glass effects
- **FR-053**: All animation wrapper components MUST be demonstrated with interactive examples showing enter/exit behavior
- **FR-054**: Component demos MUST show all supported variants and states (including indeterminate progress, avatar groups, circular progress, etc.)
- **FR-055**: StyleGuidePage MUST include demos for all exported UI components including Dropdown, Table, Toast, and all chart types

### Key Entities

- **Theme**: Represents the current color scheme (dark/light), stored in localStorage, applied via `data-theme` attribute
- **Motion Variant**: Reusable animation configuration containing initial state, animate state, exit state, and transition settings
- **Design Token**: Named value for colors, spacing, typography, shadows, etc. mapped to CSS custom properties and Tailwind classes

## Success Criteria *(mandatory)*

### Browser Support

The design system targets **modern evergreen browsers** (latest 2 versions):

- Chrome, Firefox, Safari, Edge
- No IE11 or legacy Edge support
- iOS Safari 14+ for mobile

### Responsive Breakpoints

Following Tailwind CSS defaults:

- `sm`: 640px (landscape phones)
- `md`: 768px (tablets)
- `lg`: 1024px (laptops)
- `xl`: 1280px (desktops)
- `2xl`: 1536px (large screens)

### Measurable Outcomes

- **SC-001**: Developer can install dependencies and start development server in under 60 seconds on standard hardware
- **SC-002**: Production build size is under 500KB (gzipped, excluding fonts) for core components
- **SC-003**: All components achieve Lighthouse accessibility score of 90+ on the style guide page
- **SC-004**: Theme toggle updates all visible components within 200ms with no visual flash
- **SC-005**: Animations run at 60fps on mid-range devices when fewer than 50 animated elements are visible
- **SC-006**: Developer can create a new page using skeleton components in under 15 minutes for a standard layout (navbar, sidebar, content area with cards)
- **SC-007**: 100% of interactive components are keyboard accessible
- **SC-008**: Style guide page demonstrates all 30+ UI components with working examples
- **SC-009**: All linting and type-checking passes with zero errors on fresh install
- **SC-010**: Hot module replacement maintains component state during development edits
