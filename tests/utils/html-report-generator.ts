/**
 * HTML Report Generator
 * Generates comprehensive, self-contained HTML summary reports
 * Styled with Copper Cooper design system (Syne, Plus Jakarta Sans, copper/navy)
 *
 * FR-036: System MUST generate comprehensive HTML summary report
 * FR-037: System MUST make HTML report fully self-contained
 * FR-038: System MUST style with Copper Cooper design system
 */

import * as fs from 'fs'
import * as path from 'path'

import type {
  ReportData,
  ReportConfig,
  TestSuiteResults,
  CoverageData,
  AccessibilityResult,
  PerformanceResult,
} from './html-report-types'

// Generate filename with YYYYMMDD-NN format (sequential numbering)
function generateReportFilename(outputDir: string): string {
  const now = new Date()
  const year = now.getFullYear()
  const month = String(now.getMonth() + 1).padStart(2, '0')
  const day = String(now.getDate()).padStart(2, '0')
  const dateStr = `${year}${month}${day}`

  // Find existing reports for today to determine next run number
  let runNumber = 1
  if (fs.existsSync(outputDir)) {
    const pattern = new RegExp(`^full-test-${dateStr}-(\\d{2})\\.html$`)
    const files = fs.readdirSync(outputDir)

    for (const file of files) {
      const match = file.match(pattern)
      if (match) {
        const num = parseInt(match[1], 10)
        if (num >= runNumber) {
          runNumber = num + 1
        }
      }
    }
  }

  const runStr = String(runNumber).padStart(2, '0')
  return `full-test-${dateStr}-${runStr}.html`
}

// Format duration in human-readable format
function formatDuration(ms: number): string {
  if (ms < 1000) return `${ms}ms`
  if (ms < 60000) return `${(ms / 1000).toFixed(1)}s`
  const mins = Math.floor(ms / 60000)
  const secs = Math.floor((ms % 60000) / 1000)
  return `${mins}m ${secs}s`
}

// Format percentage
function formatPercent(value: number): string {
  return `${Math.round(value)}%`
}

// Get status color class (available for future use)
function _getStatusColor(status: 'passed' | 'failed' | 'skipped'): string {
  switch (status) {
    case 'passed':
      return 'status-success'
    case 'failed':
      return 'status-error'
    case 'skipped':
      return 'status-warning'
  }
}

// Get score color based on threshold
function getScoreColor(score: number, threshold = 80): string {
  if (score >= threshold) return 'status-success'
  if (score >= threshold * 0.75) return 'status-warning'
  return 'status-error'
}

// Generate SVG ring chart for pass rate
function generateRingChart(passed: number, failed: number, skipped: number): string {
  const total = passed + failed + skipped
  if (total === 0) return ''

  const passRate = (passed / total) * 100
  const failRate = (failed / total) * 100
  const skipRate = (skipped / total) * 100

  // SVG parameters
  const size = 120
  const strokeWidth = 12
  const radius = (size - strokeWidth) / 2
  const circumference = 2 * Math.PI * radius

  // Calculate stroke dash arrays
  const passLength = (passRate / 100) * circumference
  const failLength = (failRate / 100) * circumference
  const skipLength = (skipRate / 100) * circumference

  // Calculate offsets
  const passOffset = 0
  const failOffset = -passLength
  const skipOffset = -(passLength + failLength)

  return `
    <svg class="ring-chart" viewBox="0 0 ${size} ${size}" width="${size}" height="${size}">
      <circle class="ring-bg" cx="${size / 2}" cy="${size / 2}" r="${radius}"
              stroke-width="${strokeWidth}" fill="none" />
      ${
        passed > 0
          ? `
      <circle class="ring-pass" cx="${size / 2}" cy="${size / 2}" r="${radius}"
              stroke-width="${strokeWidth}" fill="none"
              stroke-dasharray="${passLength} ${circumference}"
              stroke-dashoffset="${passOffset}"
              transform="rotate(-90 ${size / 2} ${size / 2})" />
      `
          : ''
      }
      ${
        failed > 0
          ? `
      <circle class="ring-fail" cx="${size / 2}" cy="${size / 2}" r="${radius}"
              stroke-width="${strokeWidth}" fill="none"
              stroke-dasharray="${failLength} ${circumference}"
              stroke-dashoffset="${failOffset}"
              transform="rotate(-90 ${size / 2} ${size / 2})" />
      `
          : ''
      }
      ${
        skipped > 0
          ? `
      <circle class="ring-skip" cx="${size / 2}" cy="${size / 2}" r="${radius}"
              stroke-width="${strokeWidth}" fill="none"
              stroke-dasharray="${skipLength} ${circumference}"
              stroke-dashoffset="${skipOffset}"
              transform="rotate(-90 ${size / 2} ${size / 2})" />
      `
          : ''
      }
      <text x="${size / 2}" y="${size / 2}" class="ring-text" text-anchor="middle" dy="0.35em">
        ${formatPercent(passRate)}
      </text>
    </svg>
  `
}

// Generate progress bar
function generateProgressBar(value: number, max = 100): string {
  const percent = Math.min((value / max) * 100, 100)
  const colorClass = getScoreColor(percent)
  return `
    <div class="progress-bar">
      <div class="progress-fill ${colorClass}" style="width: ${percent}%"></div>
    </div>
  `
}

// Generate test suite section
function generateTestSuiteSection(title: string, suite: TestSuiteResults | undefined): string {
  if (!suite) return ''

  const { passed, failed, skipped, duration, tests } = suite
  const total = passed + failed + skipped
  const passRate = total > 0 ? (passed / total) * 100 : 0

  return `
    <section class="card">
      <div class="card-header">
        <h3 class="card-title">${title}</h3>
        <span class="badge ${passRate === 100 ? 'badge-success' : passRate >= 80 ? 'badge-warning' : 'badge-error'}">
          ${formatPercent(passRate)} Pass Rate
        </span>
      </div>
      <div class="card-body">
        <div class="stats-row">
          <div class="stat">
            <span class="stat-value status-success">${passed}</span>
            <span class="stat-label">Passed</span>
          </div>
          <div class="stat">
            <span class="stat-value status-error">${failed}</span>
            <span class="stat-label">Failed</span>
          </div>
          <div class="stat">
            <span class="stat-value status-warning">${skipped}</span>
            <span class="stat-label">Skipped</span>
          </div>
          <div class="stat">
            <span class="stat-value">${formatDuration(duration)}</span>
            <span class="stat-label">Duration</span>
          </div>
        </div>
        ${
          failed > 0
            ? `
        <div class="failed-tests">
          <h4>Failed Tests</h4>
          <ul class="test-list">
            ${tests
              .filter((t) => t.status === 'failed')
              .map(
                (t) => `
              <li class="test-item test-failed">
                <span class="test-name">${t.name}</span>
                ${t.file ? `<span class="test-file">${t.file}</span>` : ''}
                ${t.error ? `<pre class="test-error">${escapeHtml(t.error)}</pre>` : ''}
              </li>
            `
              )
              .join('')}
          </ul>
        </div>
        `
            : ''
        }
      </div>
    </section>
  `
}

// Generate coverage section
function generateCoverageSection(coverage: CoverageData | undefined): string {
  if (!coverage) return ''

  return `
    <section class="card">
      <div class="card-header">
        <h3 class="card-title">Code Coverage</h3>
      </div>
      <div class="card-body">
        <div class="coverage-grid">
          <div class="coverage-item">
            <div class="coverage-header">
              <span class="coverage-label">Lines</span>
              <span class="coverage-value ${getScoreColor(coverage.lines.percentage, 70)}">${formatPercent(coverage.lines.percentage)}</span>
            </div>
            ${generateProgressBar(coverage.lines.percentage)}
            <span class="coverage-detail">${coverage.lines.covered}/${coverage.lines.total}</span>
          </div>
          <div class="coverage-item">
            <div class="coverage-header">
              <span class="coverage-label">Branches</span>
              <span class="coverage-value ${getScoreColor(coverage.branches.percentage, 60)}">${formatPercent(coverage.branches.percentage)}</span>
            </div>
            ${generateProgressBar(coverage.branches.percentage)}
            <span class="coverage-detail">${coverage.branches.covered}/${coverage.branches.total}</span>
          </div>
          <div class="coverage-item">
            <div class="coverage-header">
              <span class="coverage-label">Functions</span>
              <span class="coverage-value ${getScoreColor(coverage.functions.percentage, 70)}">${formatPercent(coverage.functions.percentage)}</span>
            </div>
            ${generateProgressBar(coverage.functions.percentage)}
            <span class="coverage-detail">${coverage.functions.covered}/${coverage.functions.total}</span>
          </div>
          <div class="coverage-item">
            <div class="coverage-header">
              <span class="coverage-label">Statements</span>
              <span class="coverage-value ${getScoreColor(coverage.statements.percentage, 70)}">${formatPercent(coverage.statements.percentage)}</span>
            </div>
            ${generateProgressBar(coverage.statements.percentage)}
            <span class="coverage-detail">${coverage.statements.covered}/${coverage.statements.total}</span>
          </div>
        </div>
      </div>
    </section>
  `
}

// Generate accessibility section
function generateAccessibilitySection(results: AccessibilityResult[] | undefined): string {
  if (!results || results.length === 0) return ''

  const totalViolations = results.reduce((sum, r) => sum + r.violations, 0)
  const totalPasses = results.reduce((sum, r) => sum + r.passes, 0)

  return `
    <section class="card">
      <div class="card-header">
        <h3 class="card-title">Accessibility (axe)</h3>
        <span class="badge ${totalViolations === 0 ? 'badge-success' : 'badge-error'}">
          ${totalViolations} Violations
        </span>
      </div>
      <div class="card-body">
        <div class="stats-row">
          <div class="stat">
            <span class="stat-value status-success">${totalPasses}</span>
            <span class="stat-label">Passes</span>
          </div>
          <div class="stat">
            <span class="stat-value status-error">${totalViolations}</span>
            <span class="stat-label">Violations</span>
          </div>
        </div>
        <div class="a11y-routes">
          ${results
            .map(
              (r) => `
            <div class="a11y-route ${r.violations > 0 ? 'has-violations' : ''}">
              <div class="a11y-route-header">
                <span class="a11y-route-name">${r.route}</span>
                <span class="a11y-route-count ${r.violations > 0 ? 'status-error' : 'status-success'}">
                  ${r.violations} issues
                </span>
              </div>
              ${
                r.issues.length > 0
                  ? `
              <ul class="a11y-issues">
                ${r.issues
                  .map(
                    (issue) => `
                  <li class="a11y-issue impact-${issue.impact}">
                    <span class="a11y-issue-id">${issue.id}</span>
                    <span class="a11y-issue-impact">${issue.impact}</span>
                    <span class="a11y-issue-desc">${issue.description}</span>
                  </li>
                `
                  )
                  .join('')}
              </ul>
              `
                  : ''
              }
            </div>
          `
            )
            .join('')}
        </div>
      </div>
    </section>
  `
}

// Generate performance section
function generatePerformanceSection(results: PerformanceResult[] | undefined): string {
  if (!results || results.length === 0) return ''

  return `
    <section class="card">
      <div class="card-header">
        <h3 class="card-title">Performance (Lighthouse)</h3>
      </div>
      <div class="card-body">
        ${results
          .map(
            (r) => `
          <div class="perf-result">
            <h4 class="perf-url">${r.url}</h4>
            <div class="perf-scores">
              <div class="perf-score">
                <div class="perf-score-circle ${getScoreColor(r.scores.performance, 80)}">
                  ${r.scores.performance}
                </div>
                <span class="perf-score-label">Performance</span>
              </div>
              <div class="perf-score">
                <div class="perf-score-circle ${getScoreColor(r.scores.accessibility, 85)}">
                  ${r.scores.accessibility}
                </div>
                <span class="perf-score-label">Accessibility</span>
              </div>
              <div class="perf-score">
                <div class="perf-score-circle ${getScoreColor(r.scores.bestPractices, 85)}">
                  ${r.scores.bestPractices}
                </div>
                <span class="perf-score-label">Best Practices</span>
              </div>
              <div class="perf-score">
                <div class="perf-score-circle ${getScoreColor(r.scores.seo, 80)}">
                  ${r.scores.seo}
                </div>
                <span class="perf-score-label">SEO</span>
              </div>
            </div>
            <div class="perf-metrics">
              <div class="perf-metric">
                <span class="perf-metric-value">${r.metrics.fcp}ms</span>
                <span class="perf-metric-label">FCP</span>
              </div>
              <div class="perf-metric">
                <span class="perf-metric-value">${r.metrics.lcp}ms</span>
                <span class="perf-metric-label">LCP</span>
              </div>
              <div class="perf-metric">
                <span class="perf-metric-value">${r.metrics.tbt}ms</span>
                <span class="perf-metric-label">TBT</span>
              </div>
              <div class="perf-metric">
                <span class="perf-metric-value">${r.metrics.cls.toFixed(3)}</span>
                <span class="perf-metric-label">CLS</span>
              </div>
            </div>
          </div>
        `
          )
          .join('')}
      </div>
    </section>
  `
}

// Escape HTML special characters
function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;')
}

// Generate complete HTML document
function generateHtml(data: ReportData, config: ReportConfig = {}): string {
  const { title = 'Copper Cooper Test Report', theme = 'dark' } = config
  const { summary, timestamp, duration } = data
  const reportDate = new Date(timestamp).toLocaleString()

  return `<!DOCTYPE html>
<html lang="en" data-theme="${theme}">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${title}</title>
  <style>
    /* ============================================================
      COPPER COOPER TEST REPORT - Self-Contained Styles
      Based on Copper Cooper Design System v5
      ============================================================ */

    /* Google Fonts - Embedded via base64 would be too large, using system fallbacks */
    @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;500;600;700;800&family=Plus+Jakarta+Sans:wght@300;400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap');

    /* CSS Reset */
    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

    /* Design Tokens */
    :root {
      /* Brand Colors */
      --brand-copper: #694425;
      --brand-copper-light: #8B5A2B;
      --brand-copper-dark: #4A2F1A;
      --brand-copper-glow: rgba(105, 68, 37, 0.4);
      --brand-navy: #263643;
      --brand-navy-light: #314A5C;
      --brand-slate: #1D2429;

      /* Typography */
      --font-display: 'Syne', system-ui, -apple-system, sans-serif;
      --font-body: 'Plus Jakarta Sans', system-ui, -apple-system, sans-serif;
      --font-mono: 'JetBrains Mono', 'Fira Code', monospace;

      /* Spacing */
      --space-1: 0.25rem;
      --space-2: 0.5rem;
      --space-3: 0.75rem;
      --space-4: 1rem;
      --space-5: 1.25rem;
      --space-6: 1.5rem;
      --space-8: 2rem;
      --space-10: 2.5rem;
      --space-12: 3rem;

      /* Border Radius */
      --radius-md: 0.375rem;
      --radius-lg: 0.5rem;
      --radius-xl: 0.75rem;
      --radius-2xl: 1rem;
      --radius-full: 9999px;

      /* Shadows */
      --shadow-glass: 0 0 0 1px rgba(255, 255, 255, 0.05), 0 4px 16px rgba(0, 0, 0, 0.12);

      /* Transitions */
      --transition-fast: 100ms ease-out;
      --transition-normal: 200ms ease-out;
    }

    /* Dark Theme (Default) */
    [data-theme="dark"] {
      --bg-primary: #000000;
      --bg-secondary: #0D1117;
      --bg-elevated: #1D2429;
      --bg-surface: #263643;
      --text-primary: #FFFFFF;
      --text-secondary: #D3CCCA;
      --text-tertiary: #99A8B6;
      --text-muted: #6B8A9A;
      --border-subtle: rgba(255, 255, 255, 0.06);
      --border-default: rgba(255, 255, 255, 0.1);
      --glass-bg: rgba(255, 255, 255, 0.03);
      --glass-bg-light: rgba(255, 255, 255, 0.06);
      --color-success: #10B981;
      --color-success-bg: rgba(16, 185, 129, 0.12);
      --color-warning: #F59E0B;
      --color-warning-bg: rgba(245, 158, 11, 0.12);
      --color-error: #EF4444;
      --color-error-bg: rgba(239, 68, 68, 0.12);
      --color-info: #3B82F6;
      --color-info-bg: rgba(59, 130, 246, 0.12);
    }

    /* Light Theme */
    [data-theme="light"] {
      --bg-primary: #FFFFFF;
      --bg-secondary: #F8F7F6;
      --bg-elevated: #FFFFFF;
      --bg-surface: #F4F5F7;
      --text-primary: #1D2429;
      --text-secondary: #263643;
      --text-tertiary: #4A6B7C;
      --text-muted: #6B8A9A;
      --border-subtle: rgba(0, 0, 0, 0.04);
      --border-default: rgba(0, 0, 0, 0.08);
      --glass-bg: rgba(0, 0, 0, 0.02);
      --glass-bg-light: rgba(0, 0, 0, 0.04);
      --color-success: #059669;
      --color-success-bg: rgba(16, 185, 129, 0.08);
      --color-warning: #D97706;
      --color-warning-bg: rgba(245, 158, 11, 0.08);
      --color-error: #DC2626;
      --color-error-bg: rgba(239, 68, 68, 0.08);
      --color-info: #2563EB;
      --color-info-bg: rgba(59, 130, 246, 0.08);
    }

    /* Base Styles */
    html { font-size: 16px; }
    body {
      font-family: var(--font-body);
      background: var(--bg-primary);
      color: var(--text-secondary);
      line-height: 1.5;
      min-height: 100vh;
    }

    /* Layout */
    .container {
      max-width: 1200px;
      margin: 0 auto;
      padding: var(--space-6);
    }

    /* Header */
    .report-header {
      text-align: center;
      padding: var(--space-12) 0;
      border-bottom: 1px solid var(--border-subtle);
      margin-bottom: var(--space-8);
    }

    .report-title {
      font-family: var(--font-display);
      font-size: 2.5rem;
      font-weight: 800;
      color: var(--text-primary);
      letter-spacing: -0.025em;
      margin-bottom: var(--space-2);
    }

    .report-title .copper {
      background: linear-gradient(135deg, var(--brand-copper-light), var(--brand-copper));
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
    }

    .report-meta {
      color: var(--text-muted);
      font-size: 0.875rem;
    }

    /* Summary Hero */
    .summary-hero {
      display: grid;
      grid-template-columns: auto 1fr;
      gap: var(--space-8);
      align-items: center;
      padding: var(--space-8);
      background: var(--glass-bg);
      border: 1px solid var(--border-subtle);
      border-radius: var(--radius-2xl);
      margin-bottom: var(--space-8);
    }

    .ring-chart { display: block; }
    .ring-bg { stroke: var(--glass-bg-light); }
    .ring-pass { stroke: var(--color-success); }
    .ring-fail { stroke: var(--color-error); }
    .ring-skip { stroke: var(--color-warning); }
    .ring-text {
      font-family: var(--font-display);
      font-size: 1.5rem;
      font-weight: 700;
      fill: var(--text-primary);
    }

    .summary-stats {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: var(--space-4);
    }

    .summary-stat {
      text-align: center;
      padding: var(--space-4);
      background: var(--bg-elevated);
      border-radius: var(--radius-xl);
    }

    .summary-stat-value {
      font-family: var(--font-display);
      font-size: 2rem;
      font-weight: 700;
      color: var(--text-primary);
    }

    .summary-stat-label {
      font-size: 0.75rem;
      text-transform: uppercase;
      letter-spacing: 0.1em;
      color: var(--text-muted);
      margin-top: var(--space-1);
    }

    /* Cards */
    .card {
      background: var(--glass-bg);
      border: 1px solid var(--border-subtle);
      border-radius: var(--radius-2xl);
      margin-bottom: var(--space-6);
      overflow: hidden;
    }

    .card-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: var(--space-5) var(--space-6);
      border-bottom: 1px solid var(--border-subtle);
      background: var(--glass-bg-light);
    }

    .card-title {
      font-family: var(--font-display);
      font-size: 1.125rem;
      font-weight: 600;
      color: var(--text-primary);
    }

    .card-body { padding: var(--space-6); }

    /* Badges */
    .badge {
      display: inline-flex;
      align-items: center;
      padding: var(--space-1) var(--space-3);
      font-size: 0.75rem;
      font-weight: 600;
      border-radius: var(--radius-full);
    }

    .badge-success { background: var(--color-success-bg); color: var(--color-success); }
    .badge-warning { background: var(--color-warning-bg); color: var(--color-warning); }
    .badge-error { background: var(--color-error-bg); color: var(--color-error); }
    .badge-info { background: var(--color-info-bg); color: var(--color-info); }

    /* Status Colors */
    .status-success { color: var(--color-success); }
    .status-warning { color: var(--color-warning); }
    .status-error { color: var(--color-error); }
    .status-info { color: var(--color-info); }

    /* Stats Row */
    .stats-row {
      display: flex;
      gap: var(--space-8);
      margin-bottom: var(--space-6);
    }

    .stat { text-align: center; }

    .stat-value {
      font-family: var(--font-display);
      font-size: 1.5rem;
      font-weight: 700;
      display: block;
    }

    .stat-label {
      font-size: 0.75rem;
      color: var(--text-muted);
      text-transform: uppercase;
      letter-spacing: 0.05em;
    }

    /* Progress Bar */
    .progress-bar {
      height: 8px;
      background: var(--glass-bg-light);
      border-radius: var(--radius-full);
      overflow: hidden;
      margin: var(--space-2) 0;
    }

    .progress-fill {
      height: 100%;
      border-radius: inherit;
      transition: width var(--transition-normal);
    }

    .progress-fill.status-success { background: var(--color-success); }
    .progress-fill.status-warning { background: var(--color-warning); }
    .progress-fill.status-error { background: var(--color-error); }

    /* Coverage Grid */
    .coverage-grid {
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      gap: var(--space-6);
    }

    .coverage-item { }

    .coverage-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
    }

    .coverage-label {
      font-weight: 500;
      color: var(--text-secondary);
    }

    .coverage-value {
      font-family: var(--font-display);
      font-weight: 700;
      font-size: 1.125rem;
    }

    .coverage-detail {
      font-size: 0.75rem;
      color: var(--text-muted);
    }

    /* Failed Tests */
    .failed-tests { margin-top: var(--space-6); }

    .failed-tests h4 {
      font-family: var(--font-display);
      font-size: 0.875rem;
      font-weight: 600;
      color: var(--text-primary);
      margin-bottom: var(--space-3);
    }

    .test-list {
      list-style: none;
    }

    .test-item {
      padding: var(--space-3) var(--space-4);
      background: var(--bg-elevated);
      border-radius: var(--radius-lg);
      margin-bottom: var(--space-2);
      border-left: 3px solid var(--color-error);
    }

    .test-name {
      font-weight: 500;
      color: var(--text-primary);
      display: block;
    }

    .test-file {
      font-size: 0.75rem;
      color: var(--text-muted);
      font-family: var(--font-mono);
    }

    .test-error {
      margin-top: var(--space-2);
      padding: var(--space-3);
      background: var(--color-error-bg);
      border-radius: var(--radius-md);
      font-family: var(--font-mono);
      font-size: 0.75rem;
      color: var(--color-error);
      overflow-x: auto;
      white-space: pre-wrap;
      word-break: break-word;
    }

    /* Accessibility */
    .a11y-routes { margin-top: var(--space-4); }

    .a11y-route {
      padding: var(--space-4);
      background: var(--bg-elevated);
      border-radius: var(--radius-lg);
      margin-bottom: var(--space-3);
    }

    .a11y-route.has-violations {
      border-left: 3px solid var(--color-error);
    }

    .a11y-route-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
    }

    .a11y-route-name {
      font-weight: 500;
      color: var(--text-primary);
      font-family: var(--font-mono);
    }

    .a11y-issues {
      list-style: none;
      margin-top: var(--space-3);
    }

    .a11y-issue {
      display: grid;
      grid-template-columns: auto auto 1fr;
      gap: var(--space-3);
      padding: var(--space-2) 0;
      border-top: 1px solid var(--border-subtle);
      font-size: 0.875rem;
    }

    .a11y-issue-id {
      font-family: var(--font-mono);
      font-weight: 500;
      color: var(--text-tertiary);
    }

    .a11y-issue-impact {
      font-size: 0.75rem;
      text-transform: uppercase;
      font-weight: 600;
      padding: var(--space-1) var(--space-2);
      border-radius: var(--radius-md);
    }

    .impact-critical .a11y-issue-impact { background: var(--color-error-bg); color: var(--color-error); }
    .impact-serious .a11y-issue-impact { background: var(--color-warning-bg); color: var(--color-warning); }
    .impact-moderate .a11y-issue-impact { background: var(--color-info-bg); color: var(--color-info); }
    .impact-minor .a11y-issue-impact { background: var(--glass-bg-light); color: var(--text-muted); }

    /* Performance */
    .perf-result {
      padding: var(--space-6);
      background: var(--bg-elevated);
      border-radius: var(--radius-xl);
      margin-bottom: var(--space-4);
    }

    .perf-url {
      font-family: var(--font-mono);
      font-size: 0.875rem;
      color: var(--text-tertiary);
      margin-bottom: var(--space-4);
    }

    .perf-scores {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: var(--space-4);
      margin-bottom: var(--space-6);
    }

    .perf-score { text-align: center; }

    .perf-score-circle {
      width: 64px;
      height: 64px;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      margin: 0 auto var(--space-2);
      font-family: var(--font-display);
      font-size: 1.25rem;
      font-weight: 700;
      border: 3px solid currentColor;
    }

    .perf-score-label {
      font-size: 0.75rem;
      color: var(--text-muted);
    }

    .perf-metrics {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: var(--space-4);
      padding-top: var(--space-4);
      border-top: 1px solid var(--border-subtle);
    }

    .perf-metric { text-align: center; }

    .perf-metric-value {
      font-family: var(--font-mono);
      font-size: 1rem;
      font-weight: 500;
      color: var(--text-primary);
    }

    .perf-metric-label {
      font-size: 0.625rem;
      text-transform: uppercase;
      letter-spacing: 0.1em;
      color: var(--text-muted);
    }

    /* Footer */
    .report-footer {
      text-align: center;
      padding: var(--space-8) 0;
      border-top: 1px solid var(--border-subtle);
      margin-top: var(--space-8);
      color: var(--text-muted);
      font-size: 0.75rem;
    }

    .report-footer a {
      color: var(--brand-copper-light);
      text-decoration: none;
    }

    .report-footer a:hover {
      text-decoration: underline;
    }

    /* Responsive */
    @media (max-width: 768px) {
      .summary-hero { grid-template-columns: 1fr; justify-items: center; }
      .summary-stats { grid-template-columns: repeat(2, 1fr); }
      .coverage-grid { grid-template-columns: 1fr; }
      .perf-scores, .perf-metrics { grid-template-columns: repeat(2, 1fr); }
    }
  </style>
</head>
<body>
  <div class="container">
    <header class="report-header">
      <h1 class="report-title"><span class="copper">Copper Cooper</span> Test Report</h1>
      <p class="report-meta">Generated on ${reportDate} &bull; Duration: ${formatDuration(duration)}</p>
    </header>

    <section class="summary-hero">
      ${generateRingChart(summary.passed, summary.failed, summary.skipped)}
      <div class="summary-stats">
        <div class="summary-stat">
          <span class="summary-stat-value">${summary.totalTests}</span>
          <div class="summary-stat-label">Total Tests</div>
        </div>
        <div class="summary-stat">
          <span class="summary-stat-value status-success">${summary.passed}</span>
          <div class="summary-stat-label">Passed</div>
        </div>
        <div class="summary-stat">
          <span class="summary-stat-value status-error">${summary.failed}</span>
          <div class="summary-stat-label">Failed</div>
        </div>
        <div class="summary-stat">
          <span class="summary-stat-value status-warning">${summary.skipped}</span>
          <div class="summary-stat-label">Skipped</div>
        </div>
      </div>
    </section>

    ${generateTestSuiteSection('Unit Tests', data.unit)}
    ${generateTestSuiteSection('Component Tests', data.component)}
    ${generateTestSuiteSection('Integration Tests', data.integration)}
    ${generateTestSuiteSection('End-to-End Tests', data.e2e)}
    ${generateCoverageSection(data.coverage)}
    ${generateAccessibilitySection(data.accessibility)}
    ${generatePerformanceSection(data.performance)}

    <footer class="report-footer">
      <p>Copper Cooper Test Suite &bull; <a href="https://github.com/apatheticus/copper-cooper-concept">View Repository</a></p>
    </footer>
  </div>
</body>
</html>`
}

/**
 * Generate HTML report file
 */
export function generateHtmlReport(data: ReportData, config: ReportConfig = {}): string {
  const { outputDir = 'tests/reports' } = config
  const filename = generateReportFilename(outputDir)
  const filepath = path.join(outputDir, filename)

  // Ensure output directory exists
  if (!fs.existsSync(outputDir)) {
    fs.mkdirSync(outputDir, { recursive: true })
  }

  // Generate and write HTML
  const html = generateHtml(data, config)
  fs.writeFileSync(filepath, html, 'utf-8')

  console.log(`\n📊 HTML Report generated: ${filepath}\n`)

  return filepath
}

/**
 * Create empty report data structure
 */
export function createEmptyReportData(): ReportData {
  return {
    timestamp: new Date().toISOString(),
    duration: 0,
    summary: {
      totalTests: 0,
      passed: 0,
      failed: 0,
      skipped: 0,
      passRate: 0,
    },
  }
}

export { generateHtml, generateReportFilename }
