/**
 * Lighthouse Task Reporter
 * Integrates Lighthouse CI results with the task reporting system (T063)
 *
 * This reporter parses Lighthouse CI assertion results and generates
 * tasks for performance budget failures.
 */

import { readFileSync, existsSync, readdirSync } from 'fs'
import { join } from 'path'

import { getSharedCollector } from './task-collector'

import type { TestResult, Task, Severity, Artifact } from './task-reporter-types'

/** Lighthouse assertion result from LHCI */
interface LighthouseAssertion {
  name: string
  expected: number | string
  actual: number | string
  values: number[]
  operator: string
  passed: boolean
  auditId?: string
  level: 'error' | 'warn'
  url: string
  auditTitle?: string
  auditDocumentationLink?: string
}

/** Lighthouse CI manifest entry */
interface ManifestEntry {
  url: string
  isRepresentativeRun: boolean
  htmlPath: string
  jsonPath: string
  summary: {
    performance: number
    accessibility: number
    'best-practices': number
    seo: number
    pwa?: number
  }
}

/** Lighthouse JSON report structure (partial) - used for typing parsed JSON */
interface _LighthouseReport {
  requestedUrl: string
  finalUrl: string
  categories: {
    performance: { score: number }
    accessibility: { score: number }
    'best-practices': { score: number }
    seo: { score: number }
  }
  audits: Record<
    string,
    {
      id: string
      title: string
      description: string
      score: number | null
      displayValue?: string
    }
  >
}

/**
 * Parse assertion results from Lighthouse CI output
 */
export function parseAssertionResults(lhciDir: string = '.lighthouseci'): LighthouseAssertion[] {
  const assertionPath = join(lhciDir, 'assertion-results.json')

  if (!existsSync(assertionPath)) {
    console.warn(`No Lighthouse assertion results found at ${assertionPath}`)
    return []
  }

  try {
    const content = readFileSync(assertionPath, 'utf-8')
    return JSON.parse(content) as LighthouseAssertion[]
  } catch (error) {
    console.error(`Failed to parse Lighthouse assertion results: ${error}`)
    return []
  }
}

/**
 * Parse manifest to get report locations
 */
export function parseManifest(lhciDir: string = '.lighthouseci'): ManifestEntry[] {
  const manifestPath = join(lhciDir, 'manifest.json')

  if (!existsSync(manifestPath)) {
    console.warn(`No Lighthouse manifest found at ${manifestPath}`)
    return []
  }

  try {
    const content = readFileSync(manifestPath, 'utf-8')
    return JSON.parse(content) as ManifestEntry[]
  } catch (error) {
    console.error(`Failed to parse Lighthouse manifest: ${error}`)
    return []
  }
}

/**
 * Get report artifacts for a URL
 */
function getReportArtifacts(
  url: string,
  outputDir: string = 'tests/artifacts/lighthouse'
): Artifact[] {
  const artifacts: Artifact[] = []

  if (!existsSync(outputDir)) {
    return artifacts
  }

  try {
    const files = readdirSync(outputDir)
    const urlPath = new URL(url).pathname.replace(/\//g, '-').replace(/^-/, '') || 'index'

    for (const file of files) {
      if (file.includes(urlPath) && file.endsWith('.html')) {
        artifacts.push({
          type: 'report',
          path: join(outputDir, file),
          description: `Lighthouse report for ${url}`,
        })
      }
    }
  } catch {
    // Ignore errors reading artifacts
  }

  return artifacts
}

/**
 * Determine severity based on assertion level and category
 */
function getSeverity(assertion: LighthouseAssertion): Severity {
  // Performance budget failures are Major by default
  if (assertion.name.includes('categories:performance')) {
    return 'Major'
  }

  // Accessibility failures are Critical
  if (assertion.name.includes('categories:accessibility')) {
    return 'Critical'
  }

  // Error-level assertions are Major
  if (assertion.level === 'error') {
    return 'Major'
  }

  // Warnings are Minor
  return 'Minor'
}

/**
 * Generate a human-readable issue description
 */
function generateIssue(assertion: LighthouseAssertion): string {
  const auditName = assertion.auditTitle || assertion.name
  const expected =
    typeof assertion.expected === 'number'
      ? (assertion.expected * 100).toFixed(0) + '%'
      : assertion.expected
  const actual =
    typeof assertion.actual === 'number'
      ? (assertion.actual * 100).toFixed(0) + '%'
      : assertion.actual

  return `${auditName} - Expected ${assertion.operator} ${expected}, got ${actual}`
}

/**
 * Generate a solution based on the assertion type
 */
function generateSolution(assertion: LighthouseAssertion): string {
  if (assertion.name.includes('categories:performance')) {
    return 'Investigate performance bottlenecks. Consider code splitting, lazy loading, and optimizing critical rendering path.'
  }

  if (assertion.name.includes('categories:accessibility')) {
    return 'Review accessibility audit findings in the Lighthouse report. Fix WCAG violations to meet AA compliance.'
  }

  if (assertion.name.includes('categories:best-practices')) {
    return 'Review best practices audit in Lighthouse report. Address security warnings and deprecated API usage.'
  }

  if (assertion.auditDocumentationLink) {
    return `See documentation: ${assertion.auditDocumentationLink}`
  }

  return 'Review the Lighthouse report for detailed recommendations.'
}

/**
 * Convert Lighthouse assertion failures to TestResult objects
 */
export function convertAssertionsToTestResults(
  assertions: LighthouseAssertion[],
  outputDir: string = 'tests/artifacts/lighthouse'
): TestResult[] {
  // Only process failed assertions
  const failures = assertions.filter((a) => !a.passed)

  return failures.map((assertion, index) => {
    const artifacts = getReportArtifacts(assertion.url, outputDir)

    return {
      id: `lh-${index + 1}`,
      name: `Performance Budget: ${assertion.auditTitle || assertion.name}`,
      file: `lighthouse:${assertion.url}`,
      line: 0,
      status: 'failed' as const,
      duration: 0,
      testType: 'perf' as const,
      error: {
        message: generateIssue(assertion),
        expected: String(assertion.expected),
        actual: String(assertion.actual),
      },
      artifacts,
    }
  })
}

/**
 * Generate Task objects from Lighthouse failures
 */
export function generateLighthouseTasks(
  lhciDir: string = '.lighthouseci',
  outputDir: string = 'tests/artifacts/lighthouse'
): Task[] {
  const assertions = parseAssertionResults(lhciDir)
  const failures = assertions.filter((a) => !a.passed)

  return failures.map((assertion, index) => {
    const artifacts = getReportArtifacts(assertion.url, outputDir)
    const severity = getSeverity(assertion)

    return {
      id: `PERF-${(index + 1).toString().padStart(3, '0')}`,
      title: `Performance Budget: ${assertion.auditTitle || assertion.name}`,
      severity,
      phase: 'Performance',
      issue: generateIssue(assertion),
      solution: generateSolution(assertion),
      file: assertion.url,
      line: 0,
      testType: 'perf' as const,
      artifacts,
    }
  })
}

/**
 * Integrate Lighthouse results with the shared task collector
 * Call this after running Lighthouse CI to add results to the task file
 */
export function integrateWithTaskCollector(
  lhciDir: string = '.lighthouseci',
  outputDir: string = 'tests/artifacts/lighthouse'
): void {
  const assertions = parseAssertionResults(lhciDir)
  const results = convertAssertionsToTestResults(assertions, outputDir)

  if (results.length > 0) {
    const collector = getSharedCollector()
    collector.addResults(results)
    console.log(`Added ${results.length} Lighthouse results to task collector`)
  }
}

/**
 * Check if Lighthouse CI passed all assertions
 */
export function checkLighthouseResults(lhciDir: string = '.lighthouseci'): boolean {
  const assertions = parseAssertionResults(lhciDir)
  return assertions.every((a) => a.passed)
}

/**
 * Get a summary of Lighthouse results
 */
export function getLighthouseSummary(lhciDir: string = '.lighthouseci'): {
  total: number
  passed: number
  failed: number
  warnings: number
} {
  const assertions = parseAssertionResults(lhciDir)

  return {
    total: assertions.length,
    passed: assertions.filter((a) => a.passed).length,
    failed: assertions.filter((a) => !a.passed && a.level === 'error').length,
    warnings: assertions.filter((a) => !a.passed && a.level === 'warn').length,
  }
}
