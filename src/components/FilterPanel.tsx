import {
  Clock,
  Wallet,
  Users,
  Search,
  Shuffle,
  ChefHat,
  ArrowUpDown,
  LayoutGrid,
} from 'lucide-react';
import {
  BudgetLevel,
  FilterState,
  Language,
  SortOption,
  ThemeMode,
  TimeOption,
} from '../types/recipe';
import { formatDigits } from '../utils/recommendationEngine';
import {
  translateBudget,
  translateTimeOption,
  UI_TEXT,
} from '../i18n/translations';

interface FilterPanelProps {
  filters: FilterState;
  onChangeFilters: (next: Partial<FilterState>) => void;
  onSuggest: () => void;
  onRandomPick: () => void;
  onBrowseAll: () => void;
  lang: Language;
  theme: ThemeMode;
}

const TIME_OPTIONS: TimeOption[] = [
  'زیر ۱۵ دقیقه',
  'زیر ۳۰ دقیقه',
  'زیر ۴۵ دقیقه',
  'زیر ۶۰ دقیقه',
  'مهم نیست',
];

const BUDGET_OPTIONS: BudgetLevel[] = [
  'خیلی اقتصادی',
  'اقتصادی',
  'متوسط',
  'آزاد',
];

const SERVINGS_OPTIONS = [1, 2, 3, 4, 5, 6];

export function FilterPanel({
  filters,
  onChangeFilters,
  onSuggest,
  onRandomPick,
  onBrowseAll,
  lang,
  theme,
}: FilterPanelProps) {
  const t = UI_TEXT[lang];
  const isTraditional = theme === 'traditional';

  const activePrimary = isTraditional
    ? 'bg-[#0d6e6e] text-white border-[#0d6e6e]'
    : 'bg-emerald-600 text-white border-emerald-600';

  const activeAccent = isTraditional
    ? 'bg-[#d9822b] text-white border-[#d9822b]'
    : 'bg-orange-500 text-white border-orange-500';

  return (
    <section
      className={`bg-white rounded-2xl border p-4 sm:p-6 shadow-sm space-y-5 ${
        isTraditional ? 'border-[#d9822b]/35' : 'border-stone-200'
      }`}
    >
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {/* Time */}
        <div>
          <label className="flex items-center gap-1.5 text-sm font-bold text-stone-800 mb-2.5">
            <Clock
              className={`w-4 h-4 ${isTraditional ? 'text-[#0d6e6e]' : 'text-emerald-600'}`}
            />
            <span>{t.cookTime}</span>
          </label>
          <div className="flex flex-wrap gap-1.5">
            {TIME_OPTIONS.map((option) => {
              const active = filters.selectedTime === option;
              return (
                <button
                  key={option}
                  type="button"
                  onClick={() => onChangeFilters({ selectedTime: option })}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors ${
                    active
                      ? activePrimary
                      : 'bg-stone-50 text-stone-700 border-stone-200 hover:bg-stone-100'
                  }`}
                >
                  {translateTimeOption(option, lang)}
                </button>
              );
            })}
          </div>
        </div>

        {/* Budget */}
        <div>
          <label className="flex items-center gap-1.5 text-sm font-bold text-stone-800 mb-2.5">
            <Wallet className="w-4 h-4 text-orange-500" />
            <span>{t.budgetLevel}</span>
          </label>
          <div className="flex flex-wrap gap-1.5">
            {BUDGET_OPTIONS.map((option) => {
              const active = filters.selectedBudget === option;
              return (
                <button
                  key={option}
                  type="button"
                  onClick={() => onChangeFilters({ selectedBudget: option })}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors ${
                    active
                      ? activeAccent
                      : 'bg-stone-50 text-stone-700 border-stone-200 hover:bg-stone-100'
                  }`}
                >
                  {translateBudget(option, lang)}
                </button>
              );
            })}
          </div>
        </div>

        {/* Servings */}
        <div>
          <label className="flex items-center gap-1.5 text-sm font-bold text-stone-800 mb-2.5">
            <Users
              className={`w-4 h-4 ${isTraditional ? 'text-[#0d6e6e]' : 'text-emerald-600'}`}
            />
            <span>{t.servings}</span>
          </label>
          <div className="grid grid-cols-3 sm:grid-cols-6 md:grid-cols-3 gap-1.5">
            {SERVINGS_OPTIONS.map((count) => {
              const active = filters.servings === count;
              return (
                <button
                  key={count}
                  type="button"
                  onClick={() => onChangeFilters({ servings: count })}
                  className={`py-1.5 px-2 rounded-lg text-xs font-medium border transition-colors ${
                    active
                      ? activePrimary
                      : 'bg-stone-50 text-stone-700 border-stone-200 hover:bg-stone-100'
                  }`}
                >
                  {formatDigits(count, lang)} {t.personUnit}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Extra filters, Search & Sort */}
      <div className="pt-4 border-t border-stone-100 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-semibold text-stone-500">
            {t.moreFilters}
          </span>
          <button
            type="button"
            onClick={() =>
              onChangeFilters({ onlyCookableNow: !filters.onlyCookableNow })
            }
            className={`px-3 py-1.5 rounded-full text-xs font-semibold border transition-colors ${
              filters.onlyCookableNow
                ? 'bg-emerald-600 text-white border-emerald-600 shadow-sm'
                : 'bg-emerald-50/70 text-emerald-800 border-emerald-200 hover:bg-emerald-100'
            }`}
          >
            ✅ {t.onlyCookableNow}
          </button>
          <button
            type="button"
            onClick={() =>
              onChangeFilters({ vegetarianOnly: !filters.vegetarianOnly })
            }
            className={`px-3 py-1.5 rounded-full text-xs font-medium border transition-colors ${
              filters.vegetarianOnly
                ? 'bg-emerald-100 text-emerald-800 border-emerald-300'
                : 'bg-stone-50 text-stone-600 border-stone-200 hover:bg-stone-100'
            }`}
          >
            🌱 {t.vegetarian}
          </button>
          <button
            type="button"
            onClick={() =>
              onChangeFilters({
                studentFriendlyOnly: !filters.studentFriendlyOnly,
              })
            }
            className={`px-3 py-1.5 rounded-full text-xs font-medium border transition-colors ${
              filters.studentFriendlyOnly
                ? 'bg-orange-100 text-orange-800 border-orange-300'
                : 'bg-stone-50 text-stone-600 border-stone-200 hover:bg-stone-100'
            }`}
          >
            🎓 {t.studentFriendly}
          </button>
          <button
            type="button"
            onClick={() =>
              onChangeFilters({ kidFriendlyOnly: !filters.kidFriendlyOnly })
            }
            className={`px-3 py-1.5 rounded-full text-xs font-medium border transition-colors ${
              filters.kidFriendlyOnly
                ? 'bg-amber-100 text-amber-800 border-amber-300'
                : 'bg-stone-50 text-stone-600 border-stone-200 hover:bg-stone-100'
            }`}
          >
            🧸 {t.kidFriendly}
          </button>
        </div>

        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5">
          <div className="relative flex-1 sm:w-56">
            <Search
              className={`w-4 h-4 text-stone-400 absolute top-1/2 -translate-y-1/2 pointer-events-none ${
                lang === 'fa' ? 'right-3' : 'left-3'
              }`}
            />
            <input
              type="text"
              value={filters.searchQuery}
              onChange={(e) => onChangeFilters({ searchQuery: e.target.value })}
              placeholder={t.searchPlaceholder}
              className={`w-full py-2 text-xs bg-stone-50 border border-stone-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:bg-white ${
                lang === 'fa' ? 'pr-9 pl-3' : 'pl-9 pr-3'
              }`}
            />
          </div>

          <div className="flex items-center gap-1.5">
            <ArrowUpDown className="w-4 h-4 text-stone-400 shrink-0" />
            <select
              value={filters.sortBy}
              onChange={(e) =>
                onChangeFilters({ sortBy: e.target.value as SortOption })
              }
              aria-label="sort"
              className="text-xs bg-stone-50 border border-stone-200 rounded-xl px-3 py-2 text-stone-700 focus:outline-none focus:ring-2 focus:ring-emerald-500"
            >
              <option value="best_match">{t.sortBestMatch}</option>
              <option value="fastest">{t.sortFastest}</option>
              <option value="cheapest">{t.sortCheapest}</option>
              <option value="lowest_cal">{t.sortLowestCal}</option>
            </select>
          </div>
        </div>
      </div>

      {/* Primary CTA Row */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 pt-2">
        <button
          type="button"
          onClick={onSuggest}
          className={`flex-1 inline-flex items-center justify-center gap-2 py-3.5 px-6 rounded-xl text-white font-bold text-base shadow-md transition-all active:scale-[0.99] ${
            isTraditional
              ? 'bg-[#0d6e6e] hover:bg-[#095252] shadow-[#0d6e6e]/20'
              : 'bg-emerald-600 hover:bg-emerald-700 shadow-emerald-600/20'
          }`}
        >
          <ChefHat className="w-5 h-5" />
          <span>{t.suggestBtn}</span>
        </button>

        <button
          type="button"
          onClick={onRandomPick}
          className={`inline-flex items-center justify-center gap-2 py-3.5 px-5 rounded-xl text-white font-semibold text-sm shadow-sm transition-all active:scale-[0.99] ${
            isTraditional
              ? 'bg-[#d9822b] hover:bg-[#b8691c]'
              : 'bg-orange-500 hover:bg-orange-600'
          }`}
        >
          <Shuffle className="w-4 h-4" />
          <span>{t.randomBtn}</span>
        </button>

        <button
          type="button"
          onClick={onBrowseAll}
          className="inline-flex items-center justify-center gap-2 py-3.5 px-4 rounded-xl bg-stone-100 hover:bg-stone-200 text-stone-700 font-semibold text-sm transition-colors"
        >
          <LayoutGrid className="w-4 h-4" />
          <span>{t.browseAllBtn}</span>
        </button>
      </div>
    </section>
  );
}
