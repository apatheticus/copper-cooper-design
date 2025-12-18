<!--
  SYNC IMPACT REPORT
  ==================
  Version change: N/A (initial) → 1.0.0

  Modified principles: N/A (initial creation)

  Added sections:
    - Core Principles (7 principles)
    - Technology Stack & Constraints
    - Development Workflow
    - Governance

  Removed sections: N/A

  Templates requiring updates:
    - .specify/templates/plan-template.md: ✅ Compatible (Constitution Check section exists)
    - .specify/templates/spec-template.md: ✅ Compatible (requirements align)
    - .specify/templates/tasks-template.md: ✅ Compatible (phases align with principles)
    - .specify/templates/checklist-template.md: ✅ Compatible (generic template)
    - .specify/templates/agent-file-template.md: ✅ Compatible (placeholder template)

  Follow-up TODOs: None
-->

# Copper Cooper Design System Constitution

## Core Principles

### I. Design System Fidelity

All implementations MUST match the Copper Cooper Design System specifications exactly.

- **Colors**: Use ONLY the defined brand palette (Slate #1D2429, Copper #694425, Navy #263643) and extended semantic colors from `tailwind.config.ts` and design tokens
- **Typography**: Display text MUST use Syne, body text MUST use Plus Jakarta Sans, code MUST use JetBrains Mono
- **Spacing**: Use Tailwind spacing scale; custom spacing values MUST be justified
- **Glass Effects**: "Liquid Glass" aesthetic with `shadow-glass`, `shadow-glass-elevated`, backdrop blur, and subtle gradients MUST be applied consistently
- **Rationale**: Visual consistency ensures the design system serves as both reference implementation and reusable foundation

### II. Animation Standards

All animations MUST use Framer Motion and follow consistent timing/easing patterns.

- **Standard**: All interactive UI work must use our motion animation standards. Claude Skills for motion animations should govern decisions relating to animation performance, UX guidelines, and component patterns across all feature specs.
- **Library**: Framer Motion is the ONLY permitted animation library; raw CSS animations are prohibited except for simple transitions
- **Variants**: Use shared motion variants from `@/lib/motionVariants.ts` for consistency
- **Easing**: Use defined easings (smooth, spring, glass) from the motion variants library
- **Duration**: Follow duration constants (fast: 100ms, normal: 200ms, slow: 300ms, slower: 400ms)
- **GPU Acceleration**: Prefer `transform` and `opacity` properties; avoid animating layout-triggering properties
- **Rationale**: Consistent motion design creates cohesive user experience and enables `prefers-reduced-motion` support

### III. Accessibility First

All components MUST comply with WCAG 2.1 AA standards.

- **Reduced Motion**: All animations MUST check `prefers-reduced-motion` and provide instant alternatives; use `useReducedMotion` hook
- **Keyboard Navigation**: All interactive elements MUST be keyboard accessible with visible focus indicators using `ring-2 ring-brand-copper`
- **Screen Readers**: Components MUST include appropriate ARIA attributes and semantic HTML
- **Color Contrast**: Text and interactive elements MUST meet minimum contrast ratios (4.5:1 normal text, 3:1 large text)
- **Focus Management**: Modal and overlay components MUST trap focus appropriately
- **Rationale**: Accessibility is a non-negotiable requirement for production-ready components

### IV. TypeScript Strictness

All code MUST use TypeScript with strict compiler options enabled.

- **Strict Mode**: `strict: true`, `noImplicitAny: true`, `noUncheckedIndexedAccess: true` MUST be enabled
- **File Extensions**: All source files MUST use `.ts` or `.tsx` extensions
- **Prop Interfaces**: All components MUST have explicitly typed props interfaces
- **Return Types**: Exported functions MUST have explicit return types
- **Generic Typing**: Use proper generic types for reusable utilities and components
- **No `any`**: The `any` type is prohibited; use `unknown` with type guards when type is truly unknown
- **Rationale**: Type safety prevents runtime errors and enables confident refactoring

### V. Component Reusability

Components MUST be self-contained and easily portable to new projects.

- **Single Responsibility**: Each component SHOULD do one thing well
- **Props Over Context**: Prefer props for configuration; use context only for cross-cutting concerns (theme, motion preferences)
- **Dependencies**: Components MUST only import from `@/*` aliases or node_modules; no relative imports outside component directory
- **Documentation**: Public component APIs MUST include JSDoc comments with usage examples
- **Utilities**: Use `cn()` from `@/lib/utils` for className composition
- **Rationale**: Reusable components reduce duplication and ensure consistency across applications

### VI. Theme Support

Full dark/light theme support is REQUIRED with persistence.

- **CSS Custom Properties**: Use CSS variables for theme-aware values via `[data-theme]` attribute
- **Tailwind Dark Mode**: Configure `darkMode: ['class', '[data-theme="dark"]']` in Tailwind config
- **System Preference**: Detect and respect `prefers-color-scheme` on initial load
- **Persistence**: Store theme preference in localStorage with appropriate key
- **Context Provider**: Use `ThemeProvider` and `useThemeContext` for theme management
- **Both Themes**: All components MUST render correctly in both dark and light modes
- **Rationale**: Theme support is expected in modern applications and enables user preference

### VII. Performance

Applications MUST maintain smooth 60fps animations and fast load times.

- **Transform/Opacity Only**: Animate only GPU-accelerated properties; avoid `width`, `height`, `top`, `left`
- **will-change**: Use sparingly and only on elements that will animate
- **Lazy Loading**: Heavy animation components SHOULD be lazy loaded
- **Bundle Size**: Import only needed icons from lucide-react; avoid importing entire libraries
- **Lenis Integration**: Use Lenis for smooth scrolling; sync with Framer Motion's scroll hooks
- **Rationale**: Performance directly impacts user experience and engagement

## Technology Stack & Constraints

### Required Technologies

| Technology | Version/Config | Purpose |
|------------|----------------|---------|
| React | 19 | UI framework |
| TypeScript | Strict mode | Type safety |
| Vite | with `@vitejs/plugin-react` | Build tooling (NOT SWC) |
| Tailwind CSS | v3 with TS config | Styling |
| Framer Motion | Latest | All animations |
| Lenis | Latest | Smooth scrolling |
| react-router-dom | v7 | Routing |
| lucide-react | Latest | Icons |
| ESLint | Flat config (TS) | Linting |

### Project Structure

```text
src/
├── components/
│   ├── ui/          # Core UI components (Button, Card, Input, etc.)
│   ├── charts/      # Data visualization (BarChart, LineChart, etc.)
│   ├── layout/      # Page structure (Navbar, Sidebar, Container)
│   └── animations/  # Animation wrappers (FadeIn, ScrollReveal, etc.)
├── hooks/           # Custom hooks (useTheme, useSmoothScroll, etc.)
├── pages/           # Route pages (StyleGuidePage, DashboardPage)
├── lib/             # Utilities (utils.ts, motionVariants.ts)
├── context/         # React contexts (ThemeContext)
├── styles/          # Global CSS
└── types/           # Shared type definitions
```

### Configuration Requirements

- `tailwind.config.ts`: TypeScript config with all design tokens
- `eslint.config.ts`: TypeScript flat config ignoring `ref/**`
- `vite.config.ts`: Path alias `@` → `src`
- `tsconfig.json`: Strict mode with `@/*` paths
- `postcss.config.js`: JavaScript (PostCSS compatibility)

### Constraints

- **Path Aliases**: All imports from `src/` MUST use `@/*` prefix
- **Reference Directory**: `/ref/` directory is read-only reference material; ESLint ignores it
- **No SWC**: Use `@vitejs/plugin-react`, NOT the SWC variant
- **jiti Dependency**: Required for TypeScript config loading

## Development Workflow

### Code Organization

1. **Foundational Code** (reusable across projects):
   - Components in `src/components/`
   - Hooks in `src/hooks/`
   - Utilities in `src/lib/`
   - Context providers in `src/context/`

2. **Sample Application** (demonstration only):
   - Pages in `src/pages/`
   - Application-specific logic

### Quality Gates

Before any PR merge:

- [ ] `npm run typecheck` passes with zero errors
- [ ] `npm run lint` passes with zero errors
- [ ] `npm run build` completes successfully
- [ ] All animations respect `prefers-reduced-motion`
- [ ] Both dark and light themes render correctly
- [ ] Keyboard navigation works for all interactive elements

### Commit Standards

- Use conventional commits: `feat:`, `fix:`, `refactor:`, `docs:`, `style:`, `test:`
- Reference issues where applicable
- Keep commits atomic and focused

## Governance

### Constitutional Authority

This constitution supersedes all other documentation and practices. When conflicts arise, this document takes precedence.

### Amendment Procedure

1. **Proposal**: Submit amendment proposal with rationale
2. **Review**: Changes must be reviewed and approved
3. **Documentation**: Update constitution with version increment
4. **Migration**: Provide migration plan for breaking changes
5. **Propagation**: Update dependent templates and CLAUDE.md

### Versioning Policy

- **MAJOR**: Breaking changes to principles or governance (e.g., removing a principle, changing non-negotiables)
- **MINOR**: New principles, sections, or material guidance expansion
- **PATCH**: Clarifications, typo fixes, non-semantic refinements

### Compliance Review

- All pull requests MUST verify compliance with these principles
- Complexity beyond these standards MUST be explicitly justified
- Use `.specify/templates/plan-template.md` Constitution Check section for verification

### Reference Documents

- **CLAUDE.md**: Runtime development guidance (must align with this constitution)
- **README.md**: User-facing project documentation
- **Design Tokens**: `/ref/style/assets/css/design-tokens.css`
- **Conversion Guide**: `/ref/setup/Copper Cooper Styleguide React-Framer Conversion Typescript.md`

**Version**: 1.0.0 | **Ratified**: 2025-12-09 | **Last Amended**: 2025-12-09
