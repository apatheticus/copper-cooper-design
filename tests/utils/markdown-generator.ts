/**
 * Markdown Generator
 * Implements FR-008, FR-009: Task file template structure
 */

import type { RunSummary, Task, CoverageStats } from './task-reporter-types'

/** Coverage threshold configuration */
const COVERAGE_THRESHOLDS = {
  lines: 70,
  branches: 60,
}

/**
 * Generate the complete markdown task file content
 */
export function generateMarkdown(tasks: Task[], summary: RunSummary, runNumber: number): string {
  const date = formatDisplayDate(summary.startedAt)
  const sections: string[] = []

  // Header
  sections.push(generateHeader(date, runNumber))

  // Summary section
  sections.push(generateSummary(summary))

  // Tasks by severity
  sections.push(generateTasksSummary(tasks))

  // Task sections (or success message)
  if (tasks.length === 0) {
    sections.push('\n✅ All tests passed! No remediation tasks required.\n')
  } else {
    const criticalTasks = tasks.filter((t) => t.severity === 'Critical')
    const majorTasks = tasks.filter((t) => t.severity === 'Major')
    const minorTasks = tasks.filter((t) => t.severity === 'Minor')

    if (criticalTasks.length > 0) {
      sections.push(generateTaskSection('Critical', criticalTasks))
    }
    if (majorTasks.length > 0) {
      sections.push(generateTaskSection('Major', majorTasks))
    }
    if (minorTasks.length > 0) {
      sections.push(generateTaskSection('Minor', minorTasks))
    }
  }

  // Footer
  sections.push(generateFooter(summary.completedAt))

  return sections.join('\n')
}

/**
 * Generate the file header
 */
function generateHeader(date: string, runNumber: number): string {
  const runStr = runNumber.toString().padStart(2, '0')
  return `# E2E Test Results: ${date} (Run ${runStr})\n`
}

/**
 * Generate the summary section
 */
function generateSummary(summary: RunSummary): string {
  const lines: string[] = ['## Summary\n']

  lines.push(`- **Total Tests**: ${summary.totalTests}`)
  lines.push(`- **Passed**: ${summary.passed}`)
  lines.push(`- **Failed**: ${summary.failed}`)
  lines.push(`- **Skipped**: ${summary.skipped}`)
  lines.push(`- **Duration**: ${formatDuration(summary.duration)}`)

  if (summary.coverage) {
    const thresholdStatus = getCoverageStatus(summary.coverage)
    lines.push(
      `- **Coverage**: ${summary.coverage.lines.toFixed(1)}% lines, ${summary.coverage.branches.toFixed(1)}% branches ${thresholdStatus}`
    )
  }

  return lines.join('\n') + '\n'
}

/**
 * Get coverage threshold status indicator
 */
function getCoverageStatus(coverage: CoverageStats): string {
  const linesPass = coverage.lines >= COVERAGE_THRESHOLDS.lines
  const branchesPass = coverage.branches >= COVERAGE_THRESHOLDS.branches

  if (linesPass && branchesPass) {
    return '✅'
  } else if (linesPass || branchesPass) {
    return '⚠️'
  }
  return '❌'
}

/**
 * Generate the tasks summary line
 */
function generateTasksSummary(tasks: Task[]): string {
  const critical = tasks.filter((t) => t.severity === 'Critical').length
  const major = tasks.filter((t) => t.severity === 'Major').length
  const minor = tasks.filter((t) => t.severity === 'Minor').length

  return `## Tasks by Severity\n\n**Critical**: ${critical} | **Major**: ${major} | **Minor**: ${minor}\n`
}

/**
 * Generate a task section for a specific severity
 */
function generateTaskSection(severity: string, tasks: Task[]): string {
  const lines: string[] = [`\n### ${severity} Tasks\n`]

  for (const task of tasks) {
    lines.push(formatTask(task))
  }

  return lines.join('\n')
}

/**
 * Format a single task as a markdown list item
 */
function formatTask(task: Task): string {
  const lines: string[] = []

  // Main task line with checkbox
  lines.push(`- [ ] **${task.id}** [${task.severity}] ${task.title}`)

  // Issue description
  lines.push(`  - **Issue**: ${task.issue}`)

  // Recommended solution
  lines.push(`  - **Solution**: ${task.solution}`)

  // Source location
  lines.push(`  - **Source**: ${task.file}:${task.line}`)

  // Artifacts if any
  if (task.artifacts && task.artifacts.length > 0) {
    const artifactList = task.artifacts.map((a) => `[${a.type}](${a.path})`).join(', ')
    lines.push(`  - **Artifacts**: ${artifactList}`)
  }

  return lines.join('\n')
}

/**
 * Generate the footer
 */
function generateFooter(completedAt: Date): string {
  const timestamp = completedAt.toISOString()
  return `\n---\n\n*Generated at ${timestamp} by e2e test reporter*\n`
}

/**
 * Format date for display (YYYY-MM-DD)
 */
function formatDisplayDate(date: Date): string {
  return date.toISOString().slice(0, 10)
}

/**
 * Format duration in human-readable form
 */
function formatDuration(ms: number): string {
  if (ms < 1000) {
    return `${ms}ms`
  }
  if (ms < 60000) {
    return `${(ms / 1000).toFixed(1)}s`
  }
  const minutes = Math.floor(ms / 60000)
  const seconds = ((ms % 60000) / 1000).toFixed(0)
  return `${minutes}m ${seconds}s`
}
