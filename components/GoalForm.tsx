'use client';

import { useState } from 'react';
import { Goal, GoalType } from '@/lib/types';
import { useGoals } from '@/lib/context';
import { t } from '@/lib/i18n';
import { Button } from '@/components/ui/button';

const goalTypes: GoalType[] = ['habit', 'project', 'learning', 'fitness', 'wellness', 'financial', 'personal'];

interface GoalFormProps {
  initialGoal?: Goal;
  onSubmit: (goal: Goal) => void;
  onCancel: () => void;
}

export function GoalForm({ initialGoal, onSubmit, onCancel }: GoalFormProps) {
  const { language } = useGoals();
  const [formData, setFormData] = useState({
    title: initialGoal?.title || '',
    description: initialGoal?.description || '',
    category: initialGoal?.category || ('habit' as GoalType),
    targetValue: initialGoal?.targetValue || 0,
    targetUnit: initialGoal?.targetUnit || '',
    startDate: initialGoal?.startDate || new Date().toISOString().split('T')[0],
    endDate: initialGoal?.endDate || '',
    notes: initialGoal?.notes || '',
  });
  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: name === 'targetValue' ? parseFloat(value) || 0 : value,
    }));
  };

  const validate = (): boolean => {
    const newErrors: Record<string, string> = {};

    if (!formData.title.trim()) {
      newErrors.title = t('form.required', language);
    }
    if (formData.targetValue <= 0) {
      newErrors.targetValue = t('form.invalidValue', language);
    }
    if (!formData.targetUnit.trim()) {
      newErrors.targetUnit = t('form.required', language);
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!validate()) return;

    const now = new Date().toISOString();
    const goal: Goal = {
      id: initialGoal?.id || Date.now().toString(),
      ...formData,
      createdAt: initialGoal?.createdAt || now,
      updatedAt: now,
      isCompleted: initialGoal?.isCompleted || false,
      currentProgress: initialGoal?.currentProgress || 0,
      entries: initialGoal?.entries || [],
      streak: initialGoal?.streak || 0,
      color: initialGoal?.color || '#3b82f6',
    };

    onSubmit(goal);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6 bg-white p-6 rounded-lg border border-gray-200">
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          {t('form.title', language)}
        </label>
        <input
          type="text"
          name="title"
          value={formData.title}
          onChange={handleChange}
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          placeholder="e.g., Read a book"
        />
        {errors.title && <p className="text-red-600 text-sm mt-1">{errors.title}</p>}
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          {t('form.description', language)}
        </label>
        <textarea
          name="description"
          value={formData.description}
          onChange={handleChange}
          rows={3}
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          placeholder="What is this goal about?"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          {t('form.category', language)}
        </label>
        <select
          name="category"
          value={formData.category}
          onChange={handleChange}
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          {goalTypes.map(type => (
            <option key={type} value={type}>
              {t(`category.${type}`, language)}
            </option>
          ))}
        </select>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            {t('form.targetValue', language)}
          </label>
          <input
            type="number"
            name="targetValue"
            value={formData.targetValue}
            onChange={handleChange}
            min="1"
            step="0.1"
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="100"
          />
          {errors.targetValue && <p className="text-red-600 text-sm mt-1">{errors.targetValue}</p>}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            {t('form.targetUnit', language)}
          </label>
          <input
            type="text"
            name="targetUnit"
            value={formData.targetUnit}
            onChange={handleChange}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="pages, km, hours"
          />
          {errors.targetUnit && <p className="text-red-600 text-sm mt-1">{errors.targetUnit}</p>}
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            {t('form.startDate', language)}
          </label>
          <input
            type="date"
            name="startDate"
            value={formData.startDate}
            onChange={handleChange}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            {t('form.endDate', language)}
          </label>
          <input
            type="date"
            name="endDate"
            value={formData.endDate}
            onChange={handleChange}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          {t('form.notes', language)}
        </label>
        <textarea
          name="notes"
          value={formData.notes}
          onChange={handleChange}
          rows={2}
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          placeholder="Any additional notes..."
        />
      </div>

      <div className="flex gap-4">
        <Button type="submit" className="flex-1">
          {t('form.save', language)}
        </Button>
        <Button type="button" variant="outline" onClick={onCancel} className="flex-1">
          {t('form.cancel', language)}
        </Button>
      </div>
    </form>
  );
}
