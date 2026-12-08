import React, { useState } from 'react';
import { Check, Search, Trash2, Sparkles } from 'lucide-react';
import { INGREDIENT_CATEGORIES } from '../data/ingredients';
import { toPersianDigits } from '../utils/recommendationEngine';

interface IngredientSelectorProps {
  selectedIngredients: string[];
  onToggleIngredient: (ingredient: string) => void;
  onClearAll: () => void;
  onSelectQuickStaples: () => void;
}

export const IngredientSelector: React.FC<IngredientSelectorProps> = ({
  selectedIngredients,
  onToggleIngredient,
  onClearAll,
  onSelectQuickStaples,
}) => {
  const [filterText, setFilterText] = useState('');
  const selectedSet = new Set(selectedIngredients);

  const normalizedQuery = filterText.trim();

  return (
    <section className="bg-white rounded-2xl border border-stone-200 p-4 sm:p-6 shadow-sm">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
        <div>
          <h2 className="text-base sm:text-lg font-bold text-stone-900 flex items-center gap-2">
            <span>مواد غذایی موجود در خانه</span>
            {selectedIngredients.length > 0 && (
              <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800">
                {toPersianDigits(selectedIngredients.length)} مورد انتخاب شده
              </span>
            )}
          </h2>
          <p className="text-xs text-stone-500 mt-0.5">
            هر چیزی که توی یخچال یا کابینت داری رو انتخاب کن
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={onSelectQuickStaples}
            className="inline-flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-lg bg-orange-50 text-orange-700 hover:bg-orange-100 border border-orange-200 transition-colors"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>اقلام پایه همیشگی</span>
          </button>

          {selectedIngredients.length > 0 && (
            <button
              type="button"
              onClick={onClearAll}
              className="inline-flex items-center gap-1 text-xs font-medium px-3 py-1.5 rounded-lg bg-stone-100 text-stone-600 hover:bg-stone-200 transition-colors"
            >
              <Trash2 className="w-3.5 h-3.5" />
              <span>پاک کردن همه</span>
            </button>
          )}
        </div>
      </div>

      {/* Quick search inside ingredients */}
      <div className="relative mb-5">
        <Search className="w-4 h-4 text-stone-400 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
        <input
          type="text"
          value={filterText}
          onChange={(e) => setFilterText(e.target.value)}
          placeholder="جستجوی سریع ماده غذایی (مثلاً تخم‌مرغ، سیب‌زمینی، برنج)..."
          className="w-full pr-9 pl-4 py-2.5 text-sm bg-stone-50 border border-stone-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:bg-white transition-all"
        />
      </div>

      <div className="space-y-5">
        {INGREDIENT_CATEGORIES.map((category) => {
          const visibleItems = normalizedQuery
            ? category.items.filter((item) => item.includes(normalizedQuery))
            : category.items;

          if (visibleItems.length === 0) return null;

          return (
            <div key={category.title}>
              <h3 className="text-xs font-semibold text-stone-500 mb-2.5">
                {category.title}
              </h3>
              <div className="flex flex-wrap gap-2">
                {visibleItems.map((ingredient) => {
                  const isSelected = selectedSet.has(ingredient);
                  return (
                    <button
                      key={ingredient}
                      type="button"
                      onClick={() => onToggleIngredient(ingredient)}
                      aria-pressed={isSelected}
                      className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-sm font-medium border transition-all active:scale-95 ${
                        isSelected
                          ? 'bg-emerald-600 text-white border-emerald-600 shadow-sm'
                          : 'bg-stone-50 text-stone-700 border-stone-200 hover:border-emerald-300 hover:bg-emerald-50/60'
                      }`}
                    >
                      {isSelected && <Check className="w-3.5 h-3.5 shrink-0" />}
                      <span>{ingredient}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};
