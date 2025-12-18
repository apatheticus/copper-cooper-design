/**
 * Test Data Builders and Fixtures
 *
 * This module provides factory functions and shared test data
 * for consistent test setup across the test suite.
 */

// ============================================================================
// Theme Test Data
// ============================================================================

export const themes = ['light', 'dark'] as const
export type Theme = (typeof themes)[number]

export const defaultTheme: Theme = 'dark'

// ============================================================================
// Component Props Factories
// ============================================================================

/**
 * Creates default Button props for testing
 */
export function createButtonProps(overrides: Record<string, unknown> = {}) {
  return {
    children: 'Click me',
    onClick: () => {},
    ...overrides,
  }
}

/**
 * Creates default Card props for testing
 */
export function createCardProps(overrides: Record<string, unknown> = {}) {
  return {
    children: 'Card content',
    ...overrides,
  }
}

/**
 * Creates default Input props for testing
 */
export function createInputProps(overrides: Record<string, unknown> = {}) {
  return {
    placeholder: 'Enter text...',
    ...overrides,
  }
}

// ============================================================================
// Mock Data Generators
// ============================================================================

/**
 * Generates a unique test ID
 */
let testIdCounter = 0
export function generateTestId(prefix = 'test'): string {
  return `${prefix}-${++testIdCounter}`
}

/**
 * Resets the test ID counter (call in beforeEach if needed)
 */
export function resetTestIdCounter(): void {
  testIdCounter = 0
}

// ============================================================================
// Chart Test Data
// ============================================================================

export const sampleChartData = [
  { name: 'Jan', value: 100 },
  { name: 'Feb', value: 200 },
  { name: 'Mar', value: 150 },
  { name: 'Apr', value: 300 },
  { name: 'May', value: 250 },
]

export const samplePieData = [
  { name: 'Category A', value: 400 },
  { name: 'Category B', value: 300 },
  { name: 'Category C', value: 200 },
  { name: 'Category D', value: 100 },
]

// ============================================================================
// Animation Test Helpers
// ============================================================================

/**
 * Mock for prefers-reduced-motion media query
 */
export function mockReducedMotion(prefersReduced: boolean): void {
  Object.defineProperty(window, 'matchMedia', {
    writable: true,
    value: (query: string) => ({
      matches: query === '(prefers-reduced-motion: reduce)' ? prefersReduced : false,
      media: query,
      onchange: null,
      addListener: () => {},
      removeListener: () => {},
      addEventListener: () => {},
      removeEventListener: () => {},
      dispatchEvent: () => false,
    }),
  })
}

// ============================================================================
// Accessibility Test Helpers
// ============================================================================

/**
 * Common accessibility test scenarios
 */
export const a11yScenarios = {
  buttonWithLabel: {
    role: 'button',
    name: /click me/i,
  },
  inputWithPlaceholder: {
    role: 'textbox',
    name: /enter text/i,
  },
}

// ============================================================================
// Wait Utilities
// ============================================================================

/**
 * Waits for a specified duration (use sparingly in tests)
 */
export function wait(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms))
}

/**
 * Default animation duration for waiting in tests
 */
export const ANIMATION_DURATION = 300
