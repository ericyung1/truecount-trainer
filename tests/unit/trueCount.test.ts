import { describe, it, expect } from 'vitest'
import { calculateTrueCount, calculateRemainingDecks } from '../../src/core/domain/trueCount'

describe('calculateTrueCount', () => {
  describe('positive running counts', () => {
    it('should truncate toward zero for positive RC', () => {
      expect(calculateTrueCount(7, 4)).toBe(1) // 7/4 = 1.75 → 1
      expect(calculateTrueCount(8, 5)).toBe(1) // 8/5 = 1.6 → 1
      expect(calculateTrueCount(10, 3)).toBe(3) // 10/3 = 3.33 → 3
      expect(calculateTrueCount(15, 4)).toBe(3) // 15/4 = 3.75 → 3
    })

    it('should handle exact divisions', () => {
      expect(calculateTrueCount(8, 4)).toBe(2) // 8/4 = 2.0 → 2
      expect(calculateTrueCount(12, 3)).toBe(4) // 12/3 = 4.0 → 4
    })

    it('should handle small positive RC', () => {
      expect(calculateTrueCount(1, 4)).toBe(0) // 1/4 = 0.25 → 0
      expect(calculateTrueCount(2, 3)).toBe(0) // 2/3 = 0.67 → 0
    })
  })

  describe('negative running counts', () => {
    it('should truncate toward zero for negative RC', () => {
      expect(calculateTrueCount(-7, 4)).toBe(-1) // -7/4 = -1.75 → -1
      expect(calculateTrueCount(-8, 5)).toBe(-1) // -8/5 = -1.6 → -1
      expect(calculateTrueCount(-10, 3)).toBe(-3) // -10/3 = -3.33 → -3
      expect(calculateTrueCount(-15, 4)).toBe(-3) // -15/4 = -3.75 → -3
    })

    it('should handle exact negative divisions', () => {
      expect(calculateTrueCount(-8, 4)).toBe(-2) // -8/4 = -2.0 → -2
      expect(calculateTrueCount(-12, 3)).toBe(-4) // -12/3 = -4.0 → -4
    })

    it('should handle small negative RC', () => {
      expect(calculateTrueCount(-1, 4)).toBe(0) // -1/4 = -0.25 → 0
      expect(calculateTrueCount(-2, 3)).toBe(0) // -2/3 = -0.67 → 0
    })
  })

  describe('edge cases', () => {
    it('should handle zero running count', () => {
      expect(calculateTrueCount(0, 4)).toBe(0)
      expect(calculateTrueCount(0, 1.5)).toBe(0)
      expect(calculateTrueCount(0, 0.25)).toBe(0)
    })

    it('should handle very small remaining decks', () => {
      expect(calculateTrueCount(3, 0.25)).toBe(12) // 3/0.25 = 12.0 → 12
      expect(calculateTrueCount(2, 0.5)).toBe(4) // 2/0.5 = 4.0 → 4
      expect(calculateTrueCount(-3, 0.25)).toBe(-12) // -3/0.25 = -12.0 → -12
    })

    it('should handle fractional remaining decks', () => {
      expect(calculateTrueCount(5, 1.5)).toBe(3) // 5/1.5 = 3.33 → 3
      expect(calculateTrueCount(7, 2.5)).toBe(2) // 7/2.5 = 2.8 → 2
      expect(calculateTrueCount(-5, 1.5)).toBe(-3) // -5/1.5 = -3.33 → -3
    })

    it('should throw error for zero or negative remaining decks', () => {
      expect(() => calculateTrueCount(5, 0)).toThrow('Decks remaining must be greater than 0')
      expect(() => calculateTrueCount(5, -1)).toThrow('Decks remaining must be greater than 0')
    })
  })
})

describe('calculateRemainingDecks', () => {
  it('should calculate remaining decks correctly', () => {
    expect(calculateRemainingDecks(6, 0)).toBe(6)
    expect(calculateRemainingDecks(6, 2)).toBe(4)
    expect(calculateRemainingDecks(6, 4.5)).toBe(1.5)
    expect(calculateRemainingDecks(6, 5.75)).toBe(0.25)
  })

  it('should handle edge cases', () => {
    expect(calculateRemainingDecks(6, 6)).toBe(0)
    expect(calculateRemainingDecks(8, 3.5)).toBe(4.5)
  })

  it('should throw error for invalid inputs', () => {
    expect(() => calculateRemainingDecks(6, 7)).toThrow('Cannot discard more decks than total')
    expect(() => calculateRemainingDecks(4, 5)).toThrow('Cannot discard more decks than total')
  })
})
