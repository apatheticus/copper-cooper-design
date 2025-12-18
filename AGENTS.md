# Copper Cooper Runtime Guidance (All AI Agents)

> **Primary source of truth:** `.specify/memory/constitution.md`. If anything here conflicts, the constitution wins.

This file defines **repo-wide operating rules** for any AI agent (Copilot, Claude, Cursor, custom agents, etc.) making changes in this repository.

## AI Behavior Defaults

- Use available tools (repo search, memory files, specs, checklists) for context **before acting**; prefer read-only verification, then minimal precise edits.
- Keep scope to this repo; do not invent stacks, libraries, assets, or files that are not present.
- File hygiene: create/edit files with `\n` EOL, UTF-8, no trailing spaces; respect existing formatting and lint rules.
- Naming: semantic, descriptive identifiers; `camelCase` for vars/functions, `PascalCase` for components/types, `SCREAMING_SNAKE_CASE` for constants/env; avoid abbreviations unless standard.
- Safety/UX: respect `prefers-reduced-motion`, accessibility patterns, and performance constraints mandated by the constitution/spec.
- Consistency: follow the constitution first, then `specs/001-react-skeleton/spec.md`, then current code; link to sources rather than duplicating long rules.

## Tool / “Skill” Usage Guidance

- When working on any development task (specs, planning, implementation), **detect and use any relevant project guidance** (memory files, specs, checklists, reference docs, or agent capabilities/tools).
- Prioritize the **patterns and examples** defined in those repo materials over generic reasoning.
- When domain guidance applies (motion/animation, accessibility, performance, etc.), apply it explicitly.
- When choosing between approaches, prefer solutions informed by repo guidance and briefly document why alternatives were not chosen.

## Stack and Config (Mandated)

- React 19 + Vite + `@vitejs/plugin-react`; Tailwind (TS config); TypeScript strict; path alias `@/*`; **no SWC**.
- Framer Motion is the only animation library; reuse shared variants/easings from `src/lib/motionVariants.ts`.
- Router: `react-router-dom` v7; Lenis for smooth scroll; `lucide-react` icons.
- Tooling: ESLint flat config; scripts in `package.json` (`dev`, `build`, `lint`, `typecheck`, `format`, `preview`).

## Architecture Cues

- Components: `src/components/ui` (primitives), `src/components` (app-specific), `src/components/ui/charts` (chart primitives), layout/animation wrappers as needed.
- Context/hooks: `ThemeContext`, `useTheme` (persist theme, set `data-theme`, respect system); other hooks per spec.
- Lib: `motionVariants`, `utils` (cn helper, etc.). Styles via Tailwind + design tokens.

## Non‑Negotiables (See constitution/spec for detail)

- Fidelity: adhere to tokens (colors, typography, spacing, radii, shadows/glass), transitions, layout.
- Accessibility: WCAG 2.1 AA; ARIA, keyboard, focus management; honor `prefers-reduced-motion`.
- Animations: reduced-motion compliance; shared variants only; avoid ad-hoc easings/durations.
- TypeScript: no `any`; explicit return types; strict mode.
- Performance/UX: smooth scroll (Lenis), responsive breakpoints, avoid regressions noted in constitution/spec.

## Deliverables & Coverage

- Foundation components, enhanced/v5 variants, chart primitives, layout/animation wrappers per `specs/001-react-skeleton/spec.md`.
- Sample pages (e.g., Styleguide/Dashboard) and documentation as specified.
- Implement and verify against FR-001–FR-050 and success criteria in the relevant `spec.md`.

## Workflow References

- Constitution: `.specify/memory/constitution.md` (primary).
- Specs and checklists: `specs/001-react-skeleton/spec.md` and subfolders (`checklists`, `contracts`).
- Prompts/reference: `ref/prompts/*.md`, `ref/dev/*.md`, `ref/setup/*.md`.
- Follow dependency/order guidance from `ref/dev/specify-instructions.md`; use tooling as noted in setup docs.

## Quick Reminders

- Prefer linking to constitution/spec over repeating long rules; keep guidance concise to avoid context bloat.
- If unsure: constitution → `spec.md` → current code.
