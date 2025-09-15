import type { Precision, GameRound } from '../types'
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
 * Generate a random running count (typically between -20 and +20)
 * @returns Random running count
 */
function generateRunningCount(): number {
  return Math.floor(Math.random() * 41) - 20 // Range: -20 to +20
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
 * @returns Complete GameRound object
 */
export function generateGameRound(precision: Precision): GameRound {
  const runningCount = generateRunningCount()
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
