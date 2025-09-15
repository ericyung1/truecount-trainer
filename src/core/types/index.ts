// Core domain types for the True Count Trainer

export type Precision = 0.5 | 0.25;

export interface GameRound {
  runningCount: number;
  decksDiscarded: number;
  decksRemaining: number;
  expectedTrueCount: number;
}

export interface GameStats {
  totalAttempts: number;
  correctAttempts: number;
  currentStreak: number;
  longestStreak: number;
  timeTrialBest: number; // best score in 60s mode
  accuracy: number; // calculated property
}

export interface AppSettings {
  precision: Precision;
  soundEnabled: boolean;
  theme: 'dark' | 'light';
}

export type GameMode = 'arcade' | 'timeTrialMode';

export interface GameState {
  mode: GameMode;
  currentRound: GameRound | null;
  userAnswer: string;
  isAnswerSubmitted: boolean;
  isCorrect: boolean | null;
  timeRemaining: number; // for time trial mode
  timeTrialDuration: number; // original duration (30 or 60)
  roundsCompleted: number; // total rounds attempted
  score: number; // correct answers only
  isGameActive: boolean;
}
