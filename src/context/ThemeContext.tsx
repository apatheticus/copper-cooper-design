/**
 * ThemeContext - Provider and consumer for theme state
 * Per Constitution Principle VI: Theme Support
 *
 * @example
 * // Wrap app with ThemeProvider
 * <ThemeProvider>
 *   <App />
 * </ThemeProvider>
 *
 * // Access theme in components
 * const { theme, toggleTheme, setTheme } = useThemeContext()
 */

import { createContext, useContext } from 'react'

import { useTheme } from '@/hooks/useTheme'

import type { ThemeContextValue } from '@/types'
import type { ReactNode, JSX } from 'react'

const ThemeContext = createContext<ThemeContextValue | null>(null)

export interface ThemeProviderProps {
  /** Child components that will have access to theme context */
  children: ReactNode
}

/**
 * Provider component that enables theme context for all children.
 * Must be placed at the root of the application.
 *
 * @example
 * <ThemeProvider>
 *   <App />
 * </ThemeProvider>
 */
export function ThemeProvider({ children }: ThemeProviderProps): JSX.Element {
  const value = useTheme()

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
}

/**
 * Hook to access theme context.
 * Must be used within a ThemeProvider.
 *
 * @throws Error if used outside of ThemeProvider
 *
 * @example
 * function ThemeToggleButton() {
 *   const { theme, toggleTheme } = useThemeContext()
 *   return (
 *     <button onClick={toggleTheme}>
 *       Current: {theme}
 *     </button>
 *   )
 * }
 */
// eslint-disable-next-line react-refresh/only-export-components
export function useThemeContext(): ThemeContextValue {
  const context = useContext(ThemeContext)

  if (!context) {
    throw new Error(
      'useThemeContext must be used within a ThemeProvider. ' +
        'Wrap your app with <ThemeProvider> to fix this error.'
    )
  }

  return context
}

// Re-export types for convenience
export type { ThemeContextValue } from '@/types'
