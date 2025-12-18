/**
 * Report Data Aggregator
 * Collects and aggregates test results from Vitest, Playwright, and Lighthouse
 * FR-036: System MUST generate comprehensive HTML summary report
 */

import * as fs from 'fs'
import * as path from 'path'

/**
 * Strip ANSI escape codes from a string
 * Removes color codes like [31m, [0m, [2m, etc. that break HTML rendering
 */
function stripAnsiCodes(str: string | undefined): string {
  if (!str) return ''
  // eslint-disable-next-line no-control-regex
  return str.replace(/\x1B\[[0-9;]*[a-zA-Z]/g, '').replace(/\[([0-9;]*)m/g, '')
}
import type {
  ReportData,
  TestSuiteResults,
  TestCaseResult,
  CoverageData,
  AccessibilityResult,
  PerformanceResult,
} from './html-report-types'

/**
 * Parse Vitest JSON output to extract test results
 */
export function parseVitestResults(jsonPath: string): {
  unit?: TestSuiteResults
  component?: TestSuiteResults
  integration?: TestSuiteResults
} {
  if (!fs.existsSync(jsonPath)) {
    console.warn(`Vitest results not found at ${jsonPath}`)
    return {}
  }

  try {
    const data = JSON.parse(fs.readFileSync(jsonPath, 'utf-8'))
    const results: {
      unit?: TestSuiteResults
      component?: TestSuiteResults
      integration?: TestSuiteResults
    } = {}

    // Categorize tests based on file path
    const unitTests: TestCaseResult[] = []
    const componentTests: TestCaseResult[] = []
    const integrationTests: TestCaseResult[] = []

    for (const file of data.testResults || []) {
      const filePath = file.name || ''
      const category = categorizeTestFile(filePath)

      for (const test of file.assertionResults || []) {
        const testResult: TestCaseResult = {
          name: test.fullName || test.title || 'Unknown',
          status: mapVitestStatus(test.status),
          duration: test.duration || 0,
          error: stripAnsiCodes(test.failureMessages?.join('\n')),
          file: filePath,
        }

        switch (category) {
          case 'unit':
            unitTests.push(testResult)
            break
          case 'component':
            componentTests.push(testResult)
            break
          case 'integration':
            integrationTests.push(testResult)
            break
        }
      }
    }

    if (unitTests.length > 0) {
      results.unit = aggregateSuiteResults('Unit Tests', unitTests)
    }
    if (componentTests.length > 0) {
      results.component = aggregateSuiteResults('Component Tests', componentTests)
    }
    if (integrationTests.length > 0) {
      results.integration = aggregateSuiteResults('Integration Tests', integrationTests)
    }

    return results
  } catch (error) {
    console.error(`Error parsing Vitest results: ${error}`)
    return {}
  }
}

/**
 * Parse Playwright JSON output
 */
export function parsePlaywrightResults(jsonPath: string): TestSuiteResults | undefined {
  if (!fs.existsSync(jsonPath)) {
    console.warn(`Playwright results not found at ${jsonPath}`)
    return undefined
  }

  try {
    const data = JSON.parse(fs.readFileSync(jsonPath, 'utf-8'))
    const tests: TestCaseResult[] = []

    for (const suite of data.suites || []) {
      extractPlaywrightTests(suite, tests)
    }

    if (tests.length === 0) return undefined

    return aggregateSuiteResults('E2E Tests', tests)
  } catch (error) {
    console.error(`Error parsing Playwright results: ${error}`)
    return undefined
  }
}

/**
 * Recursively extract tests from Playwright suite structure
 */
function extractPlaywrightTests(suite: Record<string, unknown>, tests: TestCaseResult[]): void {
  // Process specs (test cases)
  for (const spec of (suite.specs as Record<string, unknown>[]) || []) {
    for (const test of (spec.tests as Record<string, unknown>[]) || []) {
      const results = (test.results as Record<string, unknown>[]) || []
      const lastResult = results[results.length - 1] || {}

      tests.push({
        name: `${suite.title} > ${spec.title}`,
        status: mapPlaywrightStatus(test.status as string),
        duration: (lastResult.duration as number) || 0,
        error: stripAnsiCodes((lastResult.error as { message?: string })?.message),
        file: suite.file as string,
      })
    }
  }

  // Process nested suites
  for (const nestedSuite of (suite.suites as Record<string, unknown>[]) || []) {
    extractPlaywrightTests(nestedSuite, tests)
  }
}

/**
 * Parse coverage data from Vitest coverage output
 */
export function parseCoverageData(coveragePath: string): CoverageData | undefined {
  const summaryPath = path.join(coveragePath, 'coverage-summary.json')

  if (!fs.existsSync(summaryPath)) {
    console.warn(`Coverage summary not found at ${summaryPath}`)
    return undefined
  }

  try {
    const data = JSON.parse(fs.readFileSync(summaryPath, 'utf-8'))
    const total = data.total || {}

    return {
      lines: {
        total: total.lines?.total || 0,
        covered: total.lines?.covered || 0,
        percentage: total.lines?.pct || 0,
      },
      branches: {
        total: total.branches?.total || 0,
        covered: total.branches?.covered || 0,
        percentage: total.branches?.pct || 0,
      },
      functions: {
        total: total.functions?.total || 0,
        covered: total.functions?.covered || 0,
        percentage: total.functions?.pct || 0,
      },
      statements: {
        total: total.statements?.total || 0,
        covered: total.statements?.covered || 0,
        percentage: total.statements?.pct || 0,
      },
    }
  } catch (error) {
    console.error(`Error parsing coverage data: ${error}`)
    return undefined
  }
}

/**
 * Parse Lighthouse JSON results
 */
export function parseLighthouseResults(lighthouseDir: string): PerformanceResult[] {
  if (!fs.existsSync(lighthouseDir)) {
    console.warn(`Lighthouse directory not found at ${lighthouseDir}`)
    return []
  }

  const results: PerformanceResult[] = []

  try {
    const files = fs.readdirSync(lighthouseDir).filter((f) => f.endsWith('.json'))

    for (const file of files) {
      const filePath = path.join(lighthouseDir, file)
      const data = JSON.parse(fs.readFileSync(filePath, 'utf-8'))

      if (data.categories && data.audits) {
        results.push({
          url: data.finalUrl || data.requestedUrl || file,
          scores: {
            performance: Math.round((data.categories.performance?.score || 0) * 100),
            accessibility: Math.round((data.categories.accessibility?.score || 0) * 100),
            bestPractices: Math.round((data.categories['best-practices']?.score || 0) * 100),
            seo: Math.round((data.categories.seo?.score || 0) * 100),
          },
          metrics: {
            fcp: Math.round(data.audits['first-contentful-paint']?.numericValue || 0),
            lcp: Math.round(data.audits['largest-contentful-paint']?.numericValue || 0),
            tbt: Math.round(data.audits['total-blocking-time']?.numericValue || 0),
            cls: data.audits['cumulative-layout-shift']?.numericValue || 0,
            tti: Math.round(data.audits['interactive']?.numericValue || 0),
          },
        })
      }
    }
  } catch (error) {
    console.error(`Error parsing Lighthouse results: ${error}`)
  }

  return results
}

/**
 * Parse accessibility results from axe output
 */
export function parseAccessibilityResults(a11yPath: string): AccessibilityResult[] {
  if (!fs.existsSync(a11yPath)) {
    console.warn(`Accessibility results not found at ${a11yPath}`)
    return []
  }

  try {
    const data = JSON.parse(fs.readFileSync(a11yPath, 'utf-8'))

    if (Array.isArray(data)) {
      return data.map((result) => ({
        route: result.url || result.route || 'Unknown',
        violations: result.violations?.length || 0,
        passes: result.passes?.length || 0,
        incomplete: result.incomplete?.length || 0,
        issues:
          result.violations?.map(
            (v: { id: string; impact: string; description: string; helpUrl?: string }) => ({
              id: v.id,
              impact: v.impact as 'critical' | 'serious' | 'moderate' | 'minor',
              description: v.description,
              helpUrl: v.helpUrl,
            })
          ) || [],
      }))
    }

    return []
  } catch (error) {
    console.error(`Error parsing accessibility results: ${error}`)
    return []
  }
}

/**
 * Aggregate all test data into ReportData structure
 */
export function aggregateReportData(options: {
  vitestResultsPath?: string
  playwrightResultsPath?: string
  coveragePath?: string
  lighthouseDir?: string
  accessibilityPath?: string
  startTime?: number
}): ReportData {
  const startTime = options.startTime || Date.now()

  // Parse individual results
  const vitestResults = options.vitestResultsPath
    ? parseVitestResults(options.vitestResultsPath)
    : {}
  const e2eResults = options.playwrightResultsPath
    ? parsePlaywrightResults(options.playwrightResultsPath)
    : undefined
  const coverage = options.coveragePath ? parseCoverageData(options.coveragePath) : undefined
  const lighthouse = options.lighthouseDir ? parseLighthouseResults(options.lighthouseDir) : []
  const accessibility = options.accessibilityPath
    ? parseAccessibilityResults(options.accessibilityPath)
    : []

  // Calculate totals
  const allSuites = [
    vitestResults.unit,
    vitestResults.component,
    vitestResults.integration,
    e2eResults,
  ].filter(Boolean) as TestSuiteResults[]

  const totalTests = allSuites.reduce((sum, s) => sum + s.passed + s.failed + s.skipped, 0)
  const passed = allSuites.reduce((sum, s) => sum + s.passed, 0)
  const failed = allSuites.reduce((sum, s) => sum + s.failed, 0)
  const skipped = allSuites.reduce((sum, s) => sum + s.skipped, 0)

  return {
    timestamp: new Date().toISOString(),
    duration: Date.now() - startTime,
    summary: {
      totalTests,
      passed,
      failed,
      skipped,
      passRate: totalTests > 0 ? (passed / totalTests) * 100 : 0,
    },
    unit: vitestResults.unit,
    component: vitestResults.component,
    integration: vitestResults.integration,
    e2e: e2eResults,
    coverage,
    accessibility: accessibility.length > 0 ? accessibility : undefined,
    performance: lighthouse.length > 0 ? lighthouse : undefined,
  }
}

// Helper functions

function categorizeTestFile(filePath: string): 'unit' | 'component' | 'integration' {
  if (filePath.includes('/unit/') || filePath.includes('\\unit\\')) {
    return 'unit'
  }
  if (filePath.includes('/integration/') || filePath.includes('\\integration\\')) {
    return 'integration'
  }
  return 'component'
}

function mapVitestStatus(status: string): 'passed' | 'failed' | 'skipped' {
  switch (status) {
    case 'passed':
      return 'passed'
    case 'failed':
      return 'failed'
    default:
      return 'skipped'
  }
}

function mapPlaywrightStatus(status: string): 'passed' | 'failed' | 'skipped' {
  switch (status) {
    case 'expected':
    case 'passed':
      return 'passed'
    case 'unexpected':
    case 'failed':
      return 'failed'
    default:
      return 'skipped'
  }
}

function aggregateSuiteResults(name: string, tests: TestCaseResult[]): TestSuiteResults {
  return {
    name,
    passed: tests.filter((t) => t.status === 'passed').length,
    failed: tests.filter((t) => t.status === 'failed').length,
    skipped: tests.filter((t) => t.status === 'skipped').length,
    duration: tests.reduce((sum, t) => sum + t.duration, 0),
    tests,
  }
}
