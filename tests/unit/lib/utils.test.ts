/**
 * Unit tests for src/lib/utils.ts
 * Tests the cn() class name utility function
 */

import { describe, it, expect } from 'vitest'

import { cn } from '@/lib/utils'

describe('cn utility', () => {
  describe('basic functionality', () => {
    it('should merge single class string', () => {
      expect(cn('text-red-500')).toBe('text-red-500')
    })

    it('should merge multiple class strings', () => {
      expect(cn('text-red-500', 'bg-blue-500')).toBe('text-red-500 bg-blue-500')
    })

    it('should handle empty inputs', () => {
      expect(cn()).toBe('')
      expect(cn('')).toBe('')
    })
  })

  describe('conditional classes', () => {
    it('should filter out false values', () => {
      expect(cn('base-class', false)).toBe('base-class')
    })

    it('should filter out null values', () => {
      expect(cn('base-class', null)).toBe('base-class')
    })

    it('should filter out undefined values', () => {
      expect(cn('base-class', undefined)).toBe('base-class')
    })

    it('should handle mixed truthy and falsy values', () => {
      const isActive = true
      const isDisabled = false
      expect(cn('base', isActive && 'active', isDisabled && 'disabled')).toBe('base active')
    })
  })

  describe('tailwind class merging', () => {
    it('should merge conflicting padding classes', () => {
      expect(cn('p-4', 'p-8')).toBe('p-8')
    })

    it('should merge conflicting text color classes', () => {
      expect(cn('text-red-500', 'text-blue-500')).toBe('text-blue-500')
    })

    it('should merge conflicting background classes', () => {
      expect(cn('bg-red-500', 'bg-blue-500')).toBe('bg-blue-500')
    })

    it('should keep non-conflicting classes', () => {
      expect(cn('p-4', 'mt-2', 'text-red-500')).toBe('p-4 mt-2 text-red-500')
    })

    it('should handle responsive prefixes correctly', () => {
      expect(cn('md:p-4', 'lg:p-8')).toBe('md:p-4 lg:p-8')
    })

    it('should merge responsive prefixed conflicting classes', () => {
      expect(cn('md:p-4', 'md:p-8')).toBe('md:p-8')
    })

    it('should handle hover states correctly', () => {
      expect(cn('hover:bg-red-500', 'hover:bg-blue-500')).toBe('hover:bg-blue-500')
    })
  })

  describe('complex scenarios', () => {
    it('should handle component variant patterns', () => {
      const baseClasses = 'rounded-lg px-4 py-2 font-medium'
      const variantClasses = 'bg-primary text-white'
      const sizeClasses = 'text-sm'

      expect(cn(baseClasses, variantClasses, sizeClasses)).toBe(
        'rounded-lg px-4 py-2 font-medium bg-primary text-white text-sm'
      )
    })

    it('should allow override of base classes', () => {
      const baseClasses = 'p-4 bg-gray-100'
      const overrideClasses = 'p-8'

      expect(cn(baseClasses, overrideClasses)).toBe('bg-gray-100 p-8')
    })
  })
})
