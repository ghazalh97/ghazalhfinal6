'use client';

import Link from 'next/link';
import { Goal } from '@/lib/types';
import {
  getProgressPercentage,
  formatDate,
  getDaysRemaining,
  getGoalColor,
  calculateXP,
  isGoalOverdue,
} from '@/lib/utils';
import { useGoals } from '@/lib/context';
import { t } from '@/lib/i18n';
import { ProgressBar } from './ProgressBar';
import { Button } from '@/components/ui/button';

interface GoalCardProps {
  goal: Goal;
  onAddEntry: (goalId: string) => void;
}

export function GoalCard({ goal, onAddEntry }: GoalCardProps) {
  const { language } = useGoals();
  const percentage = getProgressPercentage(goal);
  const daysRemaining = goal.endDate ? getDaysRemaining(goal.endDate) : null;
  const xp = calculateXP(goal.entries);
  const overdue = isGoalOverdue(goal);

  return (
    <div className="bg-white border border-gray-200/50 rounded-xl p-5 hover:shadow-xl hover:border-indigo-200 transition-all duration-300 group">
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          <h3 className="text-lg font-bold text-gray-900 line-clamp-2 group-hover:text-indigo-600 transition-colors">
            {goal.title}
          </h3>
          <p className="text-sm text-gray-600 mt-1 line-clamp-2">
            {goal.description}
          </p>
        </div>
        <span className={`px-3 py-1 rounded-lg text-xs font-semibold whitespace-nowrap ml-2 ${getGoalColor(goal.category)}`}>
          {t(`category.${goal.category}`, language)}
        </span>
      </div>

      {goal.isCompleted && (
        <div className="mb-3 px-3 py-1 bg-green-100 text-green-700 rounded-lg text-xs font-semibold inline-flex items-center gap-1">
          <span>✓</span> {t('goals.complete', language)}
        </div>
      )}

      {overdue && !goal.isCompleted && (
        <div className="mb-3 px-3 py-1 bg-red-100 text-red-700 rounded-lg text-xs font-semibold inline-flex items-center gap-1">
          <span>⚠️</span> Overdue
        </div>
      )}

      <div className="mb-4">
        <ProgressBar
          current={goal.currentProgress}
          target={goal.targetValue}
          label={`${goal.currentProgress} / ${goal.targetValue} ${goal.targetUnit}`}
        />
      </div>

      <div className="grid grid-cols-3 gap-3 text-center mb-5 pb-5 border-b border-gray-100">
        <div className="bg-indigo-50 rounded-lg py-2 px-1">
          <div className="text-xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">{goal.streak}</div>
          <div className="text-xs text-gray-600 font-medium">{t('goals.streak', language)}</div>
        </div>
        <div className="bg-purple-50 rounded-lg py-2 px-1">
          <div className="text-xl font-bold text-purple-600">{xp}</div>
          <div className="text-xs text-gray-600 font-medium">XP</div>
        </div>
        <div className="bg-orange-50 rounded-lg py-2 px-1">
          {daysRemaining !== null && (
            <>
              <div className="text-xl font-bold text-orange-600">
                {Math.max(0, daysRemaining)}
              </div>
              <div className="text-xs text-gray-600 font-medium">{t('goals.days', language)}</div>
            </>
          )}
        </div>
      </div>

      <div className="flex gap-2">
        <Button
          onClick={() => onAddEntry(goal.id)}
          className="flex-1 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold shadow-md hover:shadow-lg transition-all"
          size="sm"
        >
          {t('goals.addEntry', language)}
        </Button>
        <Link href={`/goals/${goal.id}`} className="flex-1">
          <Button variant="outline" size="sm" className="w-full border-gray-300 hover:bg-gray-50 font-semibold">
            {t('goals.edit', language)}
          </Button>
        </Link>
      </div>
    </div>
  );
}
