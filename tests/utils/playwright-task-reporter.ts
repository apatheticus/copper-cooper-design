/**
 * Playwright Task Reporter
 * Implements FR-030: Custom Playwright reporter for task file generation
 */

import { TaskCollector, getSharedCollector } from './task-collector'

import type { TestResult, TestType, Artifact } from './task-reporter-types'
import type {
  Reporter,
  TestCase,
  TestResult as PlaywrightTestResult,
  FullConfig,
  FullResult,
  Suite,
} from '@playwright/test/reporter'

/**
 * Determine test type from file path and test tags
 */
function getTestTypeFromPath(filePath: string, tags: string[]): TestType {
  // Check tags first
  if (tags.includes('@a11y') || tags.includes('@accessibility')) {
    return 'a11y'
  }
  if (tags.includes('@perf') || tags.includes('@performance')) {
    return 'perf'
  }

  // Check file path
  if (filePath.includes('/a11y/') || filePath.includes('\\a11y\\')) {
    return 'a11y'
  }
  if (filePath.includes('/perf/') || filePath.includes('\\perf\\')) {
    return 'perf'
  }
  if (
    filePath.includes('/journeys/') ||
    filePath.includes('\\journeys\\') ||
    filePath.includes('/e2e/') ||
    filePath.includes('\\e2e\\')
  ) {
    return 'e2e'
  }

  return 'e2e'
}

/**
 * Extract tags from test title (e.g., "@a11y" in test name)
 */
function extractTags(testCase: TestCase): string[] {
  const tags: string[] = []
  const fullTitle = testCase.title

  // Match @tag patterns
  const tagMatches = fullTitle.match(/@\w+/g)
  if (tagMatches) {
    tags.push(...tagMatches)
  }

  return tags
}

/**
 * Convert Playwright attachments to artifacts
 */
function convertAttachments(result: PlaywrightTestResult): Artifact[] | undefined {
  if (!result.attachments || result.attachments.length === 0) {
    return undefined
  }

  return result.attachments
    .filter((a) => a.path) // Only include attachments with paths
    .map((attachment) => ({
      type: getArtifactType(attachment.contentType),
      path: attachment.path ?? '',
      description: attachment.name,
    }))
}

/**
 * Map content type to artifact type
 */
function getArtifactType(contentType: string): 'screenshot' | 'trace' | 'video' | 'report' | 'log' {
  if (contentType.includes('image')) return 'screenshot'
  if (contentType.includes('video')) return 'video'
  if (contentType.includes('zip') || contentType.includes('trace')) return 'trace'
  if (contentType.includes('json') || contentType.includes('html')) return 'report'
  return 'log'
}

/**
 * Extract line number from error stack (available for enhanced error reporting)
 */
function _extractLineNumber(error?: { stack?: string }, filePath?: string): number {
  if (!error?.stack || !filePath) return 1

  const normalizedPath = filePath.replace(/\\/g, '/')
  const lines = error.stack.split('\n')

  for (const line of lines) {
    if (line.includes(normalizedPath)) {
      const match = line.match(/:(\d+)[:)]/)
      if (match) {
        return parseInt(match[1], 10)
      }
    }
  }

  return 1
}

/**
 * Convert Playwright test result to unified TestResult
 */
function convertPlaywrightResult(testCase: TestCase, result: PlaywrightTestResult): TestResult {
  const filePath = testCase.location.file
  const tags = extractTags(testCase)
  const testType = getTestTypeFromPath(filePath, tags)

  const status =
    result.status === 'passed'
      ? 'passed'
      : result.status === 'failed' || result.status === 'timedOut'
        ? 'failed'
        : 'skipped'

  const testResult: TestResult = {
    id: testCase.id,
    name: testCase.title,
    file: filePath,
    line: testCase.location.line,
    status,
    duration: result.duration,
    testType,
    artifacts: convertAttachments(result),
  }

  // Add error details if failed
  if (status === 'failed' && result.error) {
    testResult.error = {
      message: result.error.message ?? 'Test failed',
      stack: result.error.stack,
    }

    // Try to extract expected/actual from error message
    const message = result.error.message ?? ''
    const expectedMatch = message.match(/Expected:?\s*(.+?)(?:\n|$)/i)
    const actualMatch = message.match(/Received:?\s*(.+?)(?:\n|$)/i)
    if (expectedMatch) testResult.error.expected = expectedMatch[1].trim()
    if (actualMatch) testResult.error.actual = actualMatch[1].trim()
  }

  return testResult
}

/**
 * PlaywrightTaskReporter implements the Playwright Reporter interface
 * to collect test results and generate task files
 */
export default class PlaywrightTaskReporter implements Reporter {
  private collector: TaskCollector
  private results: TestResult[] = []

  constructor() {
    // Use shared collector for cross-runner aggregation
    this.collector = getSharedCollector({ outputDir: 'tests/e2e' })
  }

  onBegin(_config: FullConfig, _suite: Suite): void {
    this.results = []
    // Note: Don't call collector.init() here as it may already have
    // results from Vitest if running in combined mode
  }

  onTestEnd(testCase: TestCase, result: PlaywrightTestResult): void {
    const unifiedResult = convertPlaywrightResult(testCase, result)
    this.results.push(unifiedResult)
  }

  async onEnd(result: FullResult): Promise<void> {
    // Add all results to the collector
    this.collector.addResults(this.results)

    // Only generate task file if this is the final reporter
    // (when running Playwright standalone, not combined with Vitest)
    if (result.status !== 'interrupted') {
      await this.collector.generateTaskFile()
    }
  }

  /**
   * Print summary to console
   */
  printsToStdio(): boolean {
    return false // Let other reporters handle console output
  }
}

/**
 * Factory function for Playwright reporter configuration
 */
export function createPlaywrightTaskReporter(): new () => Reporter {
  return PlaywrightTaskReporter
}
