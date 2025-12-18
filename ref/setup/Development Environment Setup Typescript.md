# Step-by-Step Setup (Novice Friendly) – React + TypeScript + Copper Cooper Style

> **Brand:** Zerø Effort  \
> **Goal:** Get a fresh TypeScript React project running with Copper Cooper styling, dark/light toggle, and a simple landing page.  \
> **We assume:** You’re new to coding, on Windows or macOS/Linux. Every command is provided for **PowerShell** and **Bash**.

---

## What you need before starting
1) Install **Node.js 18+** (https://nodejs.org). This also installs **npm**.
2) You should have a terminal: **PowerShell** (Windows) or **Bash** (macOS/Linux).
3) Close and reopen your terminal after installing Node so `node` and `npm` work.

Check versions (either shell):
```powershell
node --version
npm --version
```

---

## Overview of what we will do
1) Create a new Vite + React + TypeScript project (strict typing on).
2) Add the libraries we need (routing, animation, styling).
3) Set up config files (TypeScript, Vite, Tailwind, ESLint).
4) Add helper code and a simple landing page branded “Zerø Effort”.
5) Run the site locally and check it builds.

---

## Step 1: Create the project folder
Choose where you want the project to live. Then run one of these blocks.

**PowerShell**
```powershell
npm create vite@latest zero-effort -- --template react-ts
cd zero-effort
```

**Bash**
```bash
npm create vite@latest zero-effort -- --template react-ts
cd zero-effort
```

This makes a folder called `zero-effort` with a TypeScript-ready React starter.

---

## Step 2: Install all packages
Run the matching block for your shell while inside the project folder.

**PowerShell**
```powershell
npm install
npm install react-router-dom framer-motion lenis lucide-react clsx tailwind-merge react-intersection-observer
npm install -D tailwindcss@3 postcss autoprefixer prettier prettier-plugin-tailwindcss eslint @typescript-eslint/parser @typescript-eslint/eslint-plugin eslint-plugin-react eslint-plugin-react-hooks
npm install -D jiti@latest
npm uninstall @vitejs/plugin-react-swc
npm install -D @vitejs/plugin-react
npx tailwindcss init -p
```

**Bash**
```bash
npm install
npm install react-router-dom framer-motion lenis lucide-react clsx tailwind-merge react-intersection-observer
npm install -D tailwindcss@3 postcss autoprefixer prettier prettier-plugin-tailwindcss eslint @typescript-eslint/parser @typescript-eslint/eslint-plugin eslint-plugin-react eslint-plugin-react-hooks
npm install -D jiti@latest
npm uninstall @vitejs/plugin-react-swc
npm install -D @vitejs/plugin-react
npx tailwindcss init -p
```

What this did:
- Pulled all dependencies (React, router, motion, smooth scroll, icons, utilities).
- Added Tailwind + PostCSS + Prettier + ESLint for styling, formatting, and linting.
- Added `jiti` to load TypeScript config files (Tailwind/ESLint) without the outdated bundled version warning.
- Generated `tailwind.config.js` and `postcss.config.js` (we will rename Tailwind to `.ts` next). Removing the SWC plugin and adding `@vitejs/plugin-react` aligns the Vite config shown below.

---

## Step 3: Create helpful folders
These keep code organized. Run one block.

**PowerShell**
```powershell
@("src/components/ui","src/components/charts","src/components/layout","src/components/animations","src/hooks","src/pages","src/styles","src/lib","src/context") | ForEach-Object { New-Item -ItemType Directory -Path $_ -Force }
```

**Bash**
```bash
for d in src/components/ui src/components/charts src/components/layout src/components/animations src/hooks src/pages src/styles src/lib src/context; do
  mkdir -p "$d"
done
```

All code files will use `.ts` or `.tsx` (TypeScript / TSX for React components).

---

## Step 4: Replace the config files
First convert the generated JS configs to TypeScript:
- Rename `tailwind.config.js` ➜ `tailwind.config.ts` (PowerShell: `Rename-Item tailwind.config.js tailwind.config.ts`; Bash: `mv tailwind.config.js tailwind.config.ts`).
- Delete `eslint.config.js` and create `eslint.config.ts` with the content below.
- Keep `postcss.config.js` as-is (Tailwind/postcss config can stay JS).

Then copy the contents below into the matching files (overwrite what exists).

### tsconfig.json (strict typing + `@/*` alias)
```json
{
  "compilerOptions": {
    "target": "ESNext",
    "useDefineForClassFields": true,
    "module": "ESNext",
    "lib": ["ESNext", "DOM"],
    "moduleResolution": "Bundler",
    "strict": true,
    "noImplicitAny": true,
    "noUncheckedIndexedAccess": true,
    "noFallthroughCasesInSwitch": true,
    "jsx": "react-jsx",
    "resolveJsonModule": true,
    "isolatedModules": true,
    "esModuleInterop": true,
    "skipLibCheck": true,
    "types": ["vite/client"],
    "baseUrl": ".",
    "paths": {
      "@/*": ["src/*"]
    }
  },
  "include": ["src"]
}
```

### vite.config.ts (helps imports like `@/components/...`)
```ts
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'node:path'

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, 'src'),
    },
  },
})
```

### tailwind.config.ts (Copper Cooper tokens + dark mode)
```ts
import type { Config } from 'tailwindcss'

const config: Config = {
  content: ['./index.html', './src/**/*.{ts,tsx,js,jsx}'],
  darkMode: ['class', '[data-theme="dark"]'],
  theme: {
    extend: {
      colors: {
        'brand-copper': '#694425',
        'brand-copper-light': '#8B5A2B',
        'brand-copper-dark': '#4A2F1A',
        'brand-navy': '#263643',
        'brand-navy-light': '#314A5C',
        'brand-navy-dark': '#1A252E',
        'brand-slate': '#1D2429',
        'brand-slate-light': '#2A343B',
        'brand-slate-dark': '#12171B',
        slate: {
          50: '#F4F5F7',
          100: '#E8EBEE',
          200: '#C4CDD4',
          300: '#99A8B6',
          400: '#6B8A9A',
          500: '#4A6B7C',
          600: '#385971',
          700: '#314A5C',
          800: '#263643',
          900: '#1D2429',
        },
        warm: {
          50: '#FBF8F4',
          100: '#F5EDE1',
          200: '#E8D6BE',
          300: '#D9BB9B',
          400: '#C9A07D',
          500: '#B8855F',
          600: '#A67341',
          700: '#8B5A2B',
          800: '#694425',
          900: '#3D2817',
        },
        success: { 400: '#34D399', 500: '#10B981', 600: '#059669' },
        warning: { 400: '#FBBF24', 500: '#F59E0B', 600: '#D97706' },
        error: { 400: '#F87171', 500: '#EF4444', 600: '#DC2626' },
        info: { 400: '#60A5FA', 500: '#3B82F6', 600: '#2563EB' },
        chart: {
          1: '#694425', 2: '#263643', 3: '#8B5A2B', 4: '#314A5C',
          5: '#C9A07D', 6: '#6B8A9A', 7: '#A67341', 8: '#4A6B7C'
        },
      },
      fontFamily: {
        display: ['Syne', 'system-ui', '-apple-system', 'sans-serif'],
        body: ['Plus Jakarta Sans', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['JetBrains Mono', 'Fira Code', 'SF Mono', 'monospace'],
      },
      borderRadius: { '4xl': '2rem' },
      boxShadow: {
        glass: '0 0 0 1px rgba(255,255,255,0.05), 0 4px 16px rgba(0,0,0,0.12), 0 8px 32px rgba(0,0,0,0.08)',
        'glass-elevated': '0 0 0 1px rgba(255,255,255,0.08), 0 8px 24px rgba(0,0,0,0.16), 0 16px 48px rgba(0,0,0,0.12)',
      },
    },
  },
  plugins: [],
}

export default config
```

### eslint.config.ts (helps catch mistakes)
```ts
import js from '@eslint/js'
import ts from 'typescript-eslint'
import react from 'eslint-plugin-react'
import reactHooks from 'eslint-plugin-react-hooks'
import globals from 'globals'

export default ts.config(
  {
    ignores: ['ref/**'],
  },
  js.configs.recommended,
  ...ts.configs.recommended,
  {
    files: ['**/*.{ts,tsx}'],
    languageOptions: {
      ecmaVersion: 'latest',
      sourceType: 'module',
      globals: { ...globals.browser },
    },
    plugins: { react, 'react-hooks': reactHooks },
    settings: { react: { version: 'detect' } },
    rules: {
      'react/react-in-jsx-scope': 'off',
      'react/jsx-uses-react': 'off',
      'react/prop-types': 'off',
      'react-hooks/rules-of-hooks': 'error',
      'react-hooks/exhaustive-deps': 'warn',
    },
  }
)
```

### package.json scripts (add/replace the scripts section)
```json
"scripts": {
  "dev": "vite",
  "build": "tsc -b && vite build",
  "preview": "vite preview",
  "lint": "eslint .",
  "format": "prettier --write .",
  "typecheck": "tsc --noEmit"
}
```

---

## Step 5: Base styles (src/index.css)
Replace your `src/index.css` with this to get Copper Cooper basics.
```css
@tailwind base;
@tailwind components;
@tailwind utilities;

@layer base {
  html { @apply scroll-smooth antialiased; }
  body { @apply bg-brand-slate text-white font-body; }
  ::selection { @apply bg-brand-copper text-white; }
  :focus-visible { @apply outline-none ring-2 ring-brand-copper ring-offset-2 ring-offset-brand-slate; }
}

@layer utilities {
  .gradient-text { @apply bg-gradient-to-r from-white via-warm-300 to-brand-copper-light bg-clip-text text-transparent; }
}
```

---

## Step 6: Add tiny helper files

`src/lib/utils.ts` (safe className merge)
```ts
import { clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: Array<string | false | null | undefined>): string {
  return twMerge(clsx(inputs))
}
```

`src/lib/motionVariants.ts` (basic animations)
```ts
import type { Variants, Transition } from 'framer-motion'

type Easing = [number, number, number, number]

export const easings: Record<'smooth' | 'spring' | 'glass', Easing> = {
  smooth: [0.25, 0.1, 0.25, 1],
  spring: [0.175, 0.885, 0.32, 1.275],
  glass: [0.22, 0.61, 0.36, 1],
}

const buildTransition = (duration: number, ease: Easing): Transition => ({ duration, ease })

export const pageTransition: Variants = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0, transition: buildTransition(0.3, easings.glass) },
  exit: { opacity: 0, y: -16, transition: buildTransition(0.2, easings.smooth) },
}

export const fadeInUp: Variants = {
  hidden: { opacity: 0, y: 12 },
  visible: { opacity: 1, y: 0, transition: buildTransition(0.25, easings.glass) },
}
```

`src/context/ThemeContext.tsx` (theme provider)
```tsx
import { createContext, useContext, type ReactNode } from 'react'
import { useTheme } from '@/hooks/useTheme'

export type ThemeValue = {
  theme: 'light' | 'dark'
  toggleTheme: () => void
}

const ThemeContext = createContext<ThemeValue | null>(null)

export function ThemeProvider({ children }: { children: ReactNode }) {
  const value = useTheme()
  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
}

export function useThemeContext(): ThemeValue {
  const ctx = useContext(ThemeContext)
  if (!ctx) throw new Error('useThemeContext must be used within ThemeProvider')
  return ctx
}
```

`src/hooks/useTheme.ts` (dark/light toggle)
```ts
import { useCallback, useEffect, useState } from 'react'
import type { ThemeValue } from '@/context/ThemeContext'

const STORAGE_KEY = 'zero-effort-theme'

export function useTheme(): ThemeValue {
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    if (typeof window === 'undefined') return 'dark'
    return (localStorage.getItem(STORAGE_KEY) as 'light' | 'dark') ?? 'dark'
  })

  useEffect(() => {
    if (typeof document === 'undefined') return
    const root = document.body
    root.setAttribute('data-theme', theme)
    localStorage.setItem(STORAGE_KEY, theme)
  }, [theme])

  const toggleTheme = useCallback(() => setTheme((t) => (t === 'dark' ? 'light' : 'dark')), [])

  return { theme, toggleTheme }
}
```

`src/components/ui/Badge.tsx` (minimal typed component)
```tsx
import { cn } from '@/lib/utils'

type BadgeProps = {
  children: string
  variant?: 'solid' | 'soft' | 'outline'
}

export function Badge({ children, variant = 'solid' }: BadgeProps) {
  const base = 'inline-flex items-center rounded-full px-3 py-1 text-sm font-semibold'
  const styles = {
    solid: 'bg-brand-copper text-white shadow-glass',
    soft: 'bg-brand-copper/15 text-brand-copper-light border border-brand-copper/30',
    outline: 'border border-white/20 text-white'
  }
  return <span className={cn(base, styles[variant])}>{children}</span>
}
```

---

## Step 7: Landing page (simple, dark/light, branded)
Use these files to replace the starter ones. They show “Zerø Effort” on the page and support light/dark.

`src/main.tsx`
```tsx
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App'
import './index.css'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>
)
```

`src/App.tsx`
```tsx
import { ThemeProvider } from '@/context/ThemeContext'
import Landing from '@/pages/Landing'
import './index.css'

function ThemeShell({ children }: { children: React.ReactNode }) {
  return <div>{children}</div>
}

export default function App() {
  return (
    <ThemeProvider>
      <ThemeShell>
        <Landing />
      </ThemeShell>
    </ThemeProvider>
  )
}
```

`src/pages/Landing.tsx`
```tsx
import { motion } from 'framer-motion'
import { useThemeContext } from '@/context/ThemeContext'
import { fadeInUp, pageTransition } from '@/lib/motionVariants'
import { cn } from '@/lib/utils'

const card = 'rounded-2xl border border-white/10 bg-white/[0.04] backdrop-blur-md shadow-glass'

export default function Landing() {
  const { theme, toggleTheme } = useThemeContext()

  return (
    <div className={cn('min-h-screen px-6 py-10', theme === 'dark' ? 'bg-brand-slate text-white' : 'bg-white text-brand-slate')}>
      <header className="max-w-5xl mx-auto flex items-center justify-between mb-10">
        <div>
          <p className="text-sm text-brand-copper-light font-semibold">Zerø Effort</p>
          <h1 className="font-display text-4xl font-extrabold gradient-text">Copper Cooper Style, Simplified</h1>
        </div>
        <button
          onClick={toggleTheme}
          className="px-4 py-2 rounded-lg border border-white/15 bg-white/5 hover:bg-white/10 text-sm font-semibold"
        >
          Toggle {theme === 'dark' ? 'Light' : 'Dark'}
        </button>
      </header>

      <main className="max-w-5xl mx-auto space-y-10">
        <motion.section
          className={cn(card, 'p-10 text-center')}
          variants={pageTransition}
          initial="initial"
          animate="animate"
          exit="exit"
        >
          <motion.p className="text-sm uppercase tracking-[0.2em] text-brand-copper-light mb-4" variants={fadeInUp}>Zero Effort Launchpad</motion.p>
          <motion.h2 className="font-display text-5xl font-bold mb-4 gradient-text" variants={fadeInUp}>
            Build fast. Ship beautifully.
          </motion.h2>
          <motion.p className="text-lg text-slate-300 max-w-2xl mx-auto" variants={fadeInUp}>
            A strict TypeScript Vite starter styled with the Copper Cooper system—smooth motion, glassmorphism, and ready-to-ship defaults.
          </motion.p>
          <motion.div className="mt-8 flex flex-wrap justify-center gap-4" variants={fadeInUp}>
            <a className="px-6 py-3 rounded-xl bg-gradient-to-r from-brand-copper to-brand-copper-dark text-white font-semibold" href="#">
              Get Started
            </a>
            <a className="px-6 py-3 rounded-xl border border-white/15 bg-white/5 text-white font-semibold hover:bg-white/10" href="#">
              View Docs
            </a>
          </motion.div>
        </motion.section>

        <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {["Strict TS", "Motion Ready", "Theme Aware"].map((title) => (
            <div key={title} className={cn(card, 'p-6')}>
              <p className="text-sm text-brand-copper-light font-semibold mb-2">{title}</p>
              <p className="text-slate-300">Typed helpers, framer-motion presets, and a dark/light toggle baked in.</p>
            </div>
          ))}
        </section>
      </main>

      <footer className="max-w-5xl mx-auto mt-12 text-sm text-slate-400 flex justify-between">
        <span>©2025 Zerø Effort</span>
        <span>Copper Cooper inspired</span>
      </footer>
    </div>
  )
}
```

---

## Step 8: Run the site locally
From the project folder, start the dev server:
```powershell
npm run dev
```
```bash
npm run dev
```
Open the shown URL (usually http://localhost:5173). You should see the Zerø Effort landing with a working light/dark toggle.

---

## Step 9: Check code quality and build
```powershell
npm run lint
npm run typecheck
npm run build
npm run preview
```
```bash
npm run lint
npm run typecheck
npm run build
npm run preview
```
- If you deploy under a subpath (like GitHub Pages), set `base` in `vite.config.ts` to that path.
- Add a favicon and robots.txt later when you are ready to deploy.

---

## You did it! What to try next
- Add your own components in `src/components/ui/` using the `Badge` example as a guide.
- Use `cn` for classNames and `motionVariants` for simple animations.
- Keep “Zero Effort” in code, “Zerø Effort” for user-facing text.

If you get stuck, re-check each step and re-run `npm install` if something failed. You’ve got this!
