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
  timeTrialBest30s: number; // best score in 30s mode
  timeTrialBest60s: number; // best score in 60s mode
  accuracy: number; // calculated property
  // Difficulty-specific stats
  difficultyStats: {
    easy: { attempts: number; correct: number; };
    medium: { attempts: number; correct: number; };
    hard: { attempts: number; correct: number; };
  };
}

export type Difficulty = 'easy' | 'medium' | 'hard';

export interface AppSettings {
  precision: Precision;
  difficulty: Difficulty;
  soundEnabled: boolean;
  theme: 'dark' | 'light';
  showDeckInfo: boolean;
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
