# Contributing to Copper Cooper

Thanks for helping improve this project! Please follow the guidelines below to keep contributions smooth and consistent.

> **Primary source of truth:** [Constitution](.specify/memory/constitution.md). When in doubt, the constitution supersedes all other documentation.

## Before You Start

- Read the [Code of Conduct](CODE_OF_CONDUCT.md)
- Review the [Constitution](.specify/memory/constitution.md) for project principles
- Check relevant [specs](specs/) for feature requirements
- Use Node 18+ and npm (repo is configured for npm)
- Keep changes TypeScript-first; new code should be `.ts`/`.tsx`

## Setup

```bash
npm install
npm run dev        # Development server
npm run lint       # Check linting
npm run typecheck  # TypeScript check
npm run build      # Production build
```

See [DEVELOPMENT.md](DEVELOPMENT.md) for detailed setup instructions.

## Quality Gates

All PRs **must pass** these checks before merge:

- [ ] `npm run typecheck` — zero errors
- [ ] `npm run lint` — zero errors
- [ ] `npm run build` — completes successfully
- [ ] Animations respect `prefers-reduced-motion`
- [ ] Both dark and light themes render correctly
- [ ] Keyboard navigation works for all interactive elements

## Branches & Commits

### Branch Strategy

- Create a topic branch off `main`
- Keep diffs focused; open separate PRs for unrelated changes

### Commit Convention

Use **conventional commits** format:

```text
<type>: <description>

[optional body]
[optional footer]
```

**Types:**

- `feat:` — New feature
- `fix:` — Bug fix
- `refactor:` — Code change (no feature/fix)
- `docs:` — Documentation only
- `style:` — Formatting (no code change)
- `test:` — Adding/updating tests

**Examples:**

```text
feat: add GradientBorder animation component
fix: correct theme toggle persistence in Safari
docs: update README with new scripts
```

## Code Style

### Naming Conventions

| Type | Convention | Example |
|------|------------|---------|
| Variables/Functions | `camelCase` | `getUserData`, `isLoading` |
| Components/Types | `PascalCase` | `Button`, `CardProps` |
| Constants/Env | `SCREAMING_SNAKE_CASE` | `API_URL`, `MAX_RETRIES` |

### TypeScript Requirements

- **Strict mode** enabled — no `any` types
- Explicit return types for exported functions
- Props interfaces for all components
- Use `unknown` with type guards when type is truly unknown

### Import Aliases

Always use the `@/*` path alias:

```typescript
// Good
import { Button } from '@/components/ui';

// Avoid
import { Button } from '../../components/ui';
```

## Accessibility Requirements

All contributions must comply with **WCAG 2.1 AA**:

- **Reduced motion:** Check `prefers-reduced-motion` via `useReducedMotion` hook
- **Keyboard navigation:** All interactive elements must be keyboard accessible
- **Focus indicators:** Use `ring-2 ring-brand-copper` for focus states
- **Color contrast:** Minimum 4.5:1 for normal text, 3:1 for large text
- **Focus trapping:** Modal/overlay components must trap focus

## Animation Standards

Per the constitution, **Framer Motion is the only permitted animation library**:

- Use shared variants from `@/lib/motionVariants.ts`
- Follow duration constants: fast (100ms), normal (200ms), slow (300ms), slower (400ms)
- Use defined easings: `smooth`, `spring`, `glass`
- Prefer GPU-accelerated properties (`transform`, `opacity`)
- Always provide instant alternatives for `prefers-reduced-motion`

## Testing

The project includes automated test infrastructure:

```bash
npm run test           # Unit tests (Vitest)
npm run test:e2e       # End-to-end tests (Playwright)
npm run test:coverage  # Coverage report
npm run test:a11y      # Accessibility tests
```

Please run relevant tests and describe what you verified in your PR.

## Pull Requests

- Include a short summary of what changed and why
- Reference related issues (e.g., "Fixes #123")
- If UI changes, add screenshots or brief description
- Ensure all quality gates pass before requesting review

## Specifications & Checklists

For significant features, review relevant specs:

- **Feature specs:** `specs/*/spec.md` — Functional requirements
- **Checklists:** `specs/*/checklists/` — Verification criteria
- **API contracts:** `specs/*/contracts/` — Component interfaces

## Reporting Issues

- Use issue templates in `.github/ISSUE_TEMPLATE/` (bug or feature)
- For security issues, see [SECURITY.md](SECURITY.md) — email `admin@zeroeffort.io`

## AI-Assisted Development

If using AI tools (Copilot, Claude, etc.), see [AGENTS.md](AGENTS.md) for:

- Repo-wide operating rules
- Tool/skill usage guidance
- Architecture cues and non-negotiables

## Questions?

- Check [SUPPORT.md](SUPPORT.md) for help options
- Email `admin@zeroeffort.io`
- Visit [zeroeffort.io](https://zeroeffort.io)
