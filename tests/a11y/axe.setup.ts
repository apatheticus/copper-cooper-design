/**
 * Axe Accessibility Testing Setup
 *
 * This module configures axe-core for accessibility testing.
 * Used by both Vitest component tests (via jest-axe) and
 * Playwright e2e tests (via @axe-core/playwright).
 */

import type { RunOptions, Spec } from 'axe-core'

/**
 * Default axe-core configuration for all tests
 *
 * Rules are configured to enforce WCAG 2.1 AA compliance
 * as required by Constitution Principle III: Accessibility First
 */
export const axeConfig: RunOptions = {
  // Run all WCAG 2.1 AA rules
  runOnly: {
    type: 'tag',
    values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'best-practice'],
  },
  // Rules to explicitly enable or configure
  rules: {
    // Color contrast is critical
    'color-contrast': { enabled: true },
    // Ensure form elements have labels
    label: { enabled: true },
    // Ensure images have alt text
    'image-alt': { enabled: true },
    // Ensure buttons have accessible names
    'button-name': { enabled: true },
    // Ensure links have accessible names
    'link-name': { enabled: true },
    // Ensure page has a main landmark
    region: { enabled: true },
    // Ensure proper heading hierarchy
    'heading-order': { enabled: true },
  },
}

/**
 * Axe configuration for component tests (Vitest + jest-axe)
 *
 * Slightly relaxed rules for isolated component testing
 * where full page context may not be available.
 */
export const axeComponentConfig: RunOptions = {
  ...axeConfig,
  rules: {
    ...axeConfig.rules,
    // Disable region rule for isolated components
    region: { enabled: false },
    // Disable landmark rules for components
    'landmark-one-main': { enabled: false },
    'landmark-unique': { enabled: false },
  },
}

/**
 * Axe configuration for e2e tests (Playwright)
 *
 * Full accessibility audit for complete pages.
 */
export const axeE2EConfig: RunOptions = {
  ...axeConfig,
  // Include all rules for full page audit
}

/**
 * Known accessibility issues to exclude from tests
 *
 * Each exclusion MUST be documented with:
 * - The rule being excluded
 * - The reason for exclusion
 * - A remediation plan and owner
 * - A target fix date
 *
 * See tests/a11y/KNOWN_ISSUES.md for details
 */
export const knownIssues: Spec[] = [
  // Example (uncomment when needed):
  // {
  //   id: 'color-contrast',
  //   selector: '.legacy-component',
  //   reason: 'Legacy component pending redesign',
  //   remediationDate: '2025-Q1',
  // },
]

/**
 * Helper to get axe config with exclusions applied
 */
export function getAxeConfig(type: 'component' | 'e2e' = 'e2e'): RunOptions {
  const baseConfig = type === 'component' ? axeComponentConfig : axeE2EConfig

  if (knownIssues.length === 0) {
    return baseConfig
  }

  return {
    ...baseConfig,
    // Note: Actual exclusion logic would be handled in the test files
    // using the AxeBuilder.exclude() method
  }
}

/**
 * WCAG 2.1 AA required success criteria reference
 *
 * Used for documentation and traceability in test reports.
 */
export const wcag21AARequirements = {
  perceivable: [
    '1.1.1 Non-text Content',
    '1.2.1 Audio-only and Video-only (Prerecorded)',
    '1.3.1 Info and Relationships',
    '1.3.2 Meaningful Sequence',
    '1.3.3 Sensory Characteristics',
    '1.4.1 Use of Color',
    '1.4.2 Audio Control',
    '1.4.3 Contrast (Minimum)',
    '1.4.4 Resize Text',
    '1.4.5 Images of Text',
  ],
  operable: [
    '2.1.1 Keyboard',
    '2.1.2 No Keyboard Trap',
    '2.4.1 Bypass Blocks',
    '2.4.2 Page Titled',
    '2.4.3 Focus Order',
    '2.4.4 Link Purpose (In Context)',
    '2.4.6 Headings and Labels',
    '2.4.7 Focus Visible',
  ],
  understandable: [
    '3.1.1 Language of Page',
    '3.2.1 On Focus',
    '3.2.2 On Input',
    '3.3.1 Error Identification',
    '3.3.2 Labels or Instructions',
  ],
  robust: ['4.1.1 Parsing', '4.1.2 Name, Role, Value'],
}
