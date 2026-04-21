# PURE CODE - COPY & PASTE ONLY

## SETUP COMMANDS

```bash
pnpm install
pnpm dev
pnpm build
pnpm start
vercel
```

---

## COLORS (app/globals.css)

```css
:root {
  --primary: #4F46E5;
  --accent: #A855F7;
  --success: #10B981;
  --bg-primary: #FFFFFF;
  --text-primary: #1F2937;
  --border-light: #E5E7EB;
}
```

---

## NAVIGATION COMPONENT

```tsx
'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useGoals } from '@/lib/context';
import { Button } from '@/components/ui/button';

export function Navigation() {
  const pathname = usePathname();
  const { language, setLanguage } = useGoals();

  const navItems = [
    { href: '/', label: language === 'en' ? 'Dashboard' : 'داشبورد', icon: '📊' },
    { href: '/goals', label: language === 'en' ? 'Goals' : 'اهداف', icon: '🎯' },
    { href: '/categories', label: language === 'en' ? 'Categories' : 'دسته‌بندی', icon: '📂' },
    { href: '/settings', label: language === 'en' ? 'Settings' : 'تنظیمات', icon: '⚙️' },
  ];

  const isActive = (href: string) => href === '/' ? pathname === '/' : pathname.startsWith(href);

  return (
    <nav className="backdrop-blur-xl bg-white/90 border-b border-gray-200/40 sticky top-0 z-40 shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link href="/" className="flex items-center gap-3 hover:opacity-80 transition-opacity">
            <div className="w-10 h-10 bg-gradient-to-br from-indigo-600 to-purple-600 rounded-lg flex items-center justify-center shadow-lg">
              <span className="text-white font-bold text-lg">🎯</span>
            </div>
            <span className="font-bold text-lg bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent hidden sm:inline">
              GoalTracker
            </span>
          </Link>

          <div className="flex items-center gap-1 sm:gap-2">
            {navItems.map(item => (
              <Link
                key={item.href}
                href={item.href}
                className={`px-3 sm:px-4 py-2 rounded-lg text-sm font-medium transition-all flex items-center gap-2 ${
                  isActive(item.href)
                    ? 'bg-indigo-600 text-white shadow-md hover:shadow-lg'
                    : 'text-gray-700 hover:bg-gray-100 hover:shadow-sm'
                }`}
              >
                <span className="text-base">{item.icon}</span>
                <span className="hidden sm:inline">{item.label}</span>
              </Link>
            ))}
          </div>

          <div className="ml-4">
            <Button
              onClick={() => setLanguage(language === 'en' ? 'fa' : 'en')}
              variant="outline"
              size="sm"
              className="text-xs border-gray-300 hover:bg-gray-50"
            >
              <span className="mr-1">🌐</span>
              {language === 'en' ? 'EN' : 'فا'}
            </Button>
          </div>
        </div>
      </div>
    </nav>
  );
}
```

---

## GOAL CARD COMPONENT

```tsx
'use client';

import Link from 'next/link';
import { Goal } from '@/lib/types';
import { ProgressBar } from './ProgressBar';
import { Button } from '@/components/ui/button';
import { calculateStreak, calculateXP, getDaysRemaining, getGoalColor, isGoalOverdue, t } from '@/lib/utils';
import { useGoals } from '@/lib/context';

interface GoalCardProps {
  goal: Goal;
  onAddEntry: (goalId: string) => void;
}

export function GoalCard({ goal, onAddEntry }: GoalCardProps) {
  const { language } = useGoals();
  const xp = calculateXP(goal.entries);
  const daysRemaining = goal.endDate ? getDaysRemaining(goal.endDate) : null;
  const overdue = isGoalOverdue(goal);

  return (
    <div className="bg-white border border-gray-200/50 rounded-xl p-5 hover:shadow-xl hover:border-indigo-200 transition-all duration-300 group">
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          <h3 className="text-lg font-bold text-gray-900 line-clamp-2 group-hover:text-indigo-600 transition-colors">
            {goal.title}
          </h3>
          <p className="text-sm text-gray-600 mt-1 line-clamp-2">{goal.description}</p>
        </div>
        <span className={`px-3 py-1 rounded-lg text-xs font-semibold whitespace-nowrap ml-2 ${getGoalColor(goal.category)}`}>
          {goal.category}
        </span>
      </div>

      {goal.isCompleted && (
        <div className="mb-3 px-3 py-1 bg-green-100 text-green-700 rounded-lg text-xs font-semibold inline-flex items-center gap-1">
          <span>✓</span> Complete
        </div>
      )}

      {overdue && !goal.isCompleted && (
        <div className="mb-3 px-3 py-1 bg-red-100 text-red-700 rounded-lg text-xs font-semibold inline-flex items-center gap-1">
          <span>⚠️</span> Overdue
        </div>
      )}

      <div className="mb-4">
        <ProgressBar current={goal.currentProgress} target={goal.targetValue} label={`${goal.currentProgress} / ${goal.targetValue} ${goal.targetUnit}`} />
      </div>

      <div className="grid grid-cols-3 gap-3 text-center mb-5 pb-5 border-b border-gray-100">
        <div className="bg-indigo-50 rounded-lg py-2 px-1">
          <div className="text-xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
            {goal.streak}
          </div>
          <div className="text-xs text-gray-600 font-medium">Streak</div>
        </div>
        <div className="bg-purple-50 rounded-lg py-2 px-1">
          <div className="text-xl font-bold text-purple-600">{xp}</div>
          <div className="text-xs text-gray-600 font-medium">XP</div>
        </div>
        <div className="bg-orange-50 rounded-lg py-2 px-1">
          {daysRemaining !== null && (
            <>
              <div className="text-xl font-bold text-orange-600">{Math.max(0, daysRemaining)}</div>
              <div className="text-xs text-gray-600 font-medium">Days</div>
            </>
          )}
        </div>
      </div>

      <div className="flex gap-2">
        <Button onClick={() => onAddEntry(goal.id)} className="flex-1 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold shadow-md" size="sm">
          Add Entry
        </Button>
        <Link href={`/goals/${goal.id}`} className="flex-1">
          <Button variant="outline" size="sm" className="w-full border-gray-300 hover:bg-gray-50 font-semibold">
            Edit
          </Button>
        </Link>
      </div>
    </div>
  );
}
```

---

## PROGRESS BAR COMPONENT

```tsx
interface ProgressBarProps {
  current: number;
  target: number;
  label?: string;
  showPercentage?: boolean;
}

export function ProgressBar({ current, target, label, showPercentage = true }: ProgressBarProps) {
  const percentage = target === 0 ? 0 : Math.min((current / target) * 100, 100);

  return (
    <div className="w-full">
      {label && (
        <div className="flex justify-between mb-3">
          <span className="text-sm font-semibold text-gray-700">{label}</span>
          {showPercentage && (
            <span className="text-sm font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
              {percentage.toFixed(0)}%
            </span>
          )}
        </div>
      )}
      <div className="w-full bg-gradient-to-r from-gray-200 to-gray-100 rounded-full h-3 overflow-hidden shadow-sm">
        <div
          className="h-3 rounded-full transition-all duration-500 ease-out bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600"
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  );
}
```

---

## STAT CARD COMPONENT

```tsx
interface StatCardProps {
  label: string;
  value: string | number;
  subValue?: string;
  icon: string;
  color?: 'blue' | 'green' | 'yellow' | 'purple';
}

export function StatCard({ label, value, subValue, icon, color = 'blue' }: StatCardProps) {
  const colorClasses = {
    blue: 'bg-gradient-to-br from-blue-50 to-indigo-50 border-indigo-200',
    green: 'bg-gradient-to-br from-green-50 to-emerald-50 border-emerald-200',
    yellow: 'bg-gradient-to-br from-yellow-50 to-orange-50 border-orange-200',
    purple: 'bg-gradient-to-br from-purple-50 to-pink-50 border-pink-200',
  };

  return (
    <div className={`border rounded-xl p-6 shadow-md hover:shadow-lg transition-shadow ${colorClasses[color]}`}>
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-semibold opacity-75 uppercase tracking-wide">{label}</p>
          <p className="text-4xl font-bold mt-3 bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
            {value}
          </p>
          {subValue && <p className="text-xs mt-2 opacity-75 font-medium">{subValue}</p>}
        </div>
        <div className="text-5xl opacity-80">{icon}</div>
      </div>
    </div>
  );
}
```

---

## UTILITY FUNCTIONS (lib/utils.ts)

```typescript
export function calculateStreak(goal: Goal): number {
  if (goal.entries.length === 0) return 0;
  const sortedEntries = [...goal.entries].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  let streak = 0;
  let currentDate = new Date();
  currentDate.setHours(0, 0, 0, 0);

  for (const entry of sortedEntries) {
    const entryDate = new Date(entry.date);
    entryDate.setHours(0, 0, 0, 0);
    const daysDiff = Math.floor((currentDate.getTime() - entryDate.getTime()) / (1000 * 60 * 60 * 24));
    if (daysDiff === streak) {
      streak++;
    } else {
      break;
    }
  }
  return streak;
}

export function calculateXP(entries: ProgressEntry[]): number {
  return entries.length * 20;
}

export function calculateLevel(totalXP: number): number {
  return Math.floor(totalXP / 100) + 1;
}

export function getProgressPercentage(goal: Goal): number {
  if (goal.targetValue === 0) return 0;
  return Math.min((goal.currentProgress / goal.targetValue) * 100, 100);
}

export function isGoalCompleted(goal: Goal): boolean {
  return goal.currentProgress >= goal.targetValue;
}

export function isGoalOverdue(goal: Goal): boolean {
  if (!goal.endDate || goal.isCompleted) return false;
  return new Date() > new Date(goal.endDate);
}

export function getDaysRemaining(endDate: string): number {
  const end = new Date(endDate);
  const now = new Date();
  const diff = end.getTime() - now.getTime();
  return Math.ceil(diff / (1000 * 60 * 60 * 24));
}
```

---

## TAILWIND CLASSES (Most Used)

```
Gradients:    bg-gradient-to-r from-indigo-600 to-purple-600
Spacing:      p-4 m-2 gap-4 mb-3 mt-2
Text:         text-lg font-bold text-gray-900
Colors:       bg-indigo-600 text-white border-gray-300
Grid:         grid grid-cols-3 gap-4
Flex:         flex items-center justify-between
Responsive:   md:grid-cols-2 lg:text-xl
Rounded:      rounded-lg rounded-xl
Shadow:       shadow-lg hover:shadow-xl
Hover:        hover:opacity-80 transition-all
```

---

## THAT'S IT!

Everything is already built and ready to use!
