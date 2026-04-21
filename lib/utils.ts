import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'
import { Goal, GoalStats, GoalType, ProgressEntry } from './types';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

// Storage utilities
export const storageKeys = {
  goals: 'goal-tracker-goals',
  user: 'goal-tracker-user',
  language: 'goal-tracker-language',
} as const;

export function getFromStorage<T>(key: string, defaultValue: T): T {
  if (typeof window === 'undefined') return defaultValue;
  try {
    const item = localStorage.getItem(key);
    return item ? JSON.parse(item) : defaultValue;
  } catch {
    return defaultValue;
  }
}

export function saveToStorage<T>(key: string, value: T): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    console.error(`Failed to save to storage: ${key}`);
  }
}

// Goal calculations
export function calculateStreak(goal: Goal): number {
  if (goal.entries.length === 0) return 0;
  
  const sortedEntries = [...goal.entries].sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
  );

  let streak = 0;
  let currentDate = new Date();
  currentDate.setHours(0, 0, 0, 0);

  for (const entry of sortedEntries) {
    const entryDate = new Date(entry.date);
    entryDate.setHours(0, 0, 0, 0);

    const daysDiff = Math.floor(
      (currentDate.getTime() - entryDate.getTime()) / (1000 * 60 * 60 * 24)
    );

    if (daysDiff === streak) {
      streak++;
    } else {
      break;
    }
  }

  return streak;
}

export function calculateXP(entries: ProgressEntry[]): number {
  return entries.length * 20; // 20 XP per entry
}

export function calculateLevel(totalXP: number): number {
  return Math.floor(totalXP / 100) + 1;
}

export function getProgressPercentage(goal: Goal): number {
  if (goal.targetValue === 0) return 0;
  return Math.min((goal.currentProgress / goal.targetValue) * 100, 100);
}

export function isGoalCompleted(goal: Goal): boolean {
  return goal.currentProgress >= goal.targetValue;
}

export function isGoalOverdue(goal: Goal): boolean {
  if (!goal.endDate || goal.isCompleted) return false;
  return new Date() > new Date(goal.endDate);
}

export function calculateGoalStats(goals: Goal[]): GoalStats {
  const completedGoals = goals.filter(g => g.isCompleted).length;
  const totalXP = goals.reduce((sum, g) => sum + calculateXP(g.entries), 0);
  
  const categoryBreakdown = goals.reduce((acc, goal) => {
    acc[goal.category] = (acc[goal.category] || 0) + 1;
    return acc;
  }, {} as Record<GoalType, number>);

  return {
    totalGoals: goals.length,
    completedGoals,
    activeGoals: goals.length - completedGoals,
    totalXP,
    currentLevel: calculateLevel(totalXP),
    categoryBreakdown,
  };
}

// Date utilities
export function formatDate(dateString: string, locale: 'en' | 'fa' = 'en'): string {
  const date = new Date(dateString);
  if (locale === 'fa') {
    return new Intl.DateTimeFormat('fa-IR').format(date);
  }
  return new Intl.DateTimeFormat('en-US').format(date);
}

export function getDaysRemaining(endDate: string): number {
  const end = new Date(endDate);
  const now = new Date();
  const diff = end.getTime() - now.getTime();
  return Math.ceil(diff / (1000 * 60 * 60 * 24));
}

export function getGoalColor(category: GoalType): string {
  const colors: Record<GoalType, string> = {
    habit: 'bg-blue-100 text-blue-900 border-blue-300',
    project: 'bg-purple-100 text-purple-900 border-purple-300',
    learning: 'bg-green-100 text-green-900 border-green-300',
    fitness: 'bg-orange-100 text-orange-900 border-orange-300',
    wellness: 'bg-pink-100 text-pink-900 border-pink-300',
    financial: 'bg-yellow-100 text-yellow-900 border-yellow-300',
    personal: 'bg-indigo-100 text-indigo-900 border-indigo-300',
  };
  return colors[category];
}

export function getCategoryLabel(category: GoalType, locale: 'en' | 'fa' = 'en'): string {
  const labels: Record<GoalType, Record<'en' | 'fa', string>> = {
    habit: { en: 'Habit', fa: 'عادت' },
    project: { en: 'Project', fa: 'پروژه' },
    learning: { en: 'Learning', fa: 'یادگیری' },
    fitness: { en: 'Fitness', fa: 'ورزش' },
    wellness: { en: 'Wellness', fa: 'سلامت' },
    financial: { en: 'Financial', fa: 'مالی' },
    personal: { en: 'Personal', fa: 'شخصی' },
  };
  return labels[category][locale];
}
