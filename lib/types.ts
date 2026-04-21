// Goal Types
export type GoalType = 'habit' | 'project' | 'learning' | 'fitness' | 'wellness' | 'financial' | 'personal';

export interface Goal {
  id: string;
  title: string;
  description: string;
  category: GoalType;
  targetValue: number;
  targetUnit: string;
  currentProgress: number;
  startDate: string; // ISO date
  endDate?: string; // ISO date
  createdAt: string;
  updatedAt: string;
  isCompleted: boolean;
  completedDate?: string;
  notes: string;
  entries: ProgressEntry[];
  streak: number;
  lastActivityDate?: string;
  color: string;
}

export interface ProgressEntry {
  id: string;
  goalId: string;
  value: number;
  note: string;
  date: string; // ISO date
}

export interface GoalStats {
  totalGoals: number;
  completedGoals: number;
  activeGoals: number;
  totalXP: number;
  currentLevel: number;
  categoryBreakdown: Record<GoalType, number>;
}

export interface User {
  totalXP: number;
  level: number;
  streaks: Record<string, number>; // goalId -> streak count
  preferences: {
    language: 'en' | 'fa';
    theme: 'light' | 'dark';
  };
}

export type Language = 'en' | 'fa';
