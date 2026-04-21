'use client';

import { Goal } from '@/lib/types';

export function generateSampleGoals(): Goal[] {
  const now = new Date();
  const startDate = new Date(now.getFullYear(), now.getMonth(), 1);
  const endDate = new Date(now.getFullYear(), now.getMonth() + 1, 0);

  return [
    {
      id: '1',
      title: 'Read a Book',
      description: 'Finish reading "Atomic Habits" by James Clear',
      category: 'learning',
      targetValue: 300,
      targetUnit: 'pages',
      currentProgress: 150,
      startDate: startDate.toISOString(),
      endDate: endDate.toISOString(),
      createdAt: startDate.toISOString(),
      updatedAt: now.toISOString(),
      isCompleted: false,
      notes: 'Focus on implementing one habit at a time',
      entries: [
        {
          id: '1-1',
          goalId: '1',
          value: 50,
          note: 'Chapters 1-3',
          date: new Date(now.getTime() - 3 * 24 * 60 * 60 * 1000).toISOString(),
        },
        {
          id: '1-2',
          goalId: '1',
          value: 50,
          note: 'Chapters 4-6',
          date: new Date(now.getTime() - 2 * 24 * 60 * 60 * 1000).toISOString(),
        },
        {
          id: '1-3',
          goalId: '1',
          value: 50,
          note: 'Chapters 7-9',
          date: new Date(now.getTime() - 1 * 24 * 60 * 60 * 1000).toISOString(),
        },
      ],
      streak: 1,
      lastActivityDate: new Date(now.getTime() - 1 * 24 * 60 * 60 * 1000).toISOString(),
      color: '#3b82f6',
    },
    {
      id: '2',
      title: 'Morning Jog',
      description: 'Run 5km every morning',
      category: 'fitness',
      targetValue: 20,
      targetUnit: 'km',
      currentProgress: 12,
      startDate: startDate.toISOString(),
      endDate: endDate.toISOString(),
      createdAt: startDate.toISOString(),
      updatedAt: now.toISOString(),
      isCompleted: false,
      notes: 'Start with 3km and gradually increase',
      entries: [
        {
          id: '2-1',
          goalId: '2',
          value: 3,
          note: 'Easy pace',
          date: new Date(now.getTime() - 4 * 24 * 60 * 60 * 1000).toISOString(),
        },
        {
          id: '2-2',
          goalId: '2',
          value: 3,
          note: 'Easy pace',
          date: new Date(now.getTime() - 3 * 24 * 60 * 60 * 1000).toISOString(),
        },
        {
          id: '2-3',
          goalId: '2',
          value: 3,
          note: 'Moderate pace',
          date: new Date(now.getTime() - 2 * 24 * 60 * 60 * 1000).toISOString(),
        },
        {
          id: '2-4',
          goalId: '2',
          value: 3,
          note: 'Moderate pace',
          date: new Date(now.getTime() - 1 * 24 * 60 * 60 * 1000).toISOString(),
        },
      ],
      streak: 2,
      lastActivityDate: new Date(now.getTime() - 1 * 24 * 60 * 60 * 1000).toISOString(),
      color: '#f97316',
    },
    {
      id: '3',
      title: 'Daily Meditation',
      description: 'Practice mindfulness meditation for 15 minutes',
      category: 'wellness',
      targetValue: 20,
      targetUnit: 'sessions',
      currentProgress: 20,
      startDate: startDate.toISOString(),
      endDate: new Date(now.getTime() - 24 * 60 * 60 * 1000).toISOString(),
      createdAt: startDate.toISOString(),
      updatedAt: new Date(now.getTime() - 24 * 60 * 60 * 1000).toISOString(),
      isCompleted: true,
      completedDate: new Date(now.getTime() - 24 * 60 * 60 * 1000).toISOString(),
      notes: 'Completed this month!',
      entries: Array.from({ length: 20 }, (_, i) => ({
        id: `3-${i + 1}`,
        goalId: '3',
        value: 1,
        note: '15 min session',
        date: new Date(now.getTime() - (20 - i) * 24 * 60 * 60 * 1000).toISOString(),
      })),
      streak: 0,
      lastActivityDate: new Date(now.getTime() - 24 * 60 * 60 * 1000).toISOString(),
      color: '#ec4899',
    },
  ];
}
