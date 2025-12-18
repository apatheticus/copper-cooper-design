# Development Guide

> For project governance and coding standards, see the [Constitution](.specify/memory/constitution.md).

## Prerequisites

- **Node.js** 18+
- **npm** (this repo uses npm; yarn/pnpm are not configured)

## Quick Start

```bash
# Install dependencies
npm install

# Start development server with hot reload
npm run dev

# Open http://localhost:5173
```

## Available Scripts

| Script | Description |
|--------|-------------|
| `npm run dev` | Start Vite development server with HMR |
| `npm run build` | Type-check and build for production |
| `npm run preview` | Preview production build locally |
| `npm run typecheck` | Run TypeScript compiler check (no emit) |
| `npm run lint` | Run ESLint with zero warnings allowed |
| `npm run lint:fix` | Auto-fix linting issues |
| `npm run format` | Format code with Prettier |
| `npm run format:check` | Check formatting without writing |
| `npm run test` | Run Vitest unit tests |
| `npm run test:ui` | Run Vitest with interactive UI |
| `npm run test:coverage` | Generate test coverage report |
| `npm run test:e2e` | Run Playwright end-to-end tests |
| `npm run test:a11y` | Run accessibility tests (Playwright @a11y) |
| `npm run test:perf` | Run Lighthouse CI performance tests |

## Development Workflow

### 1. Local Development

```bash
npm run dev
```

The dev server runs at `http://localhost:5173` with hot module replacement.

### 2. Code Quality Checks

Before committing, ensure your code passes all quality gates:

```bash
npm run typecheck   # TypeScript strict mode
npm run lint        # ESLint (zero warnings)
npm run format      # Prettier formatting
```

### 3. Testing

```bash
npm run test           # Unit tests (watch mode)
npm run test:e2e       # End-to-end tests
npm run test:coverage  # Coverage report
```

### 4. Production Build

```bash
npm run build    # Creates optimized build in dist/
npm run preview  # Preview the production build
```

## Quality Gates

All pull requests must pass these checks (see [Constitution](.specify/memory/constitution.md)):

- [ ] `npm run typecheck` — zero errors
- [ ] `npm run lint` — zero errors
- [ ] `npm run build` — completes successfully
- [ ] Animations respect `prefers-reduced-motion`
- [ ] Both dark and light themes render correctly
- [ ] Keyboard navigation works for all interactive elements

## IDE Setup

### VS Code (Recommended)

Install these extensions:

- **ESLint** — Linting integration
- **Prettier** — Code formatting
- **Tailwind CSS IntelliSense** — Autocomplete for Tailwind classes
- **TypeScript Vue Plugin (Volar)** — Enhanced TypeScript support

### Settings

The project includes recommended settings. VS Code should prompt to use workspace settings on first open.

## Environment Variables

No environment variables are required for local development. The app runs entirely client-side.

## Troubleshooting

### Port Already in Use

```bash
# Kill process on port 5173
npx kill-port 5173
npm run dev
```

### TypeScript Errors After Dependency Update

```bash
# Clear TypeScript cache
rm -rf node_modules/.cache
npm run typecheck
```

### Tailwind Classes Not Working

Ensure you're using the `@/*` path alias for imports. Tailwind scans files in `src/` based on the config.

## Further Reading

- [Architecture Overview](ARCHITECTURE.md)
- [Contributing Guide](CONTRIBUTING.md)
- [Project Constitution](.specify/memory/constitution.md)
- [Feature Specifications](specs/001-react-skeleton/spec.md)
