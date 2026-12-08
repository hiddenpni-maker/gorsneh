import type { ReactNode } from 'react';
import {
  UtensilsCrossed,
  Heart,
  Info,
  Home,
  Sparkles,
  Languages,
  Palette,
} from 'lucide-react';
import { Language, PageView, ThemeMode } from '../types/recipe';
import { formatDigits } from '../utils/recommendationEngine';
import { UI_TEXT } from '../i18n/translations';

interface HeaderProps {
  currentPage: PageView;
  onNavigate: (page: PageView) => void;
  favoritesCount: number;
  lang: Language;
  onToggleLang: () => void;
  theme: ThemeMode;
  onToggleTheme: () => void;
}

export function Header({
  currentPage,
  onNavigate,
  favoritesCount,
  lang,
  onToggleLang,
  theme,
  onToggleTheme,
}: HeaderProps) {
  const t = UI_TEXT[lang];
  const isTraditional = theme === 'traditional';

  const navItems: {
    id: PageView;
    label: string;
    icon: ReactNode;
    badge?: number;
  }[] = [
    { id: 'home', label: t.navHome, icon: <Home className="w-4 h-4" /> },
    {
      id: 'tips',
      label: t.navTips,
      icon: <Sparkles className="w-4 h-4" />,
    },
    {
      id: 'favorites',
      label: t.navFavorites,
      icon: <Heart className="w-4 h-4" />,
      badge: favoritesCount,
    },
    { id: 'about', label: t.navAbout, icon: <Info className="w-4 h-4" /> },
  ];

  return (
    <header
      className={`sticky top-0 z-30 backdrop-blur border-b shadow-sm ${
        isTraditional
          ? 'bg-[#fbf7ef]/95 border-[#d9822b]/30'
          : 'bg-white/95 border-stone-200'
      }`}
    >
      {isTraditional && <div className="h-1.5 w-full persian-border-accent" />}
      <div className="max-w-6xl mx-auto px-4 py-3 flex flex-wrap items-center justify-between gap-3">
        {/* Brand */}
        <button
          type="button"
          onClick={() => onNavigate('home')}
          className="flex items-center gap-3 focus:outline-none group"
        >
          <div
            className={`w-10 h-10 rounded-xl text-white flex items-center justify-center shadow-sm transition-colors ${
              isTraditional
                ? 'bg-[#0d6e6e] group-hover:bg-[#095252] ring-2 ring-[#d9822b]/40'
                : 'bg-emerald-600 group-hover:bg-emerald-700'
            }`}
          >
            <UtensilsCrossed className="w-5 h-5" />
          </div>
          <div className={lang === 'fa' ? 'text-right' : 'text-left'}>
            <h1
              className={`text-xl font-extrabold tracking-tight leading-none ${
                isTraditional ? 'text-[#1b3a5c]' : 'text-stone-900'
              }`}
            >
              {t.brandName}
            </h1>
            <p className="text-xs text-stone-500 mt-1">{t.tagline}</p>
          </div>
        </button>

        {/* Navigation + Theme & Lang Controls */}
        <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
          <nav className="flex items-center gap-1">
            {navItems.map((item) => {
              const isActive = currentPage === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onNavigate(item.id)}
                  className={`flex items-center gap-1.5 px-2.5 sm:px-3 py-2 rounded-xl text-xs sm:text-sm font-medium transition-all ${
                    isActive
                      ? isTraditional
                        ? 'bg-[#0d6e6e] text-white shadow-sm'
                        : 'bg-emerald-50 text-emerald-700 border border-emerald-200 shadow-sm'
                      : 'text-stone-600 hover:bg-stone-200/60 hover:text-stone-900'
                  }`}
                >
                  {item.icon}
                  <span className="hidden md:inline">{item.label}</span>
                  {typeof item.badge === 'number' && item.badge > 0 && (
                    <span className="px-1.5 py-0.5 text-[10px] font-bold rounded-full bg-orange-500 text-white leading-none">
                      {formatDigits(item.badge, lang)}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>

          <div className="h-5 w-px bg-stone-300/80 mx-0.5 hidden sm:block" />

          {/* Theme Switcher */}
          <button
            type="button"
            onClick={onToggleTheme}
            title={isTraditional ? t.themeModern : t.themeTraditional}
            className={`inline-flex items-center gap-1.5 px-2.5 py-2 rounded-xl text-xs font-bold border transition-colors ${
              isTraditional
                ? 'bg-[#fff3e0] text-[#9a4a00] border-[#d9822b]/40 hover:bg-[#ffe8c2]'
                : 'bg-stone-100 text-stone-700 border-stone-200 hover:bg-stone-200'
            }`}
          >
            <Palette className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">
              {isTraditional ? t.themeTraditional : t.themeModern}
            </span>
          </button>

          {/* Language Switcher */}
          <button
            type="button"
            onClick={onToggleLang}
            className={`inline-flex items-center gap-1 px-2.5 py-2 rounded-xl text-xs font-bold border transition-colors ${
              isTraditional
                ? 'bg-white text-[#0d5c63] border-[#0d6e6e]/30 hover:bg-[#0d6e6e]/10'
                : 'bg-white text-emerald-700 border-emerald-200 hover:bg-emerald-50'
            }`}
          >
            <Languages className="w-3.5 h-3.5" />
            <span>{lang === 'fa' ? 'EN' : 'فارسی'}</span>
          </button>
        </div>
      </div>
    </header>
  );
}
