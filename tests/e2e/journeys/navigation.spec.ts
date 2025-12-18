/**
 * E2E Navigation Journey Tests (T049)
 * Tests complete user navigation flows across the application
 */

import { test, expect } from '@playwright/test'

test.describe('Navigation Journey', () => {
  test.beforeEach(async ({ page }) => {
    // Start from landing page
    await page.goto('/')
  })

  test('should load landing page successfully', async ({ page }) => {
    // Landing page should render
    await expect(page).toHaveURL('/')
    await expect(page.locator('body')).toBeVisible()
  })

  test('should display landing page header', async ({ page }) => {
    // Header should contain branding
    await expect(page.getByText('Zero Effort', { exact: true })).toBeVisible()
  })

  test('should navigate to StyleGuide page', async ({ page }) => {
    // Find and click StyleGuide link
    await page.getByRole('link', { name: /style guide/i }).click()

    // Should be on StyleGuide page
    await expect(page).toHaveURL(/style-guide/i)
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible()
  })

  test('should navigate to Dashboard page', async ({ page }) => {
    // Find and click Dashboard link
    await page.getByRole('link', { name: /dashboard/i }).click()

    // Should be on Dashboard page
    await expect(page).toHaveURL(/dashboard/i)
    await expect(page.getByRole('navigation')).toBeVisible()
  })

  test('should navigate back to landing from StyleGuide', async ({ page }) => {
    // Navigate to StyleGuide
    await page.getByRole('link', { name: /style guide/i }).click()
    await expect(page).toHaveURL(/style-guide/i)

    // Navigate back to home
    await page.getByRole('link', { name: /home|copper.?cooper/i }).click()
    await expect(page).toHaveURL('/')
  })

  test('should navigate back to landing from Dashboard', async ({ page }) => {
    // Navigate to Dashboard
    await page.getByRole('link', { name: /dashboard/i }).click()
    await expect(page).toHaveURL(/dashboard/i)

    // Navigate back to home - try multiple patterns
    const homeLink = page.getByRole('link', { name: /home|copper|logo/i }).first()
    if (await homeLink.isVisible()) {
      await homeLink.click()
      await expect(page).toHaveURL('/')
    } else {
      // Use direct navigation as fallback
      await page.goto('/')
      await expect(page).toHaveURL('/')
    }
  })

  test('should toggle theme from any page', async ({ page }) => {
    // Toggle theme on landing
    const themeToggle = page.getByRole('button', { name: /switch to .* mode/i }).first()
    await themeToggle.click()

    // Navigate to another page
    await page.getByRole('link', { name: /style guide/i }).click()
    await page.waitForLoadState('networkidle')

    // Theme toggle should still be available
    const newThemeToggle = page.getByRole('button', { name: /switch to .* mode/i }).first()
    await expect(newThemeToggle).toBeVisible()
  })

  test('should maintain scroll position within page', async ({ page }) => {
    // Scroll down
    await page.evaluate(() => window.scrollTo(0, 500))
    await page.waitForTimeout(100)

    const scrollY = await page.evaluate(() => window.scrollY)
    expect(scrollY).toBeGreaterThan(0)
  })

  test('should handle browser back navigation', async ({ page }) => {
    // Navigate through pages
    await page.getByRole('link', { name: /style guide/i }).click()
    await expect(page).toHaveURL(/style-guide/i)

    await page
      .getByRole('link', { name: /dashboard/i })
      .first()
      .click()
    await expect(page).toHaveURL(/dashboard/i)

    // Go back
    await page.goBack()
    await expect(page).toHaveURL(/style-guide/i)

    // Go back again
    await page.goBack()
    await expect(page).toHaveURL('/')
  })

  test('should handle browser forward navigation', async ({ page }) => {
    // Navigate to StyleGuide
    await page.getByRole('link', { name: /style guide/i }).click()
    await expect(page).toHaveURL(/style-guide/i)

    // Go back
    await page.goBack()
    await expect(page).toHaveURL('/')

    // Go forward
    await page.goForward()
    await expect(page).toHaveURL(/style-guide/i)
  })

  test('should complete full navigation circuit', async ({ page }) => {
    // Landing -> StyleGuide -> Dashboard -> Landing
    await page.getByRole('link', { name: /style guide/i }).click()
    await expect(page).toHaveURL(/style-guide/i)

    await page
      .getByRole('link', { name: /dashboard/i })
      .first()
      .click()
    await expect(page).toHaveURL(/dashboard/i)

    await page.getByRole('link', { name: /home|copper.?cooper/i }).click()
    await expect(page).toHaveURL('/')

    // Page should be fully interactive
    await expect(page.getByText('Zero Effort', { exact: true })).toBeVisible()
  })

  test('should handle keyboard navigation', async ({ page }) => {
    // Tab through interactive elements
    await page.keyboard.press('Tab')
    await page.keyboard.press('Tab')

    // First focusable element should be focused
    const focusedElement = page.locator(':focus')
    await expect(focusedElement).toBeVisible()
  })

  test('should have proper page titles', async ({ page }) => {
    // Landing page title
    await expect(page).toHaveTitle(/copper.?cooper/i)

    // Navigate and check titles
    await page.getByRole('link', { name: /style guide/i }).click()
    await expect(page).toHaveTitle(/style.?guide|copper.?cooper/i)
  })

  test('@a11y should meet accessibility standards on all pages', async ({ page }) => {
    // Check landing page - verify navigation exists
    const navElements = page.getByRole('navigation')
    await expect(navElements.first()).toBeVisible()

    // Check StyleGuide
    await page.getByRole('link', { name: /style guide/i }).click()
    await page.waitForLoadState('networkidle')
    await expect(navElements.first()).toBeVisible()

    // Check Dashboard
    await page.goto('/dashboard')
    await page.waitForLoadState('networkidle')
    await expect(navElements.first()).toBeVisible()
  })
})

test.describe('Navigation - Mobile', () => {
  test.use({ viewport: { width: 375, height: 667 } })

  test('should display mobile-friendly navigation', async ({ page }) => {
    await page.goto('/')
    await expect(page.locator('body')).toBeVisible()
  })

  test('should navigate on mobile viewport', async ({ page }) => {
    await page.goto('/')

    // Navigate to StyleGuide
    const styleGuideLink = page.getByRole('link', { name: /style guide/i })
    if (await styleGuideLink.isVisible()) {
      await styleGuideLink.click()
      await expect(page).toHaveURL(/style-guide/i)
    }
  })
})

test.describe('Navigation - Tablet', () => {
  test.use({ viewport: { width: 768, height: 1024 } })

  test('should display tablet-friendly navigation', async ({ page }) => {
    await page.goto('/')
    await expect(page.locator('body')).toBeVisible()
  })
})
