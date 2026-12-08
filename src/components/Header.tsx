import React from 'react';
import { UtensilsCrossed, Heart, Info, Home } from 'lucide-react';
import { PageView } from '../types/recipe';
import { toPersianDigits } from '../utils/recommendationEngine';

interface HeaderProps {
  currentPage: PageView;
  onNavigate: (page: PageView) => void;
  favoritesCount: number;
}

export const Header: React.FC<HeaderProps> = ({
  currentPage,
  onNavigate,
  favoritesCount,
}) => {
  const navItems: {
    id: PageView;
    label: string;
    icon: React.ReactNode;
    badge?: number;
  }[] = [
    { id: 'home', label: 'خانه', icon: <Home className="w-4 h-4" /> },
    {
      id: 'favorites',
      label: 'غذاهای ذخیره‌شده',
      icon: <Heart className="w-4 h-4" />,
      badge: favoritesCount,
    },
    { id: 'about', label: 'درباره گرسنه', icon: <Info className="w-4 h-4" /> },
  ];

  return (
    <header className="sticky top-0 z-30 bg-white/95 backdrop-blur border-b border-stone-200 shadow-sm">
      <div className="max-w-6xl mx-auto px-4 py-3 flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => onNavigate('home')}
          className="flex items-center gap-3 text-right focus:outline-none group"
        >
          <div className="w-10 h-10 rounded-xl bg-emerald-600 text-white flex items-center justify-center shadow-sm group-hover:bg-emerald-700 transition-colors">
            <UtensilsCrossed className="w-5 h-5" />
          </div>
          <div>
            <h1 className="text-xl font-extrabold text-stone-900 tracking-tight leading-none">
              گرسنه
            </h1>
            <p className="text-xs text-stone-500 mt-1">
              با چیزایی که داری، غذا پیدا کن
            </p>
          </div>
        </button>

        <nav className="flex items-center gap-1 sm:gap-2">
          {navItems.map((item) => {
            const isActive = currentPage === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigate(item.id)}
                className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs sm:text-sm font-medium transition-all ${
                  isActive
                    ? 'bg-emerald-50 text-emerald-700 border border-emerald-200 shadow-sm'
                    : 'text-stone-600 hover:bg-stone-100 hover:text-stone-900 border border-transparent'
                }`}
              >
                {item.icon}
                <span>{item.label}</span>
                {typeof item.badge === 'number' && item.badge > 0 && (
                  <span className="px-1.5 py-0.5 text-[11px] font-bold rounded-full bg-orange-500 text-white leading-none">
                    {toPersianDigits(item.badge)}
                  </span>
                )}
              </button>
            );
          })}
        </nav>
      </div>
    </header>
  );
};
