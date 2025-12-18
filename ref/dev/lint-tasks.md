# Lint Tasks (Plan)

## Baseline

- Command: `npm run lint` (runs `eslint . --max-warnings 0`)
- Result (initial): **FAILED** with **46 errors** (0 warnings)
- Result (after Phase 1–2 implementation): **FAILED** with **3 errors** (0 warnings)
- Result (after T011): **PASSED** (0 errors, 0 warnings)

## Phase 1 — Reproduce + Decide Policy (JS-in-src vs TS-only)

- [x] T001: Capture/attach full lint output (keep a copy in issue/PR description) and confirm the error list is stable across machines.
- [x] T002: Decide enforcement direction: **TS-only in `src/`**.
- [x] T003: Inventory JS files under `src/` and categorize them (all observed JS files had TS/TSX twins).

## Phase 2 — Fix ESLint Configuration (root cause: config scoping)

- [x] T004: Enforce TS-only lint surface area: ignore `src/**/*.js` / `src/**/*.jsx` in `eslint.config.ts`.
- [x] T005: Keep plugins scoped to TS/TSX config (no JS configs needed under TS-only policy).
- [x] T006: “Rule not found” eliminated by removing JS lint targets (the only remaining errors are TS hooks violations).
- [x] T007: Confirm `.gitignore` already prevents `src/**/*.js` from being committed; keep as guardrail.

## Phase 3 — Normalize Source Extensions (align with TS strict policy)

- [x] T008: Remove ambiguity from dual-file patterns (`.js` + `.ts/.tsx` variants): TS/TSX is the source of truth and the `src/**/*.js` duplicates were removed.

## Phase 4 — Fix True Code Issues Reported by Lint

- [x] T011: Fix `react-hooks/rules-of-hooks` violations in `ScrollCenterReveal.tsx` by making hook calls unconditional (move `useTransform` to top-level of component render flow).
- [ ] T012: Address any remaining a11y warnings/errors after the config is corrected (only after the “rule not found” issue is eliminated).

## Phase 5 — Verification (no behavior changes intended)

- [x] T013: Re-run `npm run lint` until clean (0 errors, 0 warnings).
- [x] T014: Run `npm run typecheck` to ensure conversions/config changes didn’t introduce TS regressions.
- [x] T015: Run `npm run build` to ensure Vite build still succeeds.

## Notes (why the current failures happen)

- Previously, the repo contained untracked `src/**/*.js` duplicates (ignored by git, but still picked up by ESLint when running `eslint .`).
- Under TS-only policy, removing those JS files and ignoring any future JS sources in ESLint eliminates the `no-undef`/plugin-rule-not-found noise and leaves only real TS issues.
