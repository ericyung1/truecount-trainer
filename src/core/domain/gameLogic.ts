import type { GameRound } from '../types'

/**
 * Game logic for answer validation and scoring
 */

/**
 * Check if the user's answer matches the expected True Count
 * @param userAnswer - User's input as string
 * @param expectedTrueCount - The correct True Count
 * @returns True if answer is correct
 */
export function validateAnswer(userAnswer: string, expectedTrueCount: number): boolean {
  const trimmed = userAnswer.trim()
  
  // Check if input is a valid integer string
  if (!/^-?\d+$/.test(trimmed)) {
    return false
  }
  
  const parsedAnswer = parseInt(trimmed, 10)
  
  // Handle invalid input
  if (isNaN(parsedAnswer)) {
    return false
  }
  
  return parsedAnswer === expectedTrueCount
}

/**
 * Parse user input to extract numeric answer
 * @param input - Raw user input
 * @returns Parsed number or null if invalid
 */
export function parseUserInput(input: string): number | null {
  const trimmed = input.trim()
  
  if (trimmed === '' || trimmed === '-') {
    return null // Allow partial input
  }
  
  // Check if input is a valid integer string
  if (!/^-?\d+$/.test(trimmed)) {
    return null
  }
  
  const parsed = parseInt(trimmed, 10)
  return isNaN(parsed) ? null : parsed
}

/**
 * Calculate accuracy percentage
 * @param correct - Number of correct answers
 * @param total - Total number of attempts
 * @returns Accuracy as percentage (0-100)
 */
export function calculateAccuracy(correct: number, total: number): number {
  if (total === 0) return 0
  return Math.round((correct / total) * 100)
}

/**
 * Update streak counters based on answer correctness
 * @param isCorrect - Whether the answer was correct
 * @param currentStreak - Current streak count
 * @param longestStreak - Longest streak achieved
 * @returns Updated streak values
 */
export function updateStreaks(
  isCorrect: boolean, 
  currentStreak: number, 
  longestStreak: number
): { currentStreak: number; longestStreak: number } {
  if (isCorrect) {
    const newCurrentStreak = currentStreak + 1
    const newLongestStreak = Math.max(longestStreak, newCurrentStreak)
    return {
      currentStreak: newCurrentStreak,
      longestStreak: newLongestStreak
    }
  } else {
    return {
      currentStreak: 0,
      longestStreak
    }
  }
}

/**
 * Validate that a game round is properly formed
 * @param round - GameRound to validate
 * @returns True if round is valid
 */
export function validateGameRound(round: GameRound): boolean {
  return (
    typeof round.runningCount === 'number' &&
    typeof round.decksDiscarded === 'number' &&
    typeof round.decksRemaining === 'number' &&
    typeof round.expectedTrueCount === 'number' &&
    round.decksRemaining > 0 &&
    round.decksDiscarded >= 0 &&
    round.decksDiscarded <= 6 &&
    Math.abs(round.decksRemaining - (6 - round.decksDiscarded)) < 0.001
  )
}
