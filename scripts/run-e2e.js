#!/usr/bin/env node
/**
 * E2E Test Runner
 * Runs all test suites and always generates the HTML report at the end,
 * regardless of whether individual test suites pass or fail.
 */

import { execSync } from 'child_process'

const commands = [
  { name: 'Unit Tests + Coverage', cmd: 'npm run test:coverage' },
  { name: 'E2E Tests', cmd: 'npm run test:e2e' },
]

// Add performance tests if LHCI is enabled
if (process.env.LHCI !== 'false') {
  commands.push({ name: 'Performance Tests', cmd: 'npm run test:perf' })
}

let hasFailures = false

console.log('🚀 Starting E2E Test Suite\n')

for (const { name, cmd } of commands) {
  console.log(`\n📋 Running: ${name}`)
  console.log('─'.repeat(50))

  try {
    execSync(cmd, { stdio: 'inherit' })
    console.log(`✅ ${name} passed\n`)
  } catch {
    console.log(`❌ ${name} failed\n`)
    hasFailures = true
  }
}

// Always generate the HTML report
console.log('\n📊 Generating HTML Report')
console.log('─'.repeat(50))

try {
  execSync('npm run report:html', { stdio: 'inherit' })
  console.log('\n✅ Report generated successfully')
} catch {
  console.log('\n❌ Report generation failed')
  hasFailures = true
}

// Exit with appropriate code
process.exit(hasFailures ? 1 : 0)
