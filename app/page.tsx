'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useGoals } from '@/lib/context';
import { t } from '@/lib/i18n';
import {
  calculateGoalStats,
  calculateLevel,
  calculateXP,
  calculateStreak,
} from '@/lib/utils';
import { GoalCard } from '@/components/GoalCard';
import { StatCard } from '@/components/StatCard';
import { EmptyState } from '@/components/EmptyState';
import { ProgressEntryForm } from '@/components/ProgressEntryForm';
import { Button } from '@/components/ui/button';

export default function Dashboard() {
  const { goals, language, updateGoal } = useGoals();
  const [selectedGoalId, setSelectedGoalId] = useState<string | null>(null);
  const stats = calculateGoalStats(goals);
  const totalXP = goals.reduce((sum, g) => sum + calculateXP(g.entries), 0);
  const currentLevel = calculateLevel(totalXP);

  const selectedGoal = goals.find(g => g.id === selectedGoalId);

  const handleAddEntry = (goalId: string) => {
    setSelectedGoalId(goalId);
  };

  const handleCancelEntry = () => {
    setSelectedGoalId(null);
  };

  const handleSaveEntry = (entry: any) => {
    if (!selectedGoalId) return;

    const goal = goals.find(g => g.id === selectedGoalId);
    if (!goal) return;

    const newEntries = [...goal.entries, { ...entry, goalId: goal.id }];
    const newProgress = goal.currentProgress + entry.value;
    const isNowCompleted = newProgress >= goal.targetValue;

    const updatedGoal = {
      ...goal,
      entries: newEntries,
      currentProgress: newProgress,
      isCompleted: isNowCompleted,
      completedDate: isNowCompleted ? new Date().toISOString() : goal.completedDate,
      streak: calculateStreak({
        ...goal,
        entries: newEntries,
      }),
      lastActivityDate: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    updateGoal(updatedGoal);
    setSelectedGoalId(null);
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-4xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
            {t('dashboard.welcome', language)}
          </h1>
          <p className="text-gray-600 mt-2">{t('dashboard.title', language)}</p>
        </div>
        <Link href="/goals/new">
          <Button size="lg" className="bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white shadow-lg">{t('goals.newGoal', language)}</Button>
        </Link>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          label={t('dashboard.totalGoals', language)}
          value={stats.totalGoals}
          icon="🎯"
          color="blue"
        />
        <StatCard
          label={t('dashboard.activeGoals', language)}
          value={stats.activeGoals}
          icon="⚡"
          color="purple"
        />
        <StatCard
          label={t('dashboard.completedGoals', language)}
          value={stats.completedGoals}
          icon="✓"
          color="green"
        />
        <StatCard
          label={t('dashboard.level', language)}
          value={currentLevel}
          subValue={`${totalXP} XP`}
          icon="🏆"
          color="yellow"
        />
      </div>

      {/* Entry Form Modal */}
      {selectedGoalId && selectedGoal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg max-w-md w-full">
            <div className="p-6 border-b border-gray-200">
              <h2 className="text-xl font-bold text-gray-900">
                {t('progress.addEntry', language)}
              </h2>
              <p className="text-gray-600 text-sm mt-1">{selectedGoal.title}</p>
            </div>
            <div className="p-6">
              <ProgressEntryForm
                targetUnit={selectedGoal.targetUnit}
                onSubmit={handleSaveEntry}
                onCancel={handleCancelEntry}
              />
            </div>
          </div>
        </div>
      )}

      {/* Goals Section */}
      {goals.length === 0 ? (
        <EmptyState
          title={t('dashboard.noGoals', language)}
          description="Create your first goal to start tracking your progress"
          actionHref="/goals/new"
          actionLabel={t('goals.newGoal', language)}
          icon="🚀"
        />
      ) : (
        <div>
          <h2 className="text-2xl font-bold text-gray-900 mb-6">
            {t('goals.title', language)}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {goals.slice(0, 6).map(goal => (
              <GoalCard
                key={goal.id}
                goal={goal}
                onAddEntry={handleAddEntry}
              />
            ))}
          </div>
          {goals.length > 6 && (
            <div className="text-center mt-8">
              <Link href="/goals">
                <Button variant="outline">
                  {t('goals.title', language)} ({goals.length})
                </Button>
              </Link>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
