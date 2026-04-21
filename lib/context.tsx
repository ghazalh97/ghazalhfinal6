'use client';

import React, { createContext, useContext, useEffect, useState } from 'react';
import { Goal, Language } from './types';
import { getFromStorage, saveToStorage, storageKeys } from './utils';

interface GoalContextType {
  goals: Goal[];
  language: Language;
  setLanguage: (lang: Language) => void;
  addGoal: (goal: Goal) => void;
  updateGoal: (goal: Goal) => void;
  deleteGoal: (goalId: string) => void;
  toggleGoalCompletion: (goalId: string) => void;
}

const GoalContext = createContext<GoalContextType | undefined>(undefined);

export function GoalProvider({ children }: { children: React.ReactNode }) {
  const [goals, setGoals] = useState<Goal[]>([]);
  const [language, setLanguageState] = useState<Language>('en');
  const [isHydrated, setIsHydrated] = useState(false);

  // Load data from storage on mount
  useEffect(() => {
    const savedGoals = getFromStorage<Goal[]>(storageKeys.goals, []);
    const savedLanguage = getFromStorage<Language>(storageKeys.language, 'en');
    
    // Load sample data if no goals exist
    let goalsToUse = savedGoals;
    if (savedGoals.length === 0 && typeof window !== 'undefined') {
      // Dynamically import to avoid circular dependencies
      import('../hooks/useSampleData').then(({ generateSampleGoals }) => {
        const sampleGoals = generateSampleGoals();
        setGoals(sampleGoals);
        saveToStorage(storageKeys.goals, sampleGoals);
      }).catch(() => {
        setGoals([]);
      });
    } else {
      setGoals(goalsToUse);
    }
    
    setLanguageState(savedLanguage);
    setIsHydrated(true);

    // Set RTL/LTR based on language
    document.documentElement.dir = savedLanguage === 'fa' ? 'rtl' : 'ltr';
    document.documentElement.lang = savedLanguage;
  }, []);

  // Save goals to storage whenever they change
  useEffect(() => {
    if (isHydrated) {
      saveToStorage(storageKeys.goals, goals);
    }
  }, [goals, isHydrated]);

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    saveToStorage(storageKeys.language, lang);
    document.documentElement.dir = lang === 'fa' ? 'rtl' : 'ltr';
    document.documentElement.lang = lang;
  };

  const addGoal = (goal: Goal) => {
    setGoals([...goals, goal]);
  };

  const updateGoal = (updatedGoal: Goal) => {
    setGoals(goals.map(g => g.id === updatedGoal.id ? updatedGoal : g));
  };

  const deleteGoal = (goalId: string) => {
    setGoals(goals.filter(g => g.id !== goalId));
  };

  const toggleGoalCompletion = (goalId: string) => {
    setGoals(goals.map(g => {
      if (g.id === goalId) {
        return {
          ...g,
          isCompleted: !g.isCompleted,
          completedDate: !g.isCompleted ? new Date().toISOString() : undefined,
        };
      }
      return g;
    }));
  };

  return (
    <GoalContext.Provider
      value={{
        goals,
        language,
        setLanguage,
        addGoal,
        updateGoal,
        deleteGoal,
        toggleGoalCompletion,
      }}
    >
      {children}
    </GoalContext.Provider>
  );
}

export function useGoals() {
  const context = useContext(GoalContext);
  if (!context) {
    throw new Error('useGoals must be used within GoalProvider');
  }
  return context;
}
