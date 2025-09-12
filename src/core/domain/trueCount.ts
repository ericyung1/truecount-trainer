/**
 * True Count calculation for Hi-Lo card counting system
 * Always truncates toward zero (no rounding to nearest)
 */

/**
 * Calculate True Count from Running Count and remaining decks
 * @param runningCount - The running count (can be positive or negative)
 * @param decksRemaining - Number of decks remaining (must be > 0)
 * @returns True Count truncated toward zero
 */
export function calculateTrueCount(runningCount: number, decksRemaining: number): number {
  if (decksRemaining <= 0) {
    throw new Error('Decks remaining must be greater than 0 to avoid division by zero')
  }

  const rawTrueCount = runningCount / decksRemaining
  
  // Truncate toward zero (Math.trunc removes fractional part)
  const truncated = Math.trunc(rawTrueCount)
  
  // Handle -0 case (convert to +0)
  return truncated === 0 ? 0 : truncated
}

/**
 * Calculate remaining decks from total and discarded
 * @param totalDecks - Total number of decks in the shoe (typically 6)
 * @param decksDiscarded - Number of decks discarded
 * @returns Number of decks remaining
 */
export function calculateRemainingDecks(totalDecks: number, decksDiscarded: number): number {
  const remaining = totalDecks - decksDiscarded
  
  if (remaining < 0) {
    throw new Error('Cannot discard more decks than total decks available')
  }
  
  return remaining
}
