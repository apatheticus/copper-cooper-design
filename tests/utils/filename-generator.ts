/**
 * Filename Generator
 * Implements FR-005, FR-006, FR-007: Task file naming with date and run number
 */

import { existsSync, mkdirSync, readdirSync } from 'fs'
import { join } from 'path'

/**
 * Generate a unique task filename for the current run
 *
 * Format: tasks-YYYYMMDD-##.md
 * - YYYYMMDD: Current date
 * - ##: Zero-padded run number (01, 02, etc.)
 *
 * @param outputDir - Directory where task files are stored
 * @returns Full path to the new task file
 */
export function generateFilename(outputDir: string): string {
  // Ensure output directory exists
  if (!existsSync(outputDir)) {
    mkdirSync(outputDir, { recursive: true })
  }

  // Get current date in YYYYMMDD format
  const date = new Date()
  const dateStr = formatDate(date)

  // Find existing files for today
  const existingFiles = getExistingFilesForDate(outputDir, dateStr)

  // Determine next run number
  const runNumber = getNextRunNumber(existingFiles, dateStr)
  const runStr = runNumber.toString().padStart(2, '0')

  return join(outputDir, `tasks-${dateStr}-${runStr}.md`)
}

/**
 * Format date as YYYYMMDD
 */
function formatDate(date: Date): string {
  const year = date.getFullYear()
  const month = (date.getMonth() + 1).toString().padStart(2, '0')
  const day = date.getDate().toString().padStart(2, '0')
  return `${year}${month}${day}`
}

/**
 * Get list of existing task files for a given date
 */
function getExistingFilesForDate(outputDir: string, dateStr: string): string[] {
  try {
    const files = readdirSync(outputDir)
    return files.filter((f) => f.startsWith(`tasks-${dateStr}-`) && f.endsWith('.md')).sort()
  } catch {
    return []
  }
}

/**
 * Determine the next run number based on existing files
 */
function getNextRunNumber(existingFiles: string[], dateStr: string): number {
  if (existingFiles.length === 0) {
    return 1
  }

  const lastFile = existingFiles[existingFiles.length - 1]
  const pattern = new RegExp(`tasks-${dateStr}-(\\d{2})\\.md`)
  const match = lastFile.match(pattern)

  if (match) {
    return parseInt(match[1], 10) + 1
  }

  return 1
}

/**
 * Parse a task filename to extract date and run number
 *
 * @param filename - Filename to parse (e.g., tasks-20251214-01.md)
 * @returns Parsed components or null if invalid format
 */
export function parseFilename(filename: string): { date: string; runNumber: number } | null {
  const match = filename.match(/tasks-(\d{8})-(\d{2})\.md/)
  if (!match) {
    return null
  }

  return {
    date: match[1],
    runNumber: parseInt(match[2], 10),
  }
}

/**
 * Get the most recent task file in a directory
 *
 * @param outputDir - Directory to search
 * @returns Path to most recent file, or null if none exist
 */
export function getMostRecentTaskFile(outputDir: string): string | null {
  try {
    const files = readdirSync(outputDir)
      .filter((f) => f.startsWith('tasks-') && f.endsWith('.md'))
      .sort()

    if (files.length === 0) {
      return null
    }

    return join(outputDir, files[files.length - 1])
  } catch {
    return null
  }
}
