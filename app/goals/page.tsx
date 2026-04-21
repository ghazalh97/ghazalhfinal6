'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useGoals } from '@/lib/context';
import { t } from '@/lib/i18n';
import { GoalCard } from '@/components/GoalCard';
import { EmptyState } from '@/components/EmptyState';
import { Button } from '@/components/ui/button';
import { ProgressEntryForm } from '@/components/ProgressEntryForm';
import { calculateStreak } from '@/lib/utils';

export default function GoalsPage() {
  const { goals, language, updateGoal } = useGoals();
  const [selectedGoalId, setSelectedGoalId] = useState<string | null>(null);
  const [filterStatus, setFilterStatus] = useState<'all' | 'active' | 'completed'>('all');

  const selectedGoal = goals.find(g => g.id === selectedGoalId);

  const filteredGoals = goals.filter(goal => {
    if (filterStatus === 'completed') return goal.isCompleted;
    if (filterStatus === 'active') return !goal.isCompleted;
    return true;
  });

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
      streak: calculateStreak({ ...goal, entries: newEntries }),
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
        <h1 className="text-3xl font-bold text-gray-900">
          {t('goals.title', language)}
        </h1>
        <Link href="/goals/new">
          <Button size="lg">{t('goals.newGoal', language)}</Button>
        </Link>
      </div>

      {/* Filter Tabs */}
      <div className="flex gap-3">
        {(['all', 'active', 'completed'] as const).map(status => (
          <button
            key={status}
            onClick={() => setFilterStatus(status)}
            className={`px-4 py-2 rounded-lg font-medium transition-colors ${
              filterStatus === status
                ? 'bg-blue-600 text-white'
                : 'bg-gray-200 text-gray-900 hover:bg-gray-300'
            }`}
          >
            {status === 'all'
              ? `All (${goals.length})`
              : status === 'active'
              ? `Active (${goals.filter(g => !g.isCompleted).length})`
              : `Completed (${goals.filter(g => g.isCompleted).length})`}
          </button>
        ))}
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

      {/* Goals List */}
      {filteredGoals.length === 0 ? (
        <EmptyState
          title={t('goals.noGoals', language)}
          description={
            filterStatus === 'completed'
              ? 'No completed goals yet. Keep working!'
              : 'No active goals. Create one to get started!'
          }
          actionHref={filterStatus === 'all' ? '/goals/new' : undefined}
          actionLabel={filterStatus === 'all' ? t('goals.newGoal', language) : undefined}
          icon={filterStatus === 'completed' ? '🎉' : '📝'}
        />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredGoals.map(goal => (
            <GoalCard
              key={goal.id}
              goal={goal}
              onAddEntry={handleAddEntry}
            />
          ))}
        </div>
      )}
    </div>
  );
}
