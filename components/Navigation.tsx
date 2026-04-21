'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useGoals } from '@/lib/context';
import { t } from '@/lib/i18n';
import { Button } from '@/components/ui/button';

export function Navigation() {
  const pathname = usePathname();
  const { language, setLanguage } = useGoals();

  const navItems = [
    { href: '/', label: 'nav.dashboard', icon: '📊' },
    { href: '/goals', label: 'nav.goals', icon: '🎯' },
    { href: '/categories', label: 'nav.categories', icon: '📂' },
    { href: '/settings', label: 'nav.settings', icon: '⚙️' },
  ];

  const isActive = (href: string) => {
    if (href === '/') {
      return pathname === '/';
    }
    return pathname.startsWith(href);
  };

  return (
    <nav className="backdrop-blur-xl bg-white/90 border-b border-gray-200/40 sticky top-0 z-40 shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 hover:opacity-80 transition-opacity">
            <div className="w-10 h-10 bg-gradient-to-br from-indigo-600 to-purple-600 rounded-lg flex items-center justify-center shadow-lg">
              <span className="text-white font-bold text-lg">🎯</span>
            </div>
            <span className="font-bold text-lg bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent hidden sm:inline">
              {t('dashboard.title', language)}
            </span>
          </Link>

          {/* Nav Items */}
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
                <span className="hidden sm:inline">
                  {t(item.label, language)}
                </span>
              </Link>
            ))}
          </div>

          {/* Language Toggle */}
          <div className="ml-4">
            <Button
              onClick={() => setLanguage(language === 'en' ? 'fa' : 'en')}
              variant="outline"
              size="sm"
              className="text-xs border-gray-300 hover:bg-gray-50 hover:border-gray-400 font-medium"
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
