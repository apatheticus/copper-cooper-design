## Claude Code Instructions

Comprehensive prompt that incorporates the animation patterns from reference sites into the conversion of the Copper Cooper Styleguide v5 to React with Framer Motion:

---

**Prompt for Claude Code:**

Convert the Copper Cooper Style Guide v5 to React with advanced animations inspired by http://weareenigma.com and https://replit.com/agent3. Source files are provided as context. Use **TypeScript (strict)** throughout.

**Tech Stack:**
- React 19 with Vite (`@vitejs/plugin-react`, not SWC)
- TypeScript (strict) + `@/*` alias
- Tailwind CSS (extend config with all design tokens) — config in TypeScript (`tailwind.config.ts`)
- Framer Motion for all animations
- Lenis for smooth scrolling
- react-intersection-observer for scroll triggers
- react-router-dom v7
- lucide-react for icons
- ESLint flat config in TypeScript (`eslint.config.ts`) with React + hooks plugins; ignore `ref/**`
- jiti (devDependency) to load TypeScript config files
- Scripts: `dev`, `build` (`tsc -b && vite build`), `preview`, `lint`, `format`, `typecheck`

**Environment Baseline (match Development Environment Setup Typescript):**
- Rename `tailwind.config.js` -> `tailwind.config.ts`; keep `postcss.config.js` as JS.
- Use `vite.config.ts` with `@vitejs/plugin-react` and alias `@` -> `src`.
- `tsconfig.json`: strict options, `@/*` path, include `src` only.
- `eslint.config.ts`: flat config with `@eslint/js`, `typescript-eslint`, `eslint-plugin-react`, `eslint-plugin-react-hooks`, plus `ignores: ['ref/**']`.
- Dev deps install command includes: `tailwindcss@3 postcss autoprefixer prettier prettier-plugin-tailwindcss eslint @typescript-eslint/parser @typescript-eslint/eslint-plugin eslint-plugin-react eslint-plugin-react-hooks jiti @vitejs/plugin-react`.

**Project Structure:**
```

src/
├── components/
│   ├── ui/                 # Core UI components
│   ├── charts/             # Data visualization
│   ├── layout/             # Navbar, Sidebar, Container
│   └── animations/         # Animation wrapper components
├── hooks/
│   ├── useTheme.ts
│   ├── useSmoothScroll.ts  # Lenis integration
│   ├── useScrollProgress.ts
│   └── useMousePosition.ts
├── pages/
├── styles/
├── lib/
│   └── motionVariants.ts   # shared Framer variants
├── App.tsx
└── main.tsx

```


**ANIMATION EFFECTS TO IMPLEMENT:**

### 1. Scroll-Based Animations (Enigma-style)

**Text Reveal on Scroll:**
- Characters/words animate in sequentially as they enter viewport
- Use Framer Motion's `useInView` + stagger variants
- Options: fade-up, slide-in, blur-in, split-character reveal

**Parallax Sections:**
- Background elements move at different speeds than foreground
- Use `useScroll` + `useTransform` from Framer Motion
- Apply to hero backgrounds, decorative shapes, images

**Scroll-Progress Linked Animations:**
- Elements that animate based on scroll position (0-100%)
- Progress bars that fill as user scrolls through section
- Horizontal scroll transforms triggered by vertical scroll

**Section Pinning Effect:**
- Content stays fixed while scrolling through related items
- Cards/features stack or reveal while section is "pinned"
- Use CSS `position: sticky` combined with Framer Motion transforms

### 2. Page & Route Transitions (Replit-style)

**Page Transitions:**
- Smooth crossfade between routes
- Optional slide/scale variants
- Wrap routes in AnimatePresence

**Section Entry Animations:**
- Staggered children that animate in when section enters view
- Consistent timing curves across all sections
- Different variants: fade-up, scale-in, slide-from-side

### 3. Interactive Micro-Animations

**Magnetic Buttons:**
- Buttons subtly follow cursor when hovering nearby
- Use `useMotionValue` and `useSpring` for smooth tracking
- Apply to CTAs and nav links

**Cursor Effects:**
- Custom cursor that scales on interactive elements
- Optional: cursor blob that morphs shape
- Trail effect on movement

**Card Hover Effects:**
- 3D tilt effect following mouse position
- Gradient highlight that follows cursor
- Smooth scale and shadow transitions

**Link/Text Hover:**
- Underline animation (draw-in from left)
- Color transition with smooth easing
- Optional character stagger on hover

### 4. Hero Section Animations (Both sites)

**Hero Text Animation:**
- Large headline with staggered word/character reveal
- Gradient text with animated gradient position
- Typing effect or character-by-character fade

**Floating Elements:**
- Decorative shapes with subtle float animation
- Different timing/amplitude for organic feel
- React to scroll position

**Video/Image Reveal:**
- Clip-path or mask animation revealing media
- Scale from center with opacity

### 5. Scroll-Triggered Content (Enigma FAQ style)

**Accordion with Animation:**
- Smooth height animation for expand/collapse
- Content fades in after height transition
- Icon rotation animation

**Tabs with Transitions:**
- Content crossfade between tabs
- Optional slide direction based on tab index
- Animated indicator bar

### 6. Marquee/Ticker Animation (Enigma "Hello" section)

**Infinite Scroll Marquee:**
- Seamless looping text/image scroll
- Pause on hover
- Variable speed options
- Bidirectional variants

### 7. Number/Counter Animations

**Animated Counters:**
- Numbers count up when in view
- Use `useSpring` for smooth interpolation
- Format with commas, currency symbols

### 8. Loading & Skeleton States

**Enhanced Skeletons:**
- Shimmer effect with gradient animation
- Pulse variation
- Match component shapes exactly

**Page Loader:**
- Branded loading animation
- Progress indicator
- Smooth exit transition

### 9. Chart Animations (Enhanced from v5)

**All charts should:**
- Animate in when scrolled into view
- Have staggered element reveals
- Support hover interactions with smooth transitions
- Use spring physics for natural feel

### 10. Smooth Scroll Integration

**Lenis Setup:**
- Initialize Lenis for smooth momentum scrolling
- Sync with Framer Motion's scroll hooks
- Respect `prefers-reduced-motion`

---

**IMPLEMENTATION NOTES:**

1. **Create reusable animation wrapper components:**
   - `<FadeIn>` - simple fade with optional direction
   - `<StaggerChildren>` - staggers child animations
   - `<ScrollReveal>` - triggers animation on scroll
   - `<ParallaxLayer>` - parallax effect wrapper
   - `<MagneticButton>` - cursor-following button
   - `<TextReveal>` - character/word reveal animation
   - `<Marquee>` - infinite scroll ticker

2. **Define consistent motion variants in a `motionVariants.ts` file:**
   - Standard easing curves (typed tuples; `Record<'smooth' | 'spring' | 'glass', Easing>`)
   - Common durations
   - Reusable variant objects

3. **Respect accessibility:**
   - Check `prefers-reduced-motion` and short-circuit motion variants when true
   - Provide instant alternatives
   - Ensure animations don't cause issues

4. **Performance considerations:**
   - Use `will-change` sparingly
   - Prefer `transform` and `opacity` properties
   - Lazy load heavy animation components

5. **Style Guide Page should demonstrate:**
   - Each animation type with live examples
   - Code snippets showing usage
   - Props/options documentation
   - Interactive controls to adjust timing/easing

6. **Example App (Dashboard) should showcase:**
   - Page transition on navigation
   - Scroll-linked header visibility
   - Staggered card animations
   - Chart reveal on scroll
   - Micro-interactions on all buttons/links

---

**Start with (TypeScript order):**
1. Tailwind config with all design tokens (Tailwind config in TS)
2. Lenis smooth scroll setup (`useSmoothScroll.ts`)
3. Theme hook with persistence (`useTheme.ts`) and typed `ThemeContext`
4. Core animation wrapper components (TSX) using `motionVariants.ts`
5. Then build UI components using those wrappers (TSX, typed props)
6. Finally, compose pages and routes (React Router v7, `App.tsx` / `main.tsx`)
