/**
 * Task Collector
 * Aggregates test results from multiple test types and generates task files
 */

import { writeFileSync } from 'fs'

/**
 * Strip ANSI escape codes from a string
 * Removes color codes like [31m, [0m, [2m, etc. that break markdown/HTML rendering
 */
function stripAnsiCodes(str: string): string {
  // eslint-disable-next-line no-control-regex
  return str.replace(/\x1B\[[0-9;]*[a-zA-Z]/g, '').replace(/\[([0-9;]*)m/g, '')
}
import { generateFilename, parseFilename } from './filename-generator'
import { generateMarkdown } from './markdown-generator'
import { defaultSeverityClassifier, assignPhase, generateSolution } from './severity-classifier'

import type {
  Task,
  TestResult,
  RunSummary,
  TaskReporterOptions,
  CoverageStats,
  Severity,
} from './task-reporter-types'

/** Default reporter options */
const DEFAULT_OPTIONS: TaskReporterOptions = {
  outputDir: 'tests/e2e',
  includeSummary: true,
  generateOnSuccess: true,
}

/**
 * TaskCollector aggregates test results and generates task files
 */
export class TaskCollector {
  private results: TestResult[] = []
  private options: TaskReporterOptions
  private startTime: Date = new Date()
  private coverage?: CoverageStats
  private outputPath: string = ''

  constructor(options: Partial<TaskReporterOptions> = {}) {
    this.options = { ...DEFAULT_OPTIONS, ...options }
  }

  /**
   * Initialize the collector for a new test run
   */
  init(): void {
    this.results = []
    this.startTime = new Date()
    this.coverage = undefined
  }

  /**
   * Add a test result to the collection
   */
  addResult(result: TestResult): void {
    this.results.push(result)
  }

  /**
   * Add multiple test results
   */
  addResults(results: TestResult[]): void {
    this.results.push(...results)
  }

  /**
   * Set coverage statistics
   */
  setCoverage(coverage: CoverageStats): void {
    this.coverage = coverage
  }

  /**
   * Get the path where the task file will be/was written
   */
  getOutputPath(): string {
    return this.outputPath
  }

  /**
   * Generate the run summary from collected results
   */
  getSummary(): RunSummary {
    const completedAt = new Date()
    const passed = this.results.filter((r) => r.status === 'passed').length
    const failed = this.results.filter((r) => r.status === 'failed').length
    const skipped = this.results.filter((r) => r.status === 'skipped').length

    return {
      totalTests: this.results.length,
      passed,
      failed,
      skipped,
      duration: completedAt.getTime() - this.startTime.getTime(),
      coverage: this.coverage,
      startedAt: this.startTime,
      completedAt,
    }
  }

  /**
   * Convert failed test results to tasks
   */
  getTasks(): Task[] {
    const failedResults = this.results.filter((r) => r.status === 'failed')
    const classifier = this.options.severityClassifier ?? defaultSeverityClassifier

    return failedResults.map((result, index) => {
      const severity: Severity = classifier(result)
      const taskId = `T${(index + 1).toString().padStart(3, '0')}`

      return {
        id: taskId,
        title: result.name,
        severity,
        phase: assignPhase(result.testType),
        issue: stripAnsiCodes(result.error?.message ?? 'Test failed without error message'),
        solution: generateSolution(result),
        file: result.file,
        line: result.line,
        testType: result.testType,
        artifacts: result.artifacts,
      }
    })
  }

  /**
   * Generate the task file and write to disk
   *
   * @returns Path to the generated file
   */
  async generateTaskFile(): Promise<string> {
    const summary = this.getSummary()
    const tasks = this.getTasks()

    // Skip generation if no failures and option is set
    if (tasks.length === 0 && !this.options.generateOnSuccess) {
      return ''
    }

    // Generate filename and get run number
    this.outputPath = generateFilename(this.options.outputDir)
    const parsed = parseFilename(this.outputPath.split(/[\\/]/).pop() ?? '')
    const runNumber = parsed?.runNumber ?? 1

    // Generate markdown content
    const content = generateMarkdown(tasks, summary, runNumber)

    // Write to file
    try {
      writeFileSync(this.outputPath, content, 'utf-8')
      console.log(`Task file generated: ${this.outputPath}`)
    } catch (error) {
      console.error(`Failed to write task file: ${error}`)
      // Don't throw - reporter errors shouldn't fail the test run
    }

    return this.outputPath
  }

  /**
   * Get count of results by status
   */
  getResultCounts(): { passed: number; failed: number; skipped: number } {
    return {
      passed: this.results.filter((r) => r.status === 'passed').length,
      failed: this.results.filter((r) => r.status === 'failed').length,
      skipped: this.results.filter((r) => r.status === 'skipped').length,
    }
  }

  /**
   * Check if all tests passed
   */
  allPassed(): boolean {
    return this.results.every((r) => r.status !== 'failed')
  }
}

/**
 * Shared collector instance for cross-runner aggregation
 * Used when running both Vitest and Playwright in the same e2e command
 */
let sharedCollector: TaskCollector | null = null

/**
 * Get or create the shared task collector
 */
export function getSharedCollector(options?: Partial<TaskReporterOptions>): TaskCollector {
  if (!sharedCollector) {
    sharedCollector = new TaskCollector(options)
  }
  return sharedCollector
}

/**
 * Reset the shared collector (for testing purposes)
 */
export function resetSharedCollector(): void {
  sharedCollector = null
}
