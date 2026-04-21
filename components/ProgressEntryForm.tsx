'use client';

import { useState } from 'react';
import { ProgressEntry } from '@/lib/types';
import { useGoals } from '@/lib/context';
import { t } from '@/lib/i18n';
import { Button } from '@/components/ui/button';

interface ProgressEntryFormProps {
  targetUnit: string;
  onSubmit: (entry: ProgressEntry) => void;
  onCancel: () => void;
}

export function ProgressEntryForm({
  targetUnit,
  onSubmit,
  onCancel,
}: ProgressEntryFormProps) {
  const { language } = useGoals();
  const [formData, setFormData] = useState({
    value: '',
    note: '',
    date: new Date().toISOString().split('T')[0],
  });
  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const validate = (): boolean => {
    const newErrors: Record<string, string> = {};

    if (!formData.value || parseFloat(formData.value) <= 0) {
      newErrors.value = t('form.invalidValue', language);
    }
    if (!formData.date) {
      newErrors.date = t('form.required', language);
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!validate()) return;

    const entry: ProgressEntry = {
      id: Date.now().toString(),
      goalId: '',
      value: parseFloat(formData.value),
      note: formData.note,
      date: formData.date,
    };

    onSubmit(entry);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4 bg-white p-6 rounded-lg border border-gray-200">
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          {t('progress.value', language)} ({targetUnit})
        </label>
        <input
          type="number"
          name="value"
          value={formData.value}
          onChange={handleChange}
          step="0.1"
          min="0"
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          placeholder="0"
        />
        {errors.value && <p className="text-red-600 text-sm mt-1">{errors.value}</p>}
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          {t('progress.date', language)}
        </label>
        <input
          type="date"
          name="date"
          value={formData.date}
          onChange={handleChange}
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        {errors.date && <p className="text-red-600 text-sm mt-1">{errors.date}</p>}
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          {t('progress.note', language)}
        </label>
        <textarea
          name="note"
          value={formData.note}
          onChange={handleChange}
          rows={2}
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          placeholder="Optional note..."
        />
      </div>

      <div className="flex gap-4">
        <Button type="submit" className="flex-1">
          {t('progress.save', language)}
        </Button>
        <Button type="button" variant="outline" onClick={onCancel} className="flex-1">
          {t('progress.cancel', language)}
        </Button>
      </div>
    </form>
  );
}
