'use client';

import { useState } from 'react';
import { useRouter, useParams } from 'next/navigation';
import { useGoals } from '@/lib/context';
import { t } from '@/lib/i18n';
import { formatDate, calculateXP, calculateStreak, getGoalColor } from '@/lib/utils';
import { GoalForm } from '@/components/GoalForm';
import { ProgressBar } from '@/components/ProgressBar';
import { Button } from '@/components/ui/button';

export default function GoalDetailPage() {
  const router = useRouter();
  const params = useParams();
  const { goals, language, updateGoal, deleteGoal, toggleGoalCompletion } = useGoals();
  const [isEditing, setIsEditing] = useState(false);

  const goalId = params.id as string;
  const goal = goals.find(g => g.id === goalId);

  if (!goal) {
    return (
      <div className="text-center py-12">
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Goal not found</h2>
        <Button onClick={() => router.push('/goals')}>Back to Goals</Button>
      </div>
    );
  }

  const handleSubmit = (updatedGoal: any) => {
    updateGoal(updatedGoal);
    setIsEditing(false);
  };

  const handleDelete = () => {
    if (confirm(t('message.confirmDelete', language))) {
      deleteGoal(goal.id);
      router.push('/goals');
    }
  };

  const handleToggleCompletion = () => {
    toggleGoalCompletion(goal.id);
  };

  const xp = calculateXP(goal.entries);

  return (
    <div className="space-y-6">
      {!isEditing && (
        <>
          <div className="flex items-start justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">{goal.title}</h1>
              <p className="text-gray-600 mt-2">{goal.description}</p>
            </div>
            <span className={`px-4 py-2 rounded-full text-sm font-medium ${getGoalColor(goal.category)}`}>
              {t(`category.${goal.category}`, language)}
            </span>
          </div>

          {goal.isCompleted && (
            <div className="bg-green-50 border border-green-200 rounded-lg p-4 flex items-center gap-3">
              <span className="text-2xl">✓</span>
              <div>
                <p className="font-semibold text-green-900">{t('goals.complete', language)}</p>
                <p className="text-green-700 text-sm">
                  {goal.completedDate && `${formatDate(goal.completedDate, language)}`}
                </p>
              </div>
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white border border-gray-200 rounded-lg p-6">
              <h3 className="text-sm font-medium text-gray-700 mb-4">Progress</h3>
              <ProgressBar
                current={goal.currentProgress}
                target={goal.targetValue}
                label={`${goal.currentProgress} / ${goal.targetValue} ${goal.targetUnit}`}
              />
            </div>

            <div className="bg-white border border-gray-200 rounded-lg p-6 text-center">
              <p className="text-3xl font-bold text-blue-600">{goal.streak}</p>
              <p className="text-gray-600 text-sm mt-2">{t('goals.streak', language)}</p>
            </div>

            <div className="bg-white border border-gray-200 rounded-lg p-6 text-center">
              <p className="text-3xl font-bold text-yellow-600">{xp}</p>
              <p className="text-gray-600 text-sm mt-2">XP</p>
            </div>
          </div>

          <div className="bg-white border border-gray-200 rounded-lg p-6 space-y-4">
            <h3 className="text-lg font-semibold text-gray-900">Goal Details</h3>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-gray-600 text-sm">Start Date</p>
                <p className="font-medium text-gray-900">{formatDate(goal.startDate, language)}</p>
              </div>
              {goal.endDate && (
                <div>
                  <p className="text-gray-600 text-sm">End Date</p>
                  <p className="font-medium text-gray-900">{formatDate(goal.endDate, language)}</p>
                </div>
              )}
              <div>
                <p className="text-gray-600 text-sm">Entries</p>
                <p className="font-medium text-gray-900">{goal.entries.length}</p>
              </div>
            </div>
            {goal.notes && (
              <div className="mt-4 pt-4 border-t border-gray-200">
                <p className="text-gray-600 text-sm">Notes</p>
                <p className="text-gray-900 mt-1">{goal.notes}</p>
              </div>
            )}
          </div>

          <div className="flex gap-3">
            <Button onClick={() => setIsEditing(true)} className="flex-1">
              {t('goals.edit', language)}
            </Button>
            <Button
              onClick={handleToggleCompletion}
              variant={goal.isCompleted ? 'outline' : 'default'}
              className="flex-1"
            >
              {goal.isCompleted ? t('goals.reopen', language) : t('goals.complete', language)}
            </Button>
            <Button onClick={handleDelete} variant="destructive">
              {t('goals.delete', language)}
            </Button>
          </div>
        </>
      )}

      {isEditing && (
        <div className="max-w-2xl">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">{t('goals.edit', language)}</h2>
          <GoalForm
            initialGoal={goal}
            onSubmit={handleSubmit}
            onCancel={() => setIsEditing(false)}
          />
        </div>
      )}
    </div>
  );
}
