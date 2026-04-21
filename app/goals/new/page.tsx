'use client';

import { useRouter } from 'next/navigation';
import { useGoals } from '@/lib/context';
import { t } from '@/lib/i18n';
import { GoalForm } from '@/components/GoalForm';

export default function NewGoalPage() {
  const router = useRouter();
  const { language, addGoal } = useGoals();

  const handleSubmit = (goal: any) => {
    addGoal(goal);
    router.push('/goals');
  };

  const handleCancel = () => {
    router.back();
  };

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold text-gray-900">
        {t('goals.newGoal', language)}
      </h1>

      <GoalForm onSubmit={handleSubmit} onCancel={handleCancel} />
    </div>
  );
}
