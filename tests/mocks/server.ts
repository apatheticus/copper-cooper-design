import { setupServer } from 'msw/node'

import { handlers } from './handlers'

/**
 * MSW Server for Node.js (Vitest) tests
 *
 * This server intercepts network requests during tests and responds
 * with mock data defined in handlers.ts
 *
 * Lifecycle is managed in tests/setup/vitest.setup.ts:
 * - beforeAll: server.listen()
 * - afterEach: server.resetHandlers()
 * - afterAll: server.close()
 */
export const server = setupServer(...handlers)
