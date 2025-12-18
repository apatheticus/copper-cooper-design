/**
 * Vitest Task Reporter
 * Implements FR-028: Custom Vitest reporter for task file generation
 */

import { TaskCollector, getSharedCollector } from './task-collector'

import type { TestResult, TestType, CoverageStats } from './task-reporter-types'
import type { Reporter, File, Task as VitestTask, Vitest } from 'vitest'

/**
 * Determine test type from file path
 */
function getTestTypeFromPath(filePath: string): TestType {
  if (filePath.includes('/unit/') || filePath.includes('\\unit\\')) {
    return 'unit'
  }
  if (filePath.includes('/components/') || filePath.includes('\\components\\')) {
    return 'component'
  }
  if (filePath.includes('/integration/') || filePath.includes('\\integration\\')) {
    return 'integration'
  }
  if (filePath.includes('/a11y/') || filePath.includes('\\a11y\\')) {
    return 'a11y'
  }
  if (filePath.includes('/perf/') || filePath.includes('\\perf\\')) {
    return 'perf'
  }
  // Default to component for tests/ files
  return 'component'
}

/**
 * Extract line number from error stack
 */
function extractLineNumber(stack?: string, filePath?: string): number {
  if (!stack || !filePath) return 1

  // Normalize the file path for matching
  const normalizedPath = filePath.replace(/\\/g, '/')

  // Look for the file in the stack trace
  const lines = stack.split('\n')
  for (const line of lines) {
    if (line.includes(normalizedPath)) {
      // Match patterns like ":42:" or ":42)"
      const match = line.match(/:(\d+)[:)]/)
      if (match) {
        return parseInt(match[1], 10)
      }
    }
  }

  return 1
}

/**
 * Convert Vitest task to unified TestResult
 */
function convertVitestTask(task: VitestTask, filePath: string): TestResult | null {
  // Skip non-test tasks (suites, etc.)
  if (task.type !== 'test') return null

  const result = task.result
  if (!result) return null

  const testType = getTestTypeFromPath(filePath)
  const status = result.state === 'pass' ? 'passed' : result.state === 'fail' ? 'failed' : 'skipped'

  const testResult: TestResult = {
    id: task.id,
    name: task.name,
    file: filePath,
    line: 1,
    status,
    duration: result.duration ?? 0,
    testType,
  }

  // Add error details if failed
  if (status === 'failed' && result.errors && result.errors.length > 0) {
    const error = result.errors[0]
    testResult.error = {
      message: error.message ?? 'Unknown error',
      stack: error.stack,
    }
    testResult.line = extractLineNumber(error.stack, filePath)

    // Extract expected/actual from diff if available
    if (error.diff) {
      // Vitest error diff format varies, try to extract values
      const expectedMatch = error.diff.match(/Expected:?\s*(.+?)(?:\n|$)/i)
      const actualMatch = error.diff.match(/Received:?\s*(.+?)(?:\n|$)/i)
      if (expectedMatch) testResult.error.expected = expectedMatch[1].trim()
      if (actualMatch) testResult.error.actual = actualMatch[1].trim()
    }
  }

  return testResult
}

/**
 * Recursively collect all tasks from a file
 */
function collectTasks(tasks: readonly VitestTask[], filePath: string): TestResult[] {
  const results: TestResult[] = []

  for (const task of tasks) {
    if (task.type === 'test') {
      const result = convertVitestTask(task, filePath)
      if (result) results.push(result)
    } else if (task.type === 'suite' && 'tasks' in task) {
      // Recursively collect from nested suites
      results.push(...collectTasks(task.tasks, filePath))
    }
  }

  return results
}

/**
 * VitestTaskReporter implements the Vitest Reporter interface
 * to collect test results and generate task files
 */
export default class VitestTaskReporter implements Reporter {
  private collector: TaskCollector
  private ctx?: Vitest

  constructor() {
    // Use shared collector for cross-runner aggregation
    this.collector = getSharedCollector({ outputDir: 'tests/e2e' })
  }

  onInit(ctx: Vitest): void {
    this.ctx = ctx
    this.collector.init()
  }

  onFinished(files?: File[], errors?: unknown[]): void {
    if (!files) return

    // Collect results from all test files
    for (const file of files) {
      const results = collectTasks(file.tasks, file.filepath)
      this.collector.addResults(results)
    }

    // Extract coverage if available
    const coverage = this.extractCoverage()
    if (coverage) {
      this.collector.setCoverage(coverage)
    }

    // Log any global errors
    if (errors && errors.length > 0) {
      console.error('Test runner errors:', errors)
    }

    // Generate the task file
    this.collector.generateTaskFile().catch((err) => {
      console.error('Failed to generate task file:', err)
    })
  }

  /**
   * Extract coverage statistics from Vitest context
   */
  private extractCoverage(): CoverageStats | undefined {
    // Coverage is typically available after the run completes
    // This is a simplified extraction - actual implementation may vary
    // based on how coverage is configured
    if (!this.ctx?.config.coverage.enabled) {
      return undefined
    }

    // Coverage data would be extracted from the coverage provider
    // For now, return undefined and let the actual coverage report handle it
    return undefined
  }
}
