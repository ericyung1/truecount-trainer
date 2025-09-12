import { describe, it, expect } from 'vitest'
import { 
  validateAnswer, 
  parseUserInput, 
  calculateAccuracy, 
  updateStreaks,
  validateGameRound
} from '../../src/core/domain/gameLogic'
import type { GameRound } from '../../src/core/types'

describe('validateAnswer', () => {
  it('should validate correct answers', () => {
    expect(validateAnswer('2', 2)).toBe(true)
    expect(validateAnswer('-3', -3)).toBe(true)
    expect(validateAnswer('0', 0)).toBe(true)
    expect(validateAnswer('15', 15)).toBe(true)
  })

  it('should handle whitespace', () => {
    expect(validateAnswer(' 2 ', 2)).toBe(true)
    expect(validateAnswer('\t-3\n', -3)).toBe(true)
  })

  it('should reject incorrect answers', () => {
    expect(validateAnswer('2', 3)).toBe(false)
    expect(validateAnswer('-3', 3)).toBe(false)
    expect(validateAnswer('0', 1)).toBe(false)
  })

  it('should reject invalid input', () => {
    expect(validateAnswer('', 2)).toBe(false)
    expect(validateAnswer('abc', 2)).toBe(false)
    expect(validateAnswer('2.5', 2)).toBe(false)
    expect(validateAnswer('2a', 2)).toBe(false)
  })
})

describe('parseUserInput', () => {
  it('should parse valid integers', () => {
    expect(parseUserInput('2')).toBe(2)
    expect(parseUserInput('-3')).toBe(-3)
    expect(parseUserInput('0')).toBe(0)
    expect(parseUserInput('15')).toBe(15)
  })

  it('should handle whitespace', () => {
    expect(parseUserInput(' 2 ')).toBe(2)
    expect(parseUserInput('\t-3\n')).toBe(-3)
  })

  it('should allow partial input', () => {
    expect(parseUserInput('')).toBe(null)
    expect(parseUserInput('-')).toBe(null)
  })

  it('should reject invalid input', () => {
    expect(parseUserInput('abc')).toBe(null)
    expect(parseUserInput('2.5')).toBe(null)
    expect(parseUserInput('2a')).toBe(null)
    expect(parseUserInput('--2')).toBe(null)
  })
})

describe('calculateAccuracy', () => {
  it('should calculate accuracy correctly', () => {
    expect(calculateAccuracy(0, 0)).toBe(0)
    expect(calculateAccuracy(5, 10)).toBe(50)
    expect(calculateAccuracy(8, 10)).toBe(80)
    expect(calculateAccuracy(10, 10)).toBe(100)
    expect(calculateAccuracy(1, 3)).toBe(33) // 33.33 rounded to 33
    expect(calculateAccuracy(2, 3)).toBe(67) // 66.67 rounded to 67
  })

  it('should handle edge cases', () => {
    expect(calculateAccuracy(0, 1)).toBe(0)
    expect(calculateAccuracy(1, 1)).toBe(100)
  })
})

describe('updateStreaks', () => {
  describe('correct answers', () => {
    it('should increment current streak', () => {
      const result = updateStreaks(true, 5, 10)
      expect(result.currentStreak).toBe(6)
      expect(result.longestStreak).toBe(10)
    })

    it('should update longest streak when current exceeds it', () => {
      const result = updateStreaks(true, 9, 9)
      expect(result.currentStreak).toBe(10)
      expect(result.longestStreak).toBe(10)
    })

    it('should handle starting a new streak', () => {
      const result = updateStreaks(true, 0, 5)
      expect(result.currentStreak).toBe(1)
      expect(result.longestStreak).toBe(5)
    })
  })

  describe('incorrect answers', () => {
    it('should reset current streak', () => {
      const result = updateStreaks(false, 5, 10)
      expect(result.currentStreak).toBe(0)
      expect(result.longestStreak).toBe(10)
    })

    it('should not affect longest streak', () => {
      const result = updateStreaks(false, 3, 8)
      expect(result.currentStreak).toBe(0)
      expect(result.longestStreak).toBe(8)
    })
  })
})

describe('validateGameRound', () => {
  const validRound: GameRound = {
    runningCount: 5,
    decksDiscarded: 2.5,
    decksRemaining: 3.5,
    expectedTrueCount: 1
  }

  it('should validate correct game rounds', () => {
    expect(validateGameRound(validRound)).toBe(true)
    
    const zeroRound: GameRound = {
      runningCount: 0,
      decksDiscarded: 0,
      decksRemaining: 6,
      expectedTrueCount: 0
    }
    expect(validateGameRound(zeroRound)).toBe(true)
  })

  it('should reject invalid types', () => {
    expect(validateGameRound({
      ...validRound,
      runningCount: 'invalid' as any
    })).toBe(false)

    expect(validateGameRound({
      ...validRound,
      decksDiscarded: null as any
    })).toBe(false)
  })

  it('should reject invalid deck values', () => {
    expect(validateGameRound({
      ...validRound,
      decksRemaining: 0 // Must be > 0
    })).toBe(false)

    expect(validateGameRound({
      ...validRound,
      decksDiscarded: -1 // Must be >= 0
    })).toBe(false)

    expect(validateGameRound({
      ...validRound,
      decksDiscarded: 7 // Must be <= 6
    })).toBe(false)
  })

  it('should validate mathematical consistency', () => {
    expect(validateGameRound({
      runningCount: 5,
      decksDiscarded: 2,
      decksRemaining: 3, // Should be 6 - 2 = 4, not 3
      expectedTrueCount: 1
    })).toBe(false)

    expect(validateGameRound({
      runningCount: 5,
      decksDiscarded: 2,
      decksRemaining: 4, // Correct: 6 - 2 = 4
      expectedTrueCount: 1
    })).toBe(true)
  })
})
