import { useState } from 'react';
import { Check, Search, Trash2, Sparkles } from 'lucide-react';
import { INGREDIENT_CATEGORIES } from '../data/ingredients';
import { Language, ThemeMode } from '../types/recipe';
import { formatDigits } from '../utils/recommendationEngine';
import { translateIngredient, UI_TEXT } from '../i18n/translations';

interface IngredientSelectorProps {
  selectedIngredients: string[];
  onToggleIngredient: (ingredient: string) => void;
  onClearAll: () => void;
  onSelectQuickStaples: () => void;
  lang: Language;
  theme: ThemeMode;
}

export function IngredientSelector({
  selectedIngredients,
  onToggleIngredient,
  onClearAll,
  onSelectQuickStaples,
  lang,
  theme,
}: IngredientSelectorProps) {
  const [filterText, setFilterText] = useState('');
  const selectedSet = new Set(selectedIngredients);
  const t = UI_TEXT[lang];
  const isTraditional = theme === 'traditional';

  const normalizedQuery = filterText.trim().toLowerCase();

  return (
    <section
      className={`bg-white rounded-2xl border p-4 sm:p-6 shadow-sm ${
        isTraditional ? 'border-[#d9822b]/35' : 'border-stone-200'
      }`}
    >
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
        <div>
          <h2 className="text-base sm:text-lg font-bold text-stone-900 flex items-center flex-wrap gap-2">
            <span>{t.ingredientsTitle}</span>
            {selectedIngredients.length > 0 && (
              <span
                className={`text-xs font-semibold px-2.5 py-0.5 rounded-full ${
                  isTraditional
                    ? 'bg-[#e6f4f4] text-[#0d6e6e]'
                    : 'bg-emerald-100 text-emerald-800'
                }`}
              >
                {formatDigits(selectedIngredients.length, lang)}{' '}
                {t.selectedCount}
              </span>
            )}
          </h2>
          <p className="text-xs text-stone-500 mt-0.5">
            {t.ingredientsSubtitle}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={onSelectQuickStaples}
            className="inline-flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-lg bg-orange-50 text-orange-700 hover:bg-orange-100 border border-orange-200 transition-colors"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>{t.quickStaples}</span>
          </button>

          {selectedIngredients.length > 0 && (
            <button
              type="button"
              onClick={onClearAll}
              className="inline-flex items-center gap-1 text-xs font-medium px-3 py-1.5 rounded-lg bg-stone-100 text-stone-600 hover:bg-stone-200 transition-colors"
            >
              <Trash2 className="w-3.5 h-3.5" />
              <span>{t.clearAll}</span>
            </button>
          )}
        </div>
      </div>

      {/* Quick search inside ingredients */}
      <div className="relative mb-5">
        <Search
          className={`w-4 h-4 text-stone-400 absolute top-1/2 -translate-y-1/2 pointer-events-none ${
            lang === 'fa' ? 'right-3' : 'left-3'
          }`}
        />
        <input
          type="text"
          value={filterText}
          onChange={(e) => setFilterText(e.target.value)}
          placeholder={t.ingredientSearchPlaceholder}
          className={`w-full py-2.5 text-sm bg-stone-50 border border-stone-200 rounded-xl focus:outline-none focus:ring-2 focus:bg-white transition-all ${
            lang === 'fa' ? 'pr-9 pl-4' : 'pl-9 pr-4'
          } ${isTraditional ? 'focus:ring-[#0d6e6e]' : 'focus:ring-emerald-500'}`}
        />
      </div>

      <div className="space-y-5">
        {INGREDIENT_CATEGORIES.map((category) => {
          const visibleItems = normalizedQuery
            ? category.items.filter(
                (item) =>
                  item.toLowerCase().includes(normalizedQuery) ||
                  translateIngredient(item, 'en')
                    .toLowerCase()
                    .includes(normalizedQuery)
              )
            : category.items;

          if (visibleItems.length === 0) return null;

          return (
            <div key={category.titleFa}>
              <h3 className="text-xs font-semibold text-stone-500 mb-2.5">
                {lang === 'fa' ? category.titleFa : category.titleEn}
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
                      className={`inline-flex items-center gap-1.5 px-3 py-1.5 sm:px-3.5 sm:py-2 rounded-xl text-xs sm:text-sm font-medium border transition-all active:scale-95 ${
                        isSelected
                          ? isTraditional
                            ? 'bg-[#0d6e6e] text-white border-[#0d6e6e] shadow-sm'
                            : 'bg-emerald-600 text-white border-emerald-600 shadow-sm'
                          : isTraditional
                            ? 'bg-[#fbf7ef] text-stone-700 border-[#d9822b]/30 hover:border-[#0d6e6e] hover:bg-[#e6f4f4]/60'
                            : 'bg-stone-50 text-stone-700 border-stone-200 hover:border-emerald-300 hover:bg-emerald-50/60'
                      }`}
                    >
                      {isSelected && <Check className="w-3.5 h-3.5 shrink-0" />}
                      <span>{translateIngredient(ingredient, lang)}</span>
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
}
