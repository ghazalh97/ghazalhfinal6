'use client';

import { useState } from 'react';
import { useGoals } from '@/lib/context';
import { t } from '@/lib/i18n';
import { Button } from '@/components/ui/button';

export default function SettingsPage() {
  const { language, setLanguage } = useGoals();
  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  const handleLanguageChange = (newLanguage: 'en' | 'fa') => {
    setLanguage(newLanguage);
    setMessage({
      type: 'success',
      text: t('settings.saved', language),
    });

    setTimeout(() => setMessage(null), 3000);
  };

  return (
    <div className="max-w-2xl space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">
          {t('settings.title', language)}
        </h1>
      </div>

      {message && (
        <div
          className={`p-4 rounded-lg ${
            message.type === 'success'
              ? 'bg-green-50 text-green-700 border border-green-200'
              : 'bg-red-50 text-red-700 border border-red-200'
          }`}
        >
          {message.text}
        </div>
      )}

      {/* Language Settings */}
      <div className="bg-white border border-gray-200 rounded-lg p-6 space-y-6">
        <div>
          <h2 className="text-lg font-semibold text-gray-900 mb-4">
            {t('settings.language', language)}
          </h2>
          <div className="space-y-3">
            <button
              onClick={() => handleLanguageChange('en')}
              className={`w-full px-4 py-3 rounded-lg font-medium transition-all text-left border-2 ${
                language === 'en'
                  ? 'border-blue-600 bg-blue-50 text-blue-900'
                  : 'border-gray-300 bg-white text-gray-900 hover:bg-gray-50'
              }`}
            >
              <div className="flex items-center justify-between">
                <span>{t('settings.english', language)}</span>
                {language === 'en' && <span>✓</span>}
              </div>
              <p className="text-sm opacity-75 mt-1">English - Left to Right</p>
            </button>

            <button
              onClick={() => handleLanguageChange('fa')}
              className={`w-full px-4 py-3 rounded-lg font-medium transition-all text-right border-2 ${
                language === 'fa'
                  ? 'border-blue-600 bg-blue-50 text-blue-900'
                  : 'border-gray-300 bg-white text-gray-900 hover:bg-gray-50'
              }`}
              dir="rtl"
            >
              <div className="flex items-center justify-between">
                <span>✓</span>
                <span>{t('settings.farsi', language)}</span>
              </div>
              <p className="text-sm opacity-75 mt-1 text-right">فارسی - Right to Left</p>
            </button>
          </div>
        </div>
      </div>

      {/* About */}
      <div className="bg-white border border-gray-200 rounded-lg p-6 space-y-4">
        <h2 className="text-lg font-semibold text-gray-900">About</h2>
        <div className="space-y-2 text-sm text-gray-600">
          <p>Goal Tracker Dashboard - Version 1.0</p>
          <p>Track your goals with streaks, XP, and gamification</p>
          <p>Data is stored locally in your browser</p>
        </div>
      </div>

      {/* Clear Data (Optional) */}
      <div className="bg-white border border-red-200 rounded-lg p-6 space-y-4">
        <h2 className="text-lg font-semibold text-red-900">Danger Zone</h2>
        <p className="text-sm text-red-700">Clear all data and start fresh</p>
        <Button
          onClick={() => {
            if (confirm('Are you sure? This cannot be undone.')) {
              localStorage.clear();
              window.location.reload();
            }
          }}
          variant="destructive"
        >
          Clear All Data
        </Button>
      </div>
    </div>
  );
}
