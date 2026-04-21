# Copy Files to VSCode

This document lists all the custom files created for the Goal Tracker app. Copy these files from the project to your VSCode workspace.

## Type Definitions
- `lib/types.ts` - All TypeScript interfaces and types

## Utilities
- `lib/utils.ts` - Helper functions (calculations, storage, formatting)
- `lib/i18n.ts` - Internationalization (English & Farsi)
- `lib/context.tsx` - React Context for state management

## Components (Copy to `/components`)
- `components/Navigation.tsx` - Top navigation with language toggle
- `components/GoalCard.tsx` - Goal display card with actions
- `components/ProgressBar.tsx` - Progress visualization
- `components/StatCard.tsx` - Statistics display
- `components/GoalForm.tsx` - Goal creation/editing form
- `components/ProgressEntryForm.tsx` - Progress entry modal
- `components/EmptyState.tsx` - Empty state UI
- `hooks/useSampleData.ts` - Sample data generator for testing

## Pages (Copy to `/app`)
- `app/layout.tsx` - Root layout with provider
- `app/page.tsx` - Dashboard (home page)
- `app/globals.css` - Global styles with color system
- `app/goals/page.tsx` - Goals list page
- `app/goals/new/page.tsx` - New goal page
- `app/goals/[id]/page.tsx` - Goal detail page
- `app/categories/page.tsx` - Categories overview
- `app/settings/page.tsx` - Settings page
- `app/not-found.tsx` - 404 page

## Reference Files
- `STYLING_GUIDE.md` - Complete styling documentation
- `COPY_TO_VSCODE.md` - This file

## Installation Steps

1. **Copy the entire project structure** from the v0 preview
2. **Install dependencies**: `pnpm install` (or `npm install`)
3. **Run dev server**: `pnpm dev`
4. **Open browser**: http://localhost:3000

## Key Features Implemented

✅ Bilingual UI (English + Farsi with RTL/LTR)
✅ Goal tracking with progress bars
✅ Streak system for habit tracking
✅ XP gamification system
✅ Category-based organization
✅ LocalStorage persistence
✅ Modern, polished UI with gradients
✅ Responsive design (mobile-first)
✅ 7 different goal categories
✅ Progress entry logging

## Color Scheme Used

### Gradients
- Primary: Indigo (#4F46E5) to Purple (#A855F7)
- Progress: Indigo → Purple → Pink
- Backgrounds: Gradient overlays with opacity

### Key Colors
- Primary Button: Indigo (#4F46E5)
- Accent: Purple (#A855F7)
- Success: Green (#10B981)
- Danger: Red (#EF4444)

## Customization Tips

1. **Change primary color**: Update `--primary: #4F46E5` in `globals.css`
2. **Add new categories**: Extend `GoalType` in `lib/types.ts`
3. **Modify translations**: Edit `lib/i18n.ts` for new languages
4. **Adjust spacing**: Modify `@layer base` in `globals.css`
5. **Change fonts**: Update font imports in `layout.tsx`

All files are production-ready with proper TypeScript types, error handling, and accessibility features.
