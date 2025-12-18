// MSW imports - available for use when API mocking is needed
import { http, HttpResponse } from 'msw'

/**
 * MSW Request Handlers
 *
 * This file contains mock API handlers for testing.
 * The Copper Cooper application is currently a UI showcase without API calls,
 * but this setup enables future API mocking as the application evolves.
 *
 * Usage:
 * - Add handlers for any API endpoints your application uses
 * - Handlers are automatically used in tests via vitest.setup.ts
 * - Override handlers in specific tests using server.use()
 *
 * @example
 * // In a test file
 * import { server } from '../mocks/server'
 * import { http, HttpResponse } from 'msw'
 *
 * test('handles API error', async () => {
 *   server.use(
 *     http.get('/api/data', () => {
 *       return HttpResponse.json({ error: 'Not found' }, { status: 404 })
 *     })
 *   )
 *   // ... test code
 * })
 */

export const handlers = [
  // Example handler (commented out until needed):
  // http.get('/api/example', () => {
  //   return HttpResponse.json({ message: 'Hello from MSW!' })
  // }),
]
