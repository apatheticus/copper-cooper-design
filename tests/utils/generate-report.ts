#!/usr/bin/env node
/**
 * Generate HTML Report CLI
 * Standalone script to generate comprehensive test report
 * Usage: npx tsx tests/utils/generate-report.ts
 *
 * FR-036: System MUST generate comprehensive HTML summary report
 */

import * as path from 'path'
import { fileURLToPath } from 'url'

import { generateHtmlReport } from './html-report-generator'
import { aggregateReportData } from './report-data-aggregator'

// ES module compatibility - __dirname equivalent
const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

// Default paths relative to project root
const PROJECT_ROOT = path.resolve(__dirname, '../..')

const DEFAULT_PATHS = {
  vitestResults: path.join(PROJECT_ROOT, 'tests/artifacts/vitest-results.json'),
  playwrightResults: path.join(PROJECT_ROOT, 'tests/artifacts/playwright-results.json'),
  coverage: path.join(PROJECT_ROOT, 'coverage'),
  lighthouse: path.join(PROJECT_ROOT, 'tests/artifacts/lighthouse'),
  accessibility: path.join(PROJECT_ROOT, 'tests/artifacts/a11y-results.json'),
  outputDir: path.join(PROJECT_ROOT, 'tests/reports'),
}

async function main(): Promise<void> {
  console.log('\n🔄 Aggregating test results...\n')

  const startTime = Date.now()

  // Aggregate all test data
  const reportData = aggregateReportData({
    vitestResultsPath: DEFAULT_PATHS.vitestResults,
    playwrightResultsPath: DEFAULT_PATHS.playwrightResults,
    coveragePath: DEFAULT_PATHS.coverage,
    lighthouseDir: DEFAULT_PATHS.lighthouse,
    accessibilityPath: DEFAULT_PATHS.accessibility,
    startTime,
  })

  // Log summary
  console.log('📊 Test Summary:')
  console.log(`   Total: ${reportData.summary.totalTests}`)
  console.log(`   ✅ Passed: ${reportData.summary.passed}`)
  console.log(`   ❌ Failed: ${reportData.summary.failed}`)
  console.log(`   ⏭️  Skipped: ${reportData.summary.skipped}`)
  console.log(`   📈 Pass Rate: ${reportData.summary.passRate.toFixed(1)}%`)

  if (reportData.coverage) {
    console.log('\n📦 Coverage:')
    console.log(`   Lines: ${reportData.coverage.lines.percentage.toFixed(1)}%`)
    console.log(`   Branches: ${reportData.coverage.branches.percentage.toFixed(1)}%`)
  }

  if (reportData.accessibility && reportData.accessibility.length > 0) {
    const totalViolations = reportData.accessibility.reduce((sum, r) => sum + r.violations, 0)
    console.log('\n♿ Accessibility:')
    console.log(`   Routes checked: ${reportData.accessibility.length}`)
    console.log(`   Total violations: ${totalViolations}`)
  }

  if (reportData.performance && reportData.performance.length > 0) {
    console.log('\n⚡ Performance (Lighthouse):')
    for (const perf of reportData.performance) {
      console.log(
        `   ${perf.url}: Performance ${perf.scores.performance}, Accessibility ${perf.scores.accessibility}`
      )
    }
  }

  // Generate HTML report
  const reportPath = generateHtmlReport(reportData, {
    outputDir: DEFAULT_PATHS.outputDir,
    theme: 'dark',
  })

  console.log(`\n✨ Report complete!\n`)
  console.log(`   Open in browser: file://${reportPath.replace(/\\/g, '/')}\n`)
}

main().catch((error) => {
  console.error('Error generating report:', error)
  process.exit(1)
})
