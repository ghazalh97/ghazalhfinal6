'use client';

import { GoalType } from '@/lib/types';
import { useGoals } from '@/lib/context';
import { t, translations } from '@/lib/i18n';
import { calculateGoalStats, getGoalColor, calculateXP, getProgressPercentage } from '@/lib/utils';
import { EmptyState } from '@/components/EmptyState';
import { ProgressBar } from '@/components/ProgressBar';

const categories: GoalType[] = ['habit', 'project', 'learning', 'fitness', 'wellness', 'financial', 'personal'];

export default function CategoriesPage() {
  const { goals, language } = useGoals();
  const stats = calculateGoalStats(goals);

  if (goals.length === 0) {
    return (
      <div className="space-y-6">
        <h1 className="text-3xl font-bold text-gray-900">
          {t('categories.title', language)}
        </h1>
        <EmptyState
          title="No categories"
          description="Create a goal to see category breakdowns"
          actionHref="/goals/new"
          actionLabel="Create Goal"
          icon="📊"
        />
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <h1 className="text-3xl font-bold text-gray-900">
        {t('categories.title', language)}
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {categories.map(category => {
          const categoryGoals = goals.filter(g => g.category === category);
          const categoryCount = categoryGoals.length;

          if (categoryCount === 0) return null;

          const completedCount = categoryGoals.filter(g => g.isCompleted).length;
          const totalProgress = categoryGoals.reduce((sum, g) => sum + getProgressPercentage(g), 0);
          const avgProgress = totalProgress / categoryCount;
          const totalXP = categoryGoals.reduce((sum, g) => sum + calculateXP(g.entries), 0);

          return (
            <div
              key={category}
              className={`border rounded-lg p-6 ${getGoalColor(category)}`}
            >
              <h3 className="text-lg font-bold mb-4">
                {t(`category.${category}`, language)}
              </h3>

              <div className="space-y-4">
                <div>
                  <div className="flex justify-between text-sm mb-2">
                    <span>{t('categories.goalsInCategory', language)}</span>
                    <span className="font-semibold">
                      {completedCount}/{categoryCount}
                    </span>
                  </div>
                  <ProgressBar
                    current={completedCount}
                    target={categoryCount}
                    showPercentage={false}
                  />
                </div>

                <div>
                  <div className="flex justify-between text-sm mb-2">
                    <span>{t('categories.avgProgress', language)}</span>
                    <span className="font-semibold">{avgProgress.toFixed(0)}%</span>
                  </div>
                  <ProgressBar
                    current={avgProgress}
                    target={100}
                    showPercentage={false}
                  />
                </div>

                <div className="text-sm border-t border-opacity-30 border-current pt-3">
                  <div className="flex justify-between">
                    <span>Total XP</span>
                    <span className="font-bold">{totalXP}</span>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
