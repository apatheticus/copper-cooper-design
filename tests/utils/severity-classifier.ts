/**
 * Severity Classifier
 * Implements FR-008a: Severity classification for test failures
 */

import type { Severity, TestResult, TestType } from './task-reporter-types'

/**
 * Default severity classification rules per contracts/task-reporter.md
 *
 * Classification logic:
 * - Critical: blocks release (e2e, a11y, security-related)
 * - Major: should fix (component, integration, perf)
 * - Minor: nice to fix (unit tests)
 */
export function defaultSeverityClassifier(result: TestResult): Severity {
  const { testType, error } = result

  // Critical: blocks release
  if (testType === 'e2e') return 'Critical'
  if (testType === 'a11y') return 'Critical'

  // Security-related errors are always critical
  if (error?.message?.toLowerCase().includes('security')) return 'Critical'
  if (error?.message?.toLowerCase().includes('xss')) return 'Critical'
  if (error?.message?.toLowerCase().includes('injection')) return 'Critical'

  // Major: should fix
  if (testType === 'component') return 'Major'
  if (testType === 'integration') return 'Major'
  if (testType === 'perf') return 'Major'

  // Minor: nice to fix (unit tests and anything else)
  return 'Minor'
}

/**
 * Assign implementation phase based on test type
 */
export function assignPhase(testType: TestType): string {
  switch (testType) {
    case 'unit':
    case 'component':
    case 'integration':
    case 'e2e':
    case 'a11y':
      return 'Implementation'
    case 'perf':
      return 'Performance'
    default:
      return 'Other'
  }
}

/**
 * Generate a recommended solution based on test type and error
 */
export function generateSolution(result: TestResult): string {
  const { testType, error } = result

  if (!error) {
    return 'Investigate test failure and fix underlying issue.'
  }

  const message = error.message.toLowerCase()

  // Accessibility-specific solutions
  if (testType === 'a11y') {
    if (message.includes('color-contrast')) {
      return 'Adjust text/background colors to meet WCAG 2.1 AA contrast ratio (4.5:1 for normal text, 3:1 for large text).'
    }
    if (message.includes('aria')) {
      return 'Add or fix ARIA attributes to provide proper accessibility semantics.'
    }
    if (message.includes('keyboard')) {
      return 'Ensure all interactive elements are keyboard accessible with visible focus indicators.'
    }
    if (message.includes('label')) {
      return 'Add accessible labels to form controls using aria-label, aria-labelledby, or associated label elements.'
    }
    return 'Fix accessibility violation to meet WCAG 2.1 AA compliance.'
  }

  // Performance-specific solutions
  if (testType === 'perf') {
    if (message.includes('lcp') || message.includes('largest contentful paint')) {
      return 'Optimize LCP by preloading critical resources, optimizing images, or reducing render-blocking resources.'
    }
    if (message.includes('cls') || message.includes('cumulative layout shift')) {
      return 'Reduce CLS by setting explicit dimensions on images/embeds and avoiding dynamic content injection above the fold.'
    }
    if (message.includes('fid') || message.includes('first input delay')) {
      return 'Improve FID by breaking up long tasks, optimizing JavaScript execution, and using web workers for heavy computation.'
    }
    return 'Optimize performance to meet Lighthouse budget thresholds.'
  }

  // E2E-specific solutions
  if (testType === 'e2e') {
    if (message.includes('timeout')) {
      return 'Increase timeout or optimize page load time. Check for network issues or slow API responses.'
    }
    if (message.includes('not found') || message.includes('unable to find')) {
      return 'Verify element selector and ensure component renders correctly. Check for conditional rendering issues.'
    }
    return 'Debug the user journey and fix the failing step. Check browser console for errors.'
  }

  // Component/Integration solutions
  if (testType === 'component' || testType === 'integration') {
    if (error.expected && error.actual) {
      return `Update component to render expected output. Expected: ${error.expected}, Actual: ${error.actual}`
    }
    if (message.includes('not found')) {
      return 'Verify component rendering and check that required props are passed correctly.'
    }
    return 'Review component logic and fix the failing assertion.'
  }

  // Unit test solutions
  if (testType === 'unit') {
    if (error.expected && error.actual) {
      return `Fix function logic. Expected: ${error.expected}, Actual: ${error.actual}`
    }
    return 'Review function implementation and fix the failing assertion.'
  }

  return 'Investigate test failure and implement necessary fix.'
}
