/**
 * HTML Report Types
 * Type definitions for comprehensive test summary report generation
 * FR-036: System MUST generate comprehensive HTML summary report
 */

export interface TestSuiteResults {
  name: string
  passed: number
  failed: number
  skipped: number
  duration: number
  tests: TestCaseResult[]
}

export interface TestCaseResult {
  name: string
  status: 'passed' | 'failed' | 'skipped'
  duration: number
  error?: string
  file?: string
}

export interface CoverageData {
  lines: { total: number; covered: number; percentage: number }
  branches: { total: number; covered: number; percentage: number }
  functions: { total: number; covered: number; percentage: number }
  statements: { total: number; covered: number; percentage: number }
}

export interface AccessibilityResult {
  route: string
  violations: number
  passes: number
  incomplete: number
  issues: AccessibilityIssue[]
}

export interface AccessibilityIssue {
  id: string
  impact: 'critical' | 'serious' | 'moderate' | 'minor'
  description: string
  helpUrl?: string
}

export interface PerformanceResult {
  url: string
  scores: {
    performance: number
    accessibility: number
    bestPractices: number
    seo: number
  }
  metrics: {
    fcp: number // First Contentful Paint
    lcp: number // Largest Contentful Paint
    tbt: number // Total Blocking Time
    cls: number // Cumulative Layout Shift
    tti: number // Time to Interactive
  }
}

export interface ReportData {
  timestamp: string
  duration: number
  summary: {
    totalTests: number
    passed: number
    failed: number
    skipped: number
    passRate: number
  }
  unit?: TestSuiteResults
  component?: TestSuiteResults
  integration?: TestSuiteResults
  e2e?: TestSuiteResults
  coverage?: CoverageData
  accessibility?: AccessibilityResult[]
  performance?: PerformanceResult[]
}

export interface ReportConfig {
  title?: string
  outputDir?: string
  theme?: 'dark' | 'light'
}
