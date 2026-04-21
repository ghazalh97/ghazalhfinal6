import { Language } from './types';

export const translations: Record<Language, Record<string, string>> = {
  en: {
    // Navigation
    'nav.dashboard': 'Dashboard',
    'nav.goals': 'Goals',
    'nav.categories': 'Categories',
    'nav.settings': 'Settings',

    // Dashboard
    'dashboard.title': 'Goal Tracker Dashboard',
    'dashboard.welcome': 'Welcome back',
    'dashboard.stats': 'Your Statistics',
    'dashboard.totalGoals': 'Total Goals',
    'dashboard.activeGoals': 'Active Goals',
    'dashboard.completedGoals': 'Completed Goals',
    'dashboard.level': 'Level',
    'dashboard.xp': 'XP',
    'dashboard.recentActivity': 'Recent Activity',
    'dashboard.noGoals': 'No goals yet. Create one to get started!',

    // Goals
    'goals.title': 'My Goals',
    'goals.newGoal': 'New Goal',
    'goals.edit': 'Edit Goal',
    'goals.delete': 'Delete Goal',
    'goals.complete': 'Complete Goal',
    'goals.reopen': 'Reopen Goal',
    'goals.addEntry': 'Log Progress',
    'goals.noGoals': 'No goals found. Start by creating a new goal!',
    'goals.progress': 'Progress',
    'goals.streak': 'Streak',
    'goals.days': 'days',
    'goals.daysRemaining': 'Days Remaining',

    // Goal Form
    'form.title': 'Goal Title',
    'form.description': 'Description',
    'form.category': 'Category',
    'form.selectCategory': 'Select a category',
    'form.targetValue': 'Target Value',
    'form.targetUnit': 'Unit (e.g., pages, km, hours)',
    'form.startDate': 'Start Date',
    'form.endDate': 'End Date',
    'form.notes': 'Notes',
    'form.save': 'Save Goal',
    'form.cancel': 'Cancel',
    'form.required': 'This field is required',
    'form.invalidValue': 'Please enter a valid number',

    // Progress Entry
    'progress.addEntry': 'Add Progress Entry',
    'progress.value': 'Progress Value',
    'progress.note': 'Note',
    'progress.date': 'Date',
    'progress.save': 'Save Entry',
    'progress.cancel': 'Cancel',

    // Categories
    'categories.title': 'Categories',
    'categories.overview': 'Category Overview',
    'categories.goalsInCategory': 'Goals',
    'categories.avgProgress': 'Avg. Progress',

    // Settings
    'settings.title': 'Settings',
    'settings.language': 'Language',
    'settings.theme': 'Theme',
    'settings.english': 'English',
    'settings.farsi': 'Farsi',
    'settings.light': 'Light',
    'settings.dark': 'Dark',
    'settings.save': 'Save Settings',
    'settings.saved': 'Settings saved successfully!',

    // Messages
    'message.success': 'Success!',
    'message.error': 'Something went wrong',
    'message.confirm': 'Are you sure?',
    'message.confirmDelete': 'This action cannot be undone.',
    'message.empty': 'Nothing to show here',

    // Goal Categories
    'category.habit': 'Habit',
    'category.project': 'Project',
    'category.learning': 'Learning',
    'category.fitness': 'Fitness',
    'category.wellness': 'Wellness',
    'category.financial': 'Financial',
    'category.personal': 'Personal',
  },
  fa: {
    // Navigation
    'nav.dashboard': 'داشبورد',
    'nav.goals': 'اهداف',
    'nav.categories': 'دسته‌بندی',
    'nav.settings': 'تنظیمات',

    // Dashboard
    'dashboard.title': 'ردیاب اهداف',
    'dashboard.welcome': 'خوش آمدید',
    'dashboard.stats': 'آمار شما',
    'dashboard.totalGoals': 'کل اهداف',
    'dashboard.activeGoals': 'اهداف فعال',
    'dashboard.completedGoals': 'اهداف تکمیل شده',
    'dashboard.level': 'سطح',
    'dashboard.xp': 'نقاط',
    'dashboard.recentActivity': 'فعالیت اخیر',
    'dashboard.noGoals': 'هنوز هدفی وجود ندارد. یکی ایجاد کنید!',

    // Goals
    'goals.title': 'اهداف من',
    'goals.newGoal': 'هدف جدید',
    'goals.edit': 'ویرایش',
    'goals.delete': 'حذف',
    'goals.complete': 'تکمیل',
    'goals.reopen': 'بازگشایی',
    'goals.addEntry': 'ثبت پیشرفت',
    'goals.noGoals': 'هدفی یافت نشد. با ایجاد یک هدف جدید شروع کنید!',
    'goals.progress': 'پیشرفت',
    'goals.streak': 'رشته',
    'goals.days': 'روز',
    'goals.daysRemaining': 'روزهای باقی‌مانده',

    // Goal Form
    'form.title': 'عنوان هدف',
    'form.description': 'توضیحات',
    'form.category': 'دسته‌بندی',
    'form.selectCategory': 'یک دسته‌بندی انتخاب کنید',
    'form.targetValue': 'مقدار هدف',
    'form.targetUnit': 'واحد (مثل صفحه، کیلومتر، ساعت)',
    'form.startDate': 'تاریخ شروع',
    'form.endDate': 'تاریخ پایان',
    'form.notes': 'یادداشت‌ها',
    'form.save': 'ذخیره',
    'form.cancel': 'انصراف',
    'form.required': 'این فیلد الزامی است',
    'form.invalidValue': 'لطفا یک عدد معتبر وارد کنید',

    // Progress Entry
    'progress.addEntry': 'افزودن درخواست پیشرفت',
    'progress.value': 'مقدار پیشرفت',
    'progress.note': 'یادداشت',
    'progress.date': 'تاریخ',
    'progress.save': 'ذخیره',
    'progress.cancel': 'انصراف',

    // Categories
    'categories.title': 'دسته‌بندی',
    'categories.overview': 'نمای دسته‌بندی',
    'categories.goalsInCategory': 'اهداف',
    'categories.avgProgress': 'پیشرفت متوسط',

    // Settings
    'settings.title': 'تنظیمات',
    'settings.language': 'زبان',
    'settings.theme': 'پوسته',
    'settings.english': 'انگلیسی',
    'settings.farsi': 'فارسی',
    'settings.light': 'روشن',
    'settings.dark': 'تاریک',
    'settings.save': 'ذخیره',
    'settings.saved': 'تنظیمات ذخیره شد!',

    // Messages
    'message.success': 'موفق!',
    'message.error': 'خطایی رخ داد',
    'message.confirm': 'آیا مطمئن هستید؟',
    'message.confirmDelete': 'این عمل قابل بازگشت نیست.',
    'message.empty': 'چیزی برای نمایش وجود ندارد',

    // Goal Categories
    'category.habit': 'عادت',
    'category.project': 'پروژه',
    'category.learning': 'یادگیری',
    'category.fitness': 'ورزش',
    'category.wellness': 'سلامت',
    'category.financial': 'مالی',
    'category.personal': 'شخصی',
  },
};

export function t(key: string, language: Language = 'en'): string {
  return translations[language]?.[key] || key;
}
