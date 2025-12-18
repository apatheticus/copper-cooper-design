# Copper Cooper Runtime Guidance (Claude Memory)

> Primary source of truth: `.specify/memory/constitution.md`. If anything here conflicts, the constitution wins.

## AI Behavior Defaults
- Use available tools (Skills, MCP servers, repo memory files) for search/context before acting; prefer read-only checks, then minimal precise edits.
- Keep scope to this repo; avoid hallucinating stacks or assets not present.
- File hygiene: create/edit files with `\n` EOL, UTF-8, no trailing spaces; respect existing formatting and lint rules.
- Naming: semantic, descriptive identifiers; camelCase for vars/functions, PascalCase for components/types, SCREAMING_SNAKE for constants/env; avoid abbreviations unless standard.
- Safety: respect `prefers-reduced-motion`, accessibility patterns, and performance constraints mandated by the constitution/spec.
- Consistency: follow constitution first, then `specs/001-react-skeleton/spec.md`, then current code; link to sources rather than duplicating long rules.

## Skill Usage Guidance
- When working on any development task, including generating specifications (functional and technical), planning implementation work, and breaking down tasks, *automatically detect and invoke any relevant Claude Skills available in this project*.  
- Prioritize the guidance, instructions, patterns, and examples defined in those Skills over generic reasoning.  
- Explicitly use domain-specific Skills (such as motion animation, accessibility, performance optimization, etc.) when they are applicable to the current phase and context.  
- If a relevant Skill exists but is not automatically applied, actively reference and apply that Skill’s insights as part of reasoning and output generation.  
- When choosing between multiple approaches, prefer solutions informed by applicable Skills and document why alternatives were not chosen.

## Stack and Config (mandated)
- React 19 + Vite + @vitejs/plugin-react; Tailwind (TS config); TypeScript strict; path alias `@/*`; no SWC.
- Framer Motion is the only animation lib; reuse shared variants/easings from `src/lib/motionVariants.ts`.
- Router: react-router-dom v7; Lenis for smooth scroll; lucide-react icons.
- Tooling: ESLint flat config; scripts in `package.json` (dev, build, lint, typecheck, format, preview).

## Architecture Cues
- Components: `src/components/ui` (primitives), `.../components` (app-specific), `.../ui/charts` (chart primitives), layout/animation wrappers as needed.
- Context/hooks: `ThemeContext`, `useTheme` (persist theme, set `data-theme`, respect system); other hooks per spec.
- Lib: `motionVariants`, `utils` (cn helper, etc.). Styles via Tailwind + design tokens.

## Non-Negotiables (see constitution/spec for detail)
- Fidelity: adhere to tokens (colors, typography, spacing, radii, shadows/glass), transitions, layout.
- Accessibility: WCAG 2.1 AA; ARIA, keyboard, focus management; honor `prefers-reduced-motion`.
- Animations: reduced-motion compliance; shared variants only; avoid ad-hoc easings/durations.
- TypeScript: no `any`; explicit return types; strict mode.
- Performance/UX: smooth scroll (Lenis), responsive breakpoints, avoid regressions noted in constitution/spec.

## Deliverables & Coverage
- Foundation components, enhanced/v5 variants, chart primitives, layout/animation wrappers per `specs/001-react-skeleton/spec.md`.
- Sample pages (e.g., Styleguide/Dashboard) and documentation as specified.
- Implement and verify against FR-001–FR-050 and success criteria in `spec.md`.

## Workflow References
- Constitution: `.specify/memory/constitution.md` (primary).
- Specs and checklists: `specs/001-react-skeleton/spec.md` and subfolders (`checklists`, `contracts`).
- Prompts/reference: `ref/prompts/*.md`, `ref/dev/*.md`, `ref/setup/*.md`.
- Follow dependency/order guidance from `ref/dev/specify-instructions.md`; use slash commands/tooling as noted in setup docs.

## Quick Reminders
- Prefer linking to constitution/spec over repeating long rules; keep this file concise to avoid context bloat.
- If unsure: constitution → `spec.md` → current code.
