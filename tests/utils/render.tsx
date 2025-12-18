import { render, RenderOptions, RenderResult } from '@testing-library/react'
import { BrowserRouter } from 'react-router-dom'

import { ThemeProvider } from '@/context/ThemeContext'

import type { ReactElement, ReactNode } from 'react'

/**
 * Custom render options extending RTL's RenderOptions
 */
interface CustomRenderOptions extends Omit<RenderOptions, 'wrapper'> {
  /** Initial route for the router (default: '/') */
  route?: string
  /** Whether to include ThemeProvider (default: true) */
  withTheme?: boolean
  /** Whether to include Router (default: true) */
  withRouter?: boolean
}

/**
 * All-in-one wrapper that includes commonly needed providers
 */
interface AllProvidersProps {
  children: ReactNode
  withTheme?: boolean
  withRouter?: boolean
}

function AllProviders({
  children,
  withTheme = true,
  withRouter = true,
}: AllProvidersProps): ReactElement {
  let element = <>{children}</>

  // Wrap with ThemeProvider if requested
  if (withTheme) {
    element = <ThemeProvider>{element}</ThemeProvider>
  }

  // Wrap with Router if requested
  if (withRouter) {
    element = <BrowserRouter>{element}</BrowserRouter>
  }

  return element
}

/**
 * Custom render function that wraps components with necessary providers
 *
 * @param ui - The React element to render
 * @param options - Custom render options
 * @returns RTL render result plus custom utilities
 *
 * @example
 * // Basic usage - includes all providers by default
 * const { getByRole } = customRender(<Button>Click me</Button>)
 *
 * @example
 * // Without router (for isolated component testing)
 * const { getByText } = customRender(<Badge>New</Badge>, { withRouter: false })
 *
 * @example
 * // With specific route
 * const { getByRole } = customRender(<Navigation />, { route: '/dashboard' })
 */
function customRender(
  ui: ReactElement,
  { route = '/', withTheme = true, withRouter = true, ...renderOptions }: CustomRenderOptions = {}
): RenderResult {
  // Set the initial route if router is enabled
  if (withRouter && route !== '/') {
    window.history.pushState({}, 'Test page', route)
  }

  const Wrapper = ({ children }: { children: ReactNode }): ReactElement => (
    <AllProviders withTheme={withTheme} withRouter={withRouter}>
      {children}
    </AllProviders>
  )

  return render(ui, { wrapper: Wrapper, ...renderOptions })
}

/**
 * Render without any providers (for testing components in isolation)
 */
function renderBare(ui: ReactElement, options?: RenderOptions): RenderResult {
  return render(ui, options)
}

/**
 * Render with only ThemeProvider (no router)
 */
function renderWithTheme(
  ui: ReactElement,
  options?: Omit<CustomRenderOptions, 'withTheme' | 'withRouter'>
): RenderResult {
  return customRender(ui, { ...options, withTheme: true, withRouter: false })
}

/**
 * Render with only Router (no theme)
 */
function renderWithRouter(
  ui: ReactElement,
  options?: Omit<CustomRenderOptions, 'withTheme' | 'withRouter'>
): RenderResult {
  return customRender(ui, { ...options, withTheme: false, withRouter: true })
}

// Re-export everything from @testing-library/react
export * from '@testing-library/react'
export { default as userEvent } from '@testing-library/user-event'

// Export custom render functions
export { customRender as render, renderBare, renderWithTheme, renderWithRouter }
