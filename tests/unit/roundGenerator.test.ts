import { describe, it, expect, vi } from 'vitest'
import { generateGameRound, validatePrecision } from '../../src/core/domain/roundGenerator'
// import type { Precision } from '../../src/core/types'

describe('generateGameRound', () => {
  describe('precision validation', () => {
    it('should generate decks discarded at 0.5 precision', () => {
      // Run multiple times to test randomness
      for (let i = 0; i < 50; i++) {
        const round = generateGameRound(0.5)
        expect(validatePrecision(round.decksDiscarded, 0.5)).toBe(true)
      }
    })

    it('should generate decks discarded at 0.25 precision', () => {
      // Run multiple times to test randomness
      for (let i = 0; i < 50; i++) {
        const round = generateGameRound(0.25)
        expect(validatePrecision(round.decksDiscarded, 0.25)).toBe(true)
      }
    })
  })

  describe('deck constraints', () => {
    it('should never generate zero remaining decks', () => {
      for (let i = 0; i < 100; i++) {
        const round = generateGameRound(0.25)
        expect(round.decksRemaining).toBeGreaterThan(0)
      }
    })

    it('should maintain minimum remaining decks of 0.25', () => {
      for (let i = 0; i < 100; i++) {
        const round = generateGameRound(0.25)
        expect(round.decksRemaining).toBeGreaterThanOrEqual(0.25)
      }
    })

    it('should generate valid deck ranges', () => {
      for (let i = 0; i < 50; i++) {
        const round = generateGameRound(0.5)
        expect(round.decksDiscarded).toBeGreaterThanOrEqual(0)
        expect(round.decksDiscarded).toBeLessThanOrEqual(5.75) // 6 - 0.25 min remaining
        expect(round.decksRemaining).toBeGreaterThan(0)
        expect(round.decksRemaining).toBeLessThanOrEqual(6)
        expect(Math.abs(round.decksRemaining - (6 - round.decksDiscarded))).toBeLessThan(0.001)
      }
    })
  })

  describe('running count generation', () => {
    it('should generate running counts in reasonable range', () => {
      for (let i = 0; i < 50; i++) {
        const round = generateGameRound(0.5)
        expect(round.runningCount).toBeGreaterThanOrEqual(-20)
        expect(round.runningCount).toBeLessThanOrEqual(20)
        expect(Number.isInteger(round.runningCount)).toBe(true)
      }
    })
  })

  describe('true count calculation', () => {
    it('should calculate expected true count correctly', () => {
      // Mock Math.random to get predictable results
      const originalRandom = Math.random
      
      // Test case: RC=8, decks_discarded=2 (remaining=4) → TC=2
      vi.spyOn(Math, 'random')
        .mockReturnValueOnce(0.7) // RC: 0.7 * 41 - 20 = 8.7 → 8
        .mockReturnValueOnce(0.4) // discarded: 0.4 * (5.75/0.5) = 4.6 → 2.0

      const round = generateGameRound(0.5)
      expect(round.runningCount).toBe(8)
      expect(round.decksDiscarded).toBe(2)
      expect(round.decksRemaining).toBe(4)
      expect(round.expectedTrueCount).toBe(2) // 8/4 = 2

      Math.random = originalRandom
    })

    it('should handle negative running counts', () => {
      const originalRandom = Math.random
      
      // Test case: RC=-7, decks_discarded=1.5 (remaining=4.5) → TC=-1
      vi.spyOn(Math, 'random')
        .mockReturnValueOnce(0.32) // RC: 0.32 * 41 - 20 = -6.88 → -7 (floor)
        .mockReturnValueOnce(0.26) // discarded: 0.26 * (5.75/0.5) = 3 → 1.5

      const round = generateGameRound(0.5)
      expect(round.runningCount).toBe(-7)
      expect(round.decksDiscarded).toBe(1.5)
      expect(round.decksRemaining).toBe(4.5)
      expect(round.expectedTrueCount).toBe(-1) // -7/4.5 = -1.55 → -1

      Math.random = originalRandom
    })
  })

  describe('round validity', () => {
    it('should generate valid game rounds', () => {
      for (let i = 0; i < 20; i++) {
        const round = generateGameRound(0.25)
        
        // Check all required properties exist
        expect(typeof round.runningCount).toBe('number')
        expect(typeof round.decksDiscarded).toBe('number')
        expect(typeof round.decksRemaining).toBe('number')
        expect(typeof round.expectedTrueCount).toBe('number')
        
        // Check mathematical consistency
        expect(Math.abs(round.decksRemaining - (6 - round.decksDiscarded))).toBeLessThan(0.001)
      }
    })
  })
})

describe('validatePrecision', () => {
  it('should validate 0.5 precision correctly', () => {
    expect(validatePrecision(0, 0.5)).toBe(true)
    expect(validatePrecision(0.5, 0.5)).toBe(true)
    expect(validatePrecision(1.0, 0.5)).toBe(true)
    expect(validatePrecision(2.5, 0.5)).toBe(true)
    expect(validatePrecision(5.5, 0.5)).toBe(true)
    
    expect(validatePrecision(0.25, 0.5)).toBe(false)
    expect(validatePrecision(0.75, 0.5)).toBe(false)
    expect(validatePrecision(1.25, 0.5)).toBe(false)
  })

  it('should validate 0.25 precision correctly', () => {
    expect(validatePrecision(0, 0.25)).toBe(true)
    expect(validatePrecision(0.25, 0.25)).toBe(true)
    expect(validatePrecision(0.5, 0.25)).toBe(true)
    expect(validatePrecision(0.75, 0.25)).toBe(true)
    expect(validatePrecision(1.0, 0.25)).toBe(true)
    expect(validatePrecision(2.75, 0.25)).toBe(true)
    
    expect(validatePrecision(0.1, 0.25)).toBe(false)
    expect(validatePrecision(0.3, 0.25)).toBe(false)
    expect(validatePrecision(1.1, 0.25)).toBe(false)
  })

  it('should handle floating point precision issues', () => {
    // Test numbers that might have floating point representation issues
    expect(validatePrecision(0.1 + 0.4, 0.5)).toBe(true) // 0.1 + 0.4 = 0.5 (but might be 0.49999...)
    expect(validatePrecision(0.25 * 3, 0.25)).toBe(true) // 0.75
  })
})
