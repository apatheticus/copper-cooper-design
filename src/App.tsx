/**
 * App - Root application component
 * Per Constitution Principle VI: Theme Support
 *
 * Provides ThemeProvider context and routing configuration.
 *
 * @example
 * // In main.tsx
 * <StrictMode>
 *   <App />
 * </StrictMode>
 */

import { Routes, Route } from 'react-router-dom'

import { ThemeProvider } from '@/context/ThemeContext'
import { Landing, StyleGuidePage, DashboardPage } from '@/pages'

import '@/styles/globals.css'

import type { JSX } from 'react'

/**
 * Root application component.
 * Wraps the app with ThemeProvider and sets up routing.
 * Note: BrowserRouter is provided in main.tsx
 */
export default function App(): JSX.Element {
  return (
    <ThemeProvider>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/style-guide" element={<StyleGuidePage />} />
        <Route path="/dashboard" element={<DashboardPage />} />
      </Routes>
    </ThemeProvider>
  )
}
