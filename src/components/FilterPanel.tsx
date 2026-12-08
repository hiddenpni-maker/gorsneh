import React from 'react';
import {
  Clock,
  Wallet,
  Users,
  Search,
  Shuffle,
  ChefHat,
  ArrowUpDown,
} from 'lucide-react';
import {
  BudgetLevel,
  FilterState,
  SortOption,
  TimeOption,
} from '../types/recipe';
import { toPersianDigits } from '../utils/recommendationEngine';

interface FilterPanelProps {
  filters: FilterState;
  onChangeFilters: (next: Partial<FilterState>) => void;
  onSuggest: () => void;
  onRandomPick: () => void;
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

export const FilterPanel: React.FC<FilterPanelProps> = ({
  filters,
  onChangeFilters,
  onSuggest,
  onRandomPick,
}) => {
  return (
    <section className="bg-white rounded-2xl border border-stone-200 p-4 sm:p-6 shadow-sm space-y-5">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {/* Time */}
        <div>
          <label className="flex items-center gap-1.5 text-sm font-bold text-stone-800 mb-2.5">
            <Clock className="w-4 h-4 text-emerald-600" />
            <span>زمان پخت</span>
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
                      ? 'bg-emerald-600 text-white border-emerald-600'
                      : 'bg-stone-50 text-stone-700 border-stone-200 hover:bg-stone-100'
                  }`}
                >
                  {option}
                </button>
              );
            })}
          </div>
        </div>

        {/* Budget */}
        <div>
          <label className="flex items-center gap-1.5 text-sm font-bold text-stone-800 mb-2.5">
            <Wallet className="w-4 h-4 text-orange-500" />
            <span>سطح بودجه</span>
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
                      ? 'bg-orange-500 text-white border-orange-500'
                      : 'bg-stone-50 text-stone-700 border-stone-200 hover:bg-stone-100'
                  }`}
                >
                  {option}
                </button>
              );
            })}
          </div>
        </div>

        {/* Servings */}
        <div>
          <label className="flex items-center gap-1.5 text-sm font-bold text-stone-800 mb-2.5">
            <Users className="w-4 h-4 text-emerald-600" />
            <span>تعداد نفرات</span>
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
                      ? 'bg-emerald-600 text-white border-emerald-600'
                      : 'bg-stone-50 text-stone-700 border-stone-200 hover:bg-stone-100'
                  }`}
                >
                  {toPersianDigits(count)} نفر
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Extra filters, Search & Sort */}
      <div className="pt-4 border-t border-stone-100 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-semibold text-stone-500 ml-1">
            فیلترهای بیشتر:
          </span>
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
            🌱 غذای گیاهی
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
            🎓 غذای دانشجویی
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
            🧸 غذای بچه‌پسند
          </button>
        </div>

        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5">
          <div className="relative flex-1 sm:w-56">
            <Search className="w-4 h-4 text-stone-400 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={filters.searchQuery}
              onChange={(e) => onChangeFilters({ searchQuery: e.target.value })}
              placeholder="جستجوی نام غذا یا ماده..."
              className="w-full pr-9 pl-3 py-2 text-xs bg-stone-50 border border-stone-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:bg-white"
            />
          </div>

          <div className="flex items-center gap-1.5">
            <ArrowUpDown className="w-4 h-4 text-stone-400 shrink-0" />
            <select
              value={filters.sortBy}
              onChange={(e) =>
                onChangeFilters({ sortBy: e.target.value as SortOption })
              }
              aria-label="مرتب‌سازی نتایج"
              className="text-xs bg-stone-50 border border-stone-200 rounded-xl px-3 py-2 text-stone-700 focus:outline-none focus:ring-2 focus:ring-emerald-500"
            >
              <option value="best_match">بیشترین تطابق و امتیاز</option>
              <option value="fastest">سریع‌ترین زمان پخت</option>
              <option value="cheapest">اقتصادی‌ترین</option>
            </select>
          </div>
        </div>
      </div>

      {/* Primary CTA Row */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-2">
        <button
          type="button"
          onClick={onSuggest}
          className="flex-1 inline-flex items-center justify-center gap-2 py-3.5 px-6 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-base shadow-md shadow-emerald-600/20 transition-all active:scale-[0.99]"
        >
          <ChefHat className="w-5 h-5" />
          <span>غذا پیشنهاد بده</span>
        </button>

        <button
          type="button"
          onClick={onRandomPick}
          className="inline-flex items-center justify-center gap-2 py-3.5 px-5 rounded-xl bg-orange-500 hover:bg-orange-600 text-white font-semibold text-sm shadow-sm transition-all active:scale-[0.99]"
        >
          <Shuffle className="w-4 h-4" />
          <span>انتخاب تصادفی غذا</span>
        </button>
      </div>
    </section>
  );
};
