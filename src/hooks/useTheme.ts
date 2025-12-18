/**
 * useTheme - Internal hook for theme state management
 * Per Constitution Principle VI: Theme Support
 *
 * This hook is used internally by ThemeContext.
 * Components should use useThemeContext() instead.
 *
 * @example
 * // Internal usage in ThemeContext
 * const themeValue = useTheme()
 */

import { useCallback, useEffect, useState } from 'react'

import { THEME_ATTRIBUTE, THEME_STORAGE_KEY } from '@/types'

import type { Theme, ThemeContextValue } from '@/types'

const SYSTEM_PREFERENCE_QUERY = '(prefers-color-scheme: dark)'

/**
 * Get initial theme from localStorage or system preference
 */
function getInitialTheme(): Theme {
  if (typeof window === 'undefined') return 'dark'

  // Check localStorage first
  const stored = localStorage.getItem(THEME_STORAGE_KEY) as Theme | null
  if (stored === 'light' || stored === 'dark') {
    return stored
  }

  // Fall back to system preference
  if (window.matchMedia(SYSTEM_PREFERENCE_QUERY).matches) {
    return 'dark'
  }

  return 'light'
}

/**
 * Apply theme to document root and update CSS variables
 */
function applyTheme(theme: Theme): void {
  if (typeof document === 'undefined') return

  // Apply to document root for CSS selectors
  document.documentElement.setAttribute(THEME_ATTRIBUTE, theme)

  // Also apply to body for compatibility
  document.body.setAttribute(THEME_ATTRIBUTE, theme)
}

/**
 * Internal hook for managing theme state.
 * Components should use useThemeContext() from ThemeContext instead.
 *
 * @returns ThemeContextValue with theme state and control functions
 */
export function useTheme(): ThemeContextValue {
  const [theme, setThemeState] = useState<Theme>(getInitialTheme)
  const [isInitialized, setIsInitialized] = useState(false)

  // Apply theme on mount and when theme changes
  useEffect(() => {
    applyTheme(theme)
    localStorage.setItem(THEME_STORAGE_KEY, theme)

    // Mark as initialized after first render
    if (!isInitialized) {
      setIsInitialized(true)
    }
  }, [theme, isInitialized])

  // Listen for system preference changes
  useEffect(() => {
    const mediaQuery = window.matchMedia(SYSTEM_PREFERENCE_QUERY)

    const handleSystemChange = (e: MediaQueryListEvent): void => {
      // Only update if no user preference stored
      const stored = localStorage.getItem(THEME_STORAGE_KEY)
      if (!stored) {
        setThemeState(e.matches ? 'dark' : 'light')
      }
    }

    mediaQuery.addEventListener('change', handleSystemChange)

    return () => {
      mediaQuery.removeEventListener('change', handleSystemChange)
    }
  }, [])

  const toggleTheme = useCallback((): void => {
    setThemeState((current) => (current === 'dark' ? 'light' : 'dark'))
  }, [])

  const setTheme = useCallback((newTheme: Theme): void => {
    setThemeState(newTheme)
  }, [])

  return {
    theme,
    toggleTheme,
    setTheme,
    isInitialized,
  }
}
