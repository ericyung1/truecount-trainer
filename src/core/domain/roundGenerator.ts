import type { Precision, GameRound, Difficulty } from '../types'
import { calculateTrueCount, calculateRemainingDecks } from './trueCount'

/**
 * Random round generation for True Count training
 * Generates rounds with precision-aware deck values and ensures no division by zero
 */

const TOTAL_DECKS = 6
const MIN_REMAINING_DECKS = 0.25 // Minimum to prevent division by zero

/**
 * Generate a random number within range that respects precision
 * @param min - Minimum value
 * @param max - Maximum value  
 * @param precision - Step size (0.5 or 0.25)
 * @returns Random number at specified precision
 */
function generatePrecisionNumber(min: number, max: number, precision: Precision): number {
  const steps = Math.floor((max - min) / precision)
  const randomStep = Math.floor(Math.random() * (steps + 1))
  return min + (randomStep * precision)
}

/**
 * Get the running count range based on difficulty level
 * @param difficulty - Easy (±10), Medium (±20), Hard (±30)
 * @returns Max absolute value for running count
 */
function getRunningCountRange(difficulty: Difficulty): number {
  switch (difficulty) {
    case 'easy': return 10   // -10 to +10
    case 'medium': return 20 // -20 to +20  
    case 'hard': return 30   // -30 to +30
    default: return 20
  }
}

/**
 * Generate a random running count based on difficulty
 * @param difficulty - Difficulty level affecting range
 * @returns Random running count within difficulty range
 */
function generateRunningCount(difficulty: Difficulty): number {
  const range = getRunningCountRange(difficulty)
  return Math.floor(Math.random() * (range * 2 + 1)) - range
}

/**
 * Generate decks discarded based on precision, ensuring minimum remaining
 * @param precision - Deck precision (0.5 or 0.25)
 * @returns Valid decks discarded value (minimum = precision, never 0)
 */
function generateDecksDiscarded(precision: Precision): number {
  const maxDiscarded = TOTAL_DECKS - MIN_REMAINING_DECKS
  // Start from precision (0.25 or 0.5) instead of 0 to ensure minimum display
  return generatePrecisionNumber(precision, maxDiscarded, precision)
}

/**
 * Generate a complete game round with random values
 * @param precision - Precision for deck calculations
 * @param difficulty - Difficulty level affecting running count range
 * @returns Complete GameRound object
 */
export function generateGameRound(precision: Precision, difficulty: Difficulty = 'medium'): GameRound {
  const runningCount = generateRunningCount(difficulty)
  const decksDiscarded = generateDecksDiscarded(precision)
  const decksRemaining = calculateRemainingDecks(TOTAL_DECKS, decksDiscarded)
  const expectedTrueCount = calculateTrueCount(runningCount, decksRemaining)

  return {
    runningCount,
    decksDiscarded,
    decksRemaining,
    expectedTrueCount
  }
}

/**
 * Validate that a number respects the given precision
 * @param value - Number to validate
 * @param precision - Required precision
 * @returns True if value matches precision
 */
export function validatePrecision(value: number, precision: Precision): boolean {
  const remainder = value % precision
  return Math.abs(remainder) < 0.001 // Account for floating point precision
}
